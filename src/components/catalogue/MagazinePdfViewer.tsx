import { useCallback, useEffect, useRef, useState } from 'react'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Download,
  Maximize2,
  Minimize2,
  Rows3,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react'

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl

interface MagazinePdfViewerProps {
  pdfUrl: string
  downloadFilename?: string
}

export function MagazinePdfViewer({
  pdfUrl,
  downloadFilename = 'NK-Spices-Official-Catalogue.pdf',
}: MagazinePdfViewerProps) {
  const viewerContainerRef = useRef<HTMLDivElement | null>(null)
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null)
  const pageCacheRef = useRef<Map<string, string>>(new Map())
  const touchStartX = useRef<number | null>(null)

  const [numPages, setNumPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)
  const [zoom, setZoom] = useState(1)
  const [viewMode, setViewMode] = useState<'magazine' | 'scroll'>('magazine')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [loadingDoc, setLoadingDoc] = useState(true)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [renderedImages, setRenderedImages] = useState<Record<number, string>>({})
  const [turnDirection, setTurnDirection] = useState<'next' | 'prev' | null>(null)

  // Load PDF document once
  useEffect(() => {
    let cancelled = false
    setLoadingDoc(true)
    setErrorMsg(null)

    const loadingTask = pdfjsLib.getDocument(pdfUrl)
    loadingTask.promise
      .then((doc) => {
        if (cancelled) {
          doc.destroy()
          return
        }
        pdfDocRef.current = doc
        setNumPages(doc.numPages)
        setLoadingDoc(false)
      })
      .catch(() => {
        if (!cancelled) {
          setErrorMsg('Unable to load the NK Spices PDF catalogue.')
          setLoadingDoc(false)
        }
      })

    return () => {
      cancelled = true
      if (pdfDocRef.current) {
        pdfDocRef.current.destroy()
        pdfDocRef.current = null
      }
      pageCacheRef.current.forEach((url) => URL.revokeObjectURL(url))
      pageCacheRef.current.clear()
    }
  }, [pdfUrl])

  // Render & cache individual PDF pages efficiently
  const renderPageToUrl = useCallback(async (pageNum: number, scaleFactor: number) => {
    const doc = pdfDocRef.current
    if (!doc) return null

    // Quantize render scale so slight zoom increments don't spam re-renders
    const targetScale = Number((Math.min(2.6, Math.max(1.1, scaleFactor * 1.5))).toFixed(2))
    const cacheKey = `${pageNum}@${targetScale}`
    const cached = pageCacheRef.current.get(cacheKey)
    if (cached) return cached

    const page = await doc.getPage(pageNum)
    const viewport = page.getViewport({ scale: targetScale })
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    canvas.width = Math.floor(viewport.width)
    canvas.height = Math.floor(viewport.height)

    await page.render({ canvasContext: ctx, viewport, canvas }).promise

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png', 0.96)
    )
    if (!blob) return null

    const objectUrl = URL.createObjectURL(blob)
    pageCacheRef.current.set(cacheKey, objectUrl)
    return objectUrl
  }, [])

  // Render visible pages + prefetch neighbors smoothly
  useEffect(() => {
    if (!numPages || loadingDoc) return
    let cancelled = false

    const pagesToEnsure =
      viewMode === 'scroll'
        ? Array.from({ length: numPages }, (_, i) => i + 1)
        : Array.from(
            new Set(
              [currentPage, currentPage + 1, currentPage - 1, currentPage + 2].filter(
                (p) => p >= 1 && p <= numPages
              )
            )
          )

    ;(async () => {
      for (const p of pagesToEnsure) {
        if (cancelled) break
        const url = await renderPageToUrl(p, zoom)
        if (!cancelled && url) {
          setRenderedImages((prev) => (prev[p] === url ? prev : { ...prev, [p]: url }))
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [numPages, currentPage, zoom, viewMode, loadingDoc, renderPageToUrl])

  const goToPage = useCallback(
    (target: number) => {
      if (numPages === 0) return
      const clamped = Math.max(1, Math.min(numPages, target))
      if (clamped === currentPage) return
      setTurnDirection(clamped > currentPage ? 'next' : 'prev')
      setCurrentPage(clamped)
      window.setTimeout(() => setTurnDirection(null), 420)
    },
    [currentPage, numPages]
  )

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'magazine') return
      if (e.key === 'ArrowRight') goToPage(currentPage + 1)
      if (e.key === 'ArrowLeft') goToPage(currentPage - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [currentPage, goToPage, viewMode])

  // Fullscreen sync
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const toggleFullscreen = async () => {
    const el = viewerContainerRef.current
    if (!el) return
    if (!document.fullscreenElement) {
      await el.requestFullscreen().catch(() => {})
    } else {
      await document.exitFullscreen().catch(() => {})
    }
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || viewMode !== 'magazine') return
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    if (Math.abs(delta) > 48) {
      if (delta < 0) goToPage(currentPage + 1)
      else goToPage(currentPage - 1)
    }
    touchStartX.current = null
  }

  const zoomPercent = Math.round(zoom * 100)

  return (
    <div
      ref={viewerContainerRef}
      className={`luxury-surface flex flex-col overflow-hidden rounded-lg ${
        isFullscreen ? 'bg-[#140820] p-4 sm:p-6' : ''
      }`}
    >
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D4AF37]/25 bg-[#140820]/95 px-4 py-3.5 sm:px-6">
        {/* Left: Mode Toggle & Page Indicator */}
        <div className="flex items-center gap-3">
          <div className="inline-flex rounded border border-[#D4AF37]/30 bg-[#210D35] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('magazine')}
              className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
                viewMode === 'magazine'
                  ? 'bg-gold-metallic text-[#140820] font-bold'
                  : 'text-[#FFF8EA]/75 hover:text-[#F0D99A]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Magazine</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('scroll')}
              className={`inline-flex items-center gap-1.5 rounded-sm px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition-colors ${
                viewMode === 'scroll'
                  ? 'bg-gold-metallic text-[#140820] font-bold'
                  : 'text-[#FFF8EA]/75 hover:text-[#F0D99A]'
              }`}
            >
              <Rows3 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Scroll</span>
            </button>
          </div>

          {numPages > 0 && (
            <span className="rounded-sm border border-[#D4AF37]/20 bg-[#210D35]/70 px-3 py-1.5 text-xs font-medium tracking-wider text-[#F0D99A] tabular-nums">
              Page {currentPage} of {numPages}
            </span>
          )}
        </div>

        {/* Center/Right Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Zoom Controls */}
          <div className="inline-flex items-center rounded border border-[#D4AF37]/25 bg-[#210D35]/80">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.75, Number((z - 0.15).toFixed(2))))}
              aria-label="Zoom out"
              className="px-2.5 py-1.5 text-[#F0D99A] hover:bg-[#381653] transition-colors"
            >
              <ZoomOut className="h-4 w-4" />
            </button>
            <span className="min-w-12 text-center text-xs font-medium text-[#FFF8EA] tabular-nums">
              {zoomPercent}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.9, Number((z + 0.15).toFixed(2))))}
              aria-label="Zoom in"
              className="px-2.5 py-1.5 text-[#F0D99A] hover:bg-[#381653] transition-colors"
            >
              <ZoomIn className="h-4 w-4" />
            </button>
            {zoom !== 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="border-l border-[#D4AF37]/20 px-2.5 py-1.5 text-[#FFF8EA]/75 hover:text-[#F0D99A]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'View fullscreen'}
            className="inline-flex items-center gap-1.5 rounded border border-[#D4AF37]/30 bg-[#210D35]/80 px-3 py-1.5 text-xs font-medium tracking-wider uppercase text-[#F0D99A] transition-colors hover:border-[#F0D99A] hover:bg-[#381653]"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="hidden md:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>

          <a
            href={pdfUrl}
            download={downloadFilename}
            className="inline-flex items-center gap-1.5 rounded bg-gold-metallic bg-gold-metallic-hover px-3.5 py-1.5 text-xs font-bold tracking-wider uppercase text-[#140820] transition-all"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Viewer Canvas Area */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative flex-1 overflow-auto bg-[radial-gradient(circle_at_50%_30%,#2d1247_0%,#140820_75%)] p-4 sm:p-8 ${
          isFullscreen ? 'min-h-0' : 'min-h-[620px]'
        }`}
      >
        {loadingDoc ? (
          <div className="flex h-[540px] flex-col items-center justify-center gap-4 text-center">
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-[#D4AF37]/25 border-t-[#F0D99A]" />
            <p className="font-serif text-xl text-[#F0D99A]">Preparing Digital Catalogue...</p>
          </div>
        ) : errorMsg ? (
          <div className="flex h-[480px] flex-col items-center justify-center gap-4 text-center">
            <p className="text-rose-300">{errorMsg}</p>
            <a
              href={pdfUrl}
              download={downloadFilename}
              className="rounded bg-gold-metallic px-5 py-2.5 text-xs font-bold uppercase text-[#140820]"
            >
              Download PDF Directly
            </a>
          </div>
        ) : viewMode === 'magazine' ? (
          <div className="flex flex-col items-center justify-center">
            {/* Magazine Stage with Book Spine & Page Turn Transition */}
            <div className="relative flex w-full items-center justify-center gap-3 sm:gap-6">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Previous catalogue page"
                className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#140820]/85 text-[#F0D99A] shadow-lg transition-all hover:border-[#F0D99A] hover:bg-[#381653] disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <div
                className="relative overflow-hidden rounded-sm border border-[#D4AF37]/40 bg-[#FFF8EA] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.95)] transition-transform duration-300"
                style={{
                  width: `${Math.round(580 * zoom)}px`,
                  maxWidth: zoom <= 1 ? '100%' : 'none',
                  perspective: '1600px',
                }}
              >
                <div
                  className="transition-all duration-500 ease-out"
                  style={{
                    transform:
                      turnDirection === 'next'
                        ? 'rotateY(-6deg) scale(0.985)'
                        : turnDirection === 'prev'
                          ? 'rotateY(6deg) scale(0.985)'
                          : 'rotateY(0deg) scale(1)',
                  }}
                >
                  {renderedImages[currentPage] ? (
                    <img
                      src={renderedImages[currentPage]}
                      alt={`NK Spices Catalogue Page ${currentPage}`}
                      className="block h-auto w-full select-none"
                      draggable={false}
                    />
                  ) : (
                    <div className="flex aspect-[3/4] w-full items-center justify-center bg-[#210D35] text-sm text-[#F0D99A]">
                      Rendering Page {currentPage}...
                    </div>
                  )}
                </div>

                {/* Subtle Spine Shadow Overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-black/20 to-transparent"
                />
              </div>

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= numPages}
                aria-label="Next catalogue page"
                className="hidden sm:inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#140820]/85 text-[#F0D99A] shadow-lg transition-all hover:border-[#F0D99A] hover:bg-[#381653] disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Bottom Page Navigator & Mobile Controls */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1}
                className="inline-flex sm:hidden items-center gap-1 rounded border border-[#D4AF37]/35 bg-[#210D35] px-3.5 py-2 text-xs font-semibold uppercase text-[#F0D99A] disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: numPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    aria-label={`Jump to page ${pageNum}`}
                    className={`h-9 min-w-9 rounded-sm px-3 text-xs font-semibold transition-all tabular-nums ${
                      currentPage === pageNum
                        ? 'bg-gold-metallic text-[#140820] shadow-md'
                        : 'border border-[#D4AF37]/25 bg-[#210D35]/70 text-[#FFF8EA]/80 hover:border-[#F0D99A]'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage >= numPages}
                className="inline-flex sm:hidden items-center gap-1 rounded border border-[#D4AF37]/35 bg-[#210D35] px-3.5 py-2 text-xs font-semibold uppercase text-[#F0D99A] disabled:opacity-35"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Continuous Scrollable Magazine Mode */
          <div className="flex flex-col items-center gap-8">
            {Array.from({ length: numPages }, (_, idx) => idx + 1).map((pageNum) => (
              <div
                key={pageNum}
                className="relative overflow-hidden rounded-sm border border-[#D4AF37]/35 bg-[#FFF8EA] shadow-2xl"
                style={{
                  width: `${Math.round(640 * zoom)}px`,
                  maxWidth: zoom <= 1 ? '100%' : 'none',
                }}
              >
                <div className="flex items-center justify-between bg-[#140820] px-4 py-2 text-[11px] tracking-[0.18em] uppercase text-[#F0D99A]">
                  <span>NK Spices Official Catalogue</span>
                  <span>
                    Page {pageNum} of {numPages}
                  </span>
                </div>
                {renderedImages[pageNum] ? (
                  <img
                    src={renderedImages[pageNum]}
                    alt={`NK Spices Catalogue Page ${pageNum}`}
                    className="block h-auto w-full"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex aspect-[3/4] w-full items-center justify-center bg-[#210D35] text-sm text-[#F0D99A]">
                    Loading Page {pageNum}...
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
