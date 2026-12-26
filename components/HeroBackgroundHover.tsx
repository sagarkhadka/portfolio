'use client'

import { useEffect, useRef, useState } from 'react'

const maxCellSize = 75
const maxActiveCells = 6
const cellDuration = 600

type GridLayout = { columns: number; rows: number; cellSize: number }

function getGridLayout(width: number, height: number): GridLayout {
	const cellSize = Math.min(
		maxCellSize,
		width / Math.ceil(width / maxCellSize),
		height / Math.ceil(height / maxCellSize)
	)

	return {
		cellSize,
		columns: Math.ceil(width / cellSize),
		rows: Math.ceil(height / cellSize)
	}
}

export function HeroBackgroundHover() {
	const root = useRef<HTMLDivElement>(null)
	const previousCell = useRef('')
	const layoutRef = useRef<GridLayout | null>(null)
	const cellTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>())
	const [layout, setLayout] = useState<GridLayout | null>(null)
	const [activeCells, setActiveCells] = useState<Record<string, true>>({})

	useEffect(() => {
		const container = root.current
		if (!container) return

		const resizeObserver = new ResizeObserver(() => {
			const { width, height } = container.getBoundingClientRect()
			if (!width || !height) return
			const nextLayout = getGridLayout(width, height)
			layoutRef.current = nextLayout
			setLayout(nextLayout)
		})

		function activateCell(key: string) {
			const previousTimer = cellTimers.current.get(key)
			if (previousTimer) {
				clearTimeout(previousTimer)
				cellTimers.current.delete(key)
			}

			const evicted: string[] = []
			if (cellTimers.current.size >= maxActiveCells) {
				const oldest = cellTimers.current.keys().next().value
				if (oldest) {
					const timer = cellTimers.current.get(oldest)
					if (timer) clearTimeout(timer)
					cellTimers.current.delete(oldest)
					evicted.push(oldest)
				}
			}

			setActiveCells((current) => {
				const next = { ...current }
				evicted.forEach((cell) => delete next[cell])
				next[key] = true
				return next
			})

			cellTimers.current.set(
				key,
				setTimeout(() => {
					setActiveCells((current) => {
						const next = { ...current }
						delete next[key]
						return next
					})
					cellTimers.current.delete(key)
				}, cellDuration)
			)
		}

		function handlePointerMove(event: globalThis.PointerEvent) {
			const element = root.current
			const currentLayout = layoutRef.current
			if (event.pointerType === 'touch' || !currentLayout || !element) return

			const bounds = element.getBoundingClientRect()
			if (
				event.clientX < bounds.left ||
				event.clientX >= bounds.right ||
				event.clientY < bounds.top ||
				event.clientY >= bounds.bottom
			) {
				previousCell.current = ''
				return
			}

			const offsetX = (currentLayout.columns * currentLayout.cellSize - bounds.width) / 2
			const offsetY = (currentLayout.rows * currentLayout.cellSize - bounds.height) / 2
			const column = Math.min(
				currentLayout.columns - 1,
				Math.floor((event.clientX - bounds.left + offsetX) / currentLayout.cellSize)
			)
			const row = Math.min(
				currentLayout.rows - 1,
				Math.floor((event.clientY - bounds.top + offsetY) / currentLayout.cellSize)
			)
			const key = `${column}:${row}`

			if (key === previousCell.current) return
			previousCell.current = key
			activateCell(key)
		}

		resizeObserver.observe(container)
		window.addEventListener('pointermove', handlePointerMove)
		return () => {
			resizeObserver.disconnect()
			window.removeEventListener('pointermove', handlePointerMove)
			cellTimers.current.forEach(clearTimeout)
		}
	}, [])

	return (
		<div
			ref={root}
			aria-hidden='true'
			className='pointer-events-none absolute inset-0 z-0 overflow-hidden'>
			{layout && (
				<div
					className='absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2'
					style={{
						gridTemplateColumns: `repeat(${layout.columns}, ${layout.cellSize}px)`,
						gridAutoRows: `${layout.cellSize}px`
					}}>
					{Array.from(
						{ length: layout.columns * layout.rows },
						(_, index) => {
							const key = `${index % layout.columns}:${Math.floor(index / layout.columns)}`
							return (
								<div
									key={key}
									className={`border-0 transition-colors duration-300 ease-in-out ${activeCells[key] ? 'bg-hero-cell' : 'bg-transparent'}`}
								/>
							)
						}
					)}
				</div>
			)}
		</div>
	)
}
