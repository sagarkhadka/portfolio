'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Pixelify_Sans } from 'next/font/google'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { CustomEase } from 'gsap/CustomEase'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP, SplitText, CustomEase)

const pixelify = Pixelify_Sans({ subsets: ['latin'], weight: '400' })

const setTheme = (theme: 'dark' | 'light') => {
	document.documentElement.dataset.theme = theme
	window.localStorage.setItem('portfolio-theme', theme)
}

const Hero = () => {
	const root = useRef<HTMLDivElement>(null)
	const name = useRef<HTMLSpanElement>(null)
	const details = useRef<HTMLSpanElement>(null)

	useGSAP(
		(_, contextSafe) => {
			let active = true

			const animate = contextSafe!(() => {
				if (!name.current || !details.current) return

				const savedTheme = window.localStorage.getItem('portfolio-theme')
				if (savedTheme === 'light' || savedTheme === 'dark') {
					document.documentElement.dataset.theme = savedTheme
				}

				const reducedMotion = window.matchMedia(
					'(prefers-reduced-motion: reduce)'
				).matches
				gsap.set(details.current, {
					display: 'block',
					position: reducedMotion ? 'static' : 'absolute',
					left: 0,
					right: 0,
					top: '100%',
					autoAlpha: reducedMotion ? 1 : 0
				})

				const nameSplit = SplitText.create(name.current, {
					type: 'lines,words',
					tag: 'span',
					wordsClass: 'hero-word',
					linesClass: 'hero-line',
					aria: 'auto'
				})
				const detailsSplit = SplitText.create(details.current, {
					type: 'lines,words',
					tag: 'span',
					wordsClass: 'hero-word',
					linesClass: 'hero-line',
					ignore: '[data-theme-control]',
					aria: 'auto'
				})
				const themeButtons = root.current?.querySelectorAll<HTMLElement>(
					'[data-theme-control]'
				)
				gsap.set(root.current, {
					scale: reducedMotion ? 1 : 0.75,
					opacity: 1
				})

				if (reducedMotion) {
					gsap.set(themeButtons ?? [], { autoAlpha: 1, pointerEvents: 'auto' })
					return
				}
				const customEase = CustomEase.create(
					'custom',
					'M0,0 C0.77,0 0.175,1 1,1'
				)

				gsap.set(details.current, {
					position: 'static',
					height: 0,
					overflow: 'hidden',
					autoAlpha: 0
				})
				const timeline = gsap.timeline({
					delay: 0.3,
					defaults: { ease: customEase }
				})
				timeline
					.addLabel('name')
					.fromTo(
						nameSplit.words,
						{ yPercent: 100, autoAlpha: 0 },
						{
							yPercent: 0,
							autoAlpha: 1,
							duration: 0.7,
							stagger: 0.06
						},
						'name'
					)
					.addLabel('expand', '+=0.4')
					.to(root.current, { scale: 1, duration: 0.9 }, 'expand')
					.to(
						details.current,
						{ height: 'auto', autoAlpha: 1, duration: 0.4 },
						'expand'
					)
					.fromTo(
						detailsSplit.words,
						{ yPercent: 100, autoAlpha: 0 },
						{
							yPercent: 0,
							autoAlpha: 1,
							duration: 0.6,
							stagger: 0.025
						},
						'<'
					)
					.to(themeButtons ?? [], {
						autoAlpha: 1,
						pointerEvents: 'auto',
						duration: 0.35,
						stagger: 0.1
					})
			})

			document.fonts.ready.then(() => {
				if (active) animate()
			})

			return () => {
				active = false
			}
		},
		{ scope: root }
	)

	return (
		<section id='top' className='flex h-screen items-center justify-center'>
			<div ref={root} className='wrapper p-6 opacity-0'>
				<div className='hero-title relative -translate-y-3 text-center'>
					<h1 className='name font-serif pt-1 text-4xl uppercase leading-none tracking-tighter sm:text-6xl'>
						<span ref={name} className='name block [&>.hero-line]:pt-1'>
							<span className='font-script'>S</span>agar Khadk
							<span className='font-script'>A</span>
						</span>
						<span ref={details} className='hidden'>
							YOUR FRIENDLY
							<br />
							NEIGHBOURHOOD
							<br />
							<span className={pixelify.className}>WEB DEVELOPER</span>
							<br />
							<span className='hero-last-line'>
								<button
									data-theme-control
									type='button'
									aria-label='Switch to dark theme'
									className='hero-theme-button'
									onClick={() => setTheme('dark')}>
									<Image
										src='/nepal-moon.svg'
										width={32}
										height={32}
										alt=''
										className='hero-theme-icon'
									/>
								</button>
								<span>FROM NEPAL</span>
								<button
									data-theme-control
									type='button'
									aria-label='Switch to light theme'
									className='hero-theme-button'
									onClick={() => setTheme('light')}>
									<Image
										src='/nepal-sun.svg'
										width={32}
										height={32}
										alt=''
										className='hero-theme-icon'
									/>
								</button>
							</span>
						</span>
					</h1>
				</div>
			</div>
		</section>
	)
}

export default Hero
