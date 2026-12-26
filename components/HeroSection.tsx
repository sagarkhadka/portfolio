'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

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

export function HeroSection() {
	const root = useRef<HTMLElement>(null)
	const previousCell = useRef('')
	const cellTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>())
	const [layout, setLayout] = useState<GridLayout | null>(null)
	const [activeCells, setActiveCells] = useState<Record<string, true>>({})

	useEffect(() => {
		const element = root.current
		if (!element) return

		const resizeObserver = new ResizeObserver(() => {
			const { width, height } = element.getBoundingClientRect()
			setLayout(getGridLayout(width, height))
		})

		resizeObserver.observe(element)
		return () => {
			resizeObserver.disconnect()
			cellTimers.current.forEach(clearTimeout)
		}
	}, [])

	useGSAP(
		() => {
			const media = gsap.matchMedia()
			media.add('(prefers-reduced-motion: no-preference)', () => {
				gsap
					.timeline({ defaults: { ease: 'power3.out' } })
					.from('[data-hero-meta]', {
						y: 12,
						autoAlpha: 0,
						duration: 0.55,
						stagger: 0.08
					})
					.from(
						'[data-hero-line]',
						{ yPercent: 110, duration: 0.9, stagger: 0.12 },
						'-=0.2'
					)
					.from(
						'[data-hero-foot]',
						{ y: 12, autoAlpha: 0, duration: 0.6, stagger: 0.1 },
						'-=0.3'
					)
			})
			return () => media.revert()
		},
		{ scope: root }
	)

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

	function handlePointerMove(event: PointerEvent<HTMLElement>) {
		if (event.pointerType === 'touch' || !layout) return

		const bounds = event.currentTarget.getBoundingClientRect()
		const offsetX = (layout.columns * layout.cellSize - bounds.width) / 2
		const offsetY = (layout.rows * layout.cellSize - bounds.height) / 2
		const column = Math.min(
			layout.columns - 1,
			Math.floor((event.clientX - bounds.left + offsetX) / layout.cellSize)
		)
		const row = Math.min(
			layout.rows - 1,
			Math.floor((event.clientY - bounds.top + offsetY) / layout.cellSize)
		)
		const key = `${column}:${row}`

		if (key === previousCell.current) return
		previousCell.current = key
		activateCell(key)
	}

	return (
		<section
			ref={root}
			aria-labelledby='hero-title'
			onPointerMove={handlePointerMove}
			onPointerLeave={() => {
				previousCell.current = ''
			}}
			className='hero-section relative isolate flex flex-col overflow-hidden bg-hero-background px-5 pb-6 pt-5 text-hero-foreground sm:px-8 sm:pb-8 sm:pt-6 lg:px-12'>
			<div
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

			<div className='relative z-10 my-auto flex mix-blend-difference flex-col items-center py-16 text-center sm:py-20'>
				<p
					data-hero-meta
					className='mb-6 font-sans text-xs font-semibold uppercase tracking-widest text-white/45 sm:mb-8'>
					Independent front-end developer
				</p>
				<h1
					id='hero-title'
					className='font-sans text-2xl font-normal uppercase leading-none tracking-tight'>
					<span className='block overflow-hidden'>
						<span data-hero-line className='block'>
							Sagar
						</span>
					</span>
					<span className='block text-3xl leading-none tracking-normal'>
						<span data-hero-line className='block'>
							Khadka
						</span>
					</span>
				</h1>
				<p
					data-hero-foot
					className='mt-7 font-sans text-xs font-medium uppercase tracking-widest text-white/60 sm:mt-9'>
					Based in Kathmandu <span className='px-2 text-white/30'>·</span>{' '}
					Working worldwide
				</p>
			</div>

			<footer className='relative z-10 flex mix-blend-difference items-end justify-between border-t border-white/15 pt-4 font-sans text-xs font-semibold uppercase tracking-wider text-white/50 sm:pt-5'>
				<span data-hero-foot>Edition 026</span>
				<a
					data-hero-foot
					href='#work'
					className='transition-opacity hover:opacity-60'>
					Portfolio © {new Date().getFullYear()}
				</a>
				<span data-hero-foot>Scroll to explore ↓</span>
			</footer>
		</section>
	)
}
