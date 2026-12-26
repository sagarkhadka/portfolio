'use client'

import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowUpRight } from 'lucide-react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const maxCellSize = 75
const maxActiveCells = 6
const hoverColor = '#f1f0ed'

type GridLayout = { columns: number; rows: number; cellSize: number }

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
			const cellSize = Math.min(
				maxCellSize,
				width / Math.ceil(width / maxCellSize),
				height / Math.ceil(height / maxCellSize)
			)
			setLayout({
				cellSize,
				columns: Math.ceil(width / cellSize),
				rows: Math.ceil(height / cellSize)
			})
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
					.timeline({ delay: 2.75, defaults: { ease: 'power3.out' } })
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

	function followPointer(event: PointerEvent<HTMLElement>) {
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
		const oldTimer = cellTimers.current.get(key)
		if (oldTimer) {
			clearTimeout(oldTimer)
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
			}, 1000)
		)
	}

	return (
		<section
			ref={root}
			aria-labelledby='hero-title'
			onPointerMove={followPointer}
			onPointerLeave={() => {
				previousCell.current = ''
			}}
			className='relative isolate flex min-h-[min(780px,100svh)] flex-col overflow-hidden bg-[#111] px-5 pb-6 pt-5 text-[#f1f0ed] sm:px-8 sm:pb-8 sm:pt-6 lg:px-12'>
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
										className='border-0 transition-[background-color] duration-300 ease-in-out'
										style={{
											backgroundColor: activeCells[key]
												? hoverColor
												: 'transparent'
										}}
									/>
								)
							}
						)}
					</div>
				)}
			</div>

			<header className='relative z-10 flex mix-blend-difference items-center justify-between font-sans text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-xs'>
				<span
					data-hero-meta
					className='text-white/60'>
					Sagar Khadka
				</span>
				<nav
					data-hero-meta
					aria-label='Main navigation'
					className='flex gap-5 sm:gap-8'>
					<a
						className='transition-opacity hover:opacity-60'
						href='#work'>
						Work
					</a>
					<a
						className='transition-opacity hover:opacity-60'
						href='#profile'>
						About
					</a>
					<a
						className='transition-opacity hover:opacity-60'
						href='mailto:khadkasagar109@gmail.com'>
						Contact <ArrowUpRight className='ml-0.5 inline size-3' />
					</a>
				</nav>
			</header>

			<div className='relative z-10 my-auto flex mix-blend-difference flex-col items-center py-16 text-center sm:py-20'>
				<p
					data-hero-meta
					className='mb-6 font-sans text-[9px] font-semibold uppercase tracking-[0.24em] text-white/45 sm:mb-8 sm:text-[10px]'>
					Independent front-end developer
				</p>
				<h1
					id='hero-title'
					className='uppercase text-2xl font-sans font-normal leading-[0.78] tracking-[-0.07em]'>
					<span className='block overflow-hidden pb-[0.08em]'>
						<span
							data-hero-line
							className='block'>
							Sagar
						</span>
					</span>
					<span className='block overflow-visible pb-[0.08em] text-[1.12em] leading-[0.9] tracking-normal'>
						<span
							data-hero-line
							className='block'>
							Khadka
						</span>
					</span>
				</h1>
				<p
					data-hero-foot
					className='mt-7 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-white/60 sm:mt-9 sm:text-xs'>
					Based in Kathmandu <span className='px-2 text-white/30'>·</span>{' '}
					Working worldwide
				</p>
			</div>

			<footer className='relative z-10 flex mix-blend-difference items-end justify-between border-t border-white/15 pt-4 font-sans text-[9px] font-semibold uppercase tracking-[0.16em] text-white/50 sm:pt-5 sm:text-[10px]'>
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
