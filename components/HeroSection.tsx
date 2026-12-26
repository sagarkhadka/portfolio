'use client'

import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export function HeroSection() {
	const root = useRef<HTMLElement>(null)

	useGSAP(
		() => {
			const media = gsap.matchMedia()
			media.add('(prefers-reduced-motion: no-preference)', () => {
				const finalLines = gsap.utils.toArray<HTMLElement>(
					'[data-hero-final-line]'
				)
				gsap.set(finalLines, { yPercent: 110, autoAlpha: 0 })

				gsap
					.timeline({ delay: 0.35, defaults: { ease: 'power3.inOut' } })
					.to('[data-hero-initial]', {
						autoAlpha: 0,
						scale: 0.82,
						duration: 0.7
					})
					.to(
						'[data-hero-final]',
						{ height: 'auto', autoAlpha: 1, duration: 0.65 },
						'-=0.25'
					)
					.to(
						finalLines,
						{
							yPercent: 0,
							autoAlpha: 1,
							duration: 0.85,
							stagger: 0.1,
							ease: 'power3.out'
						},
						'-=0.35'
					)
			})
			return () => media.revert()
		},
		{ scope: root }
	)
	return (
		<section
			ref={root}
			aria-labelledby='hero-title'
			className='hero-section relative isolate flex items-center justify-center overflow-hidden bg-hero-background px-5 text-hero-foreground sm:px-8 lg:px-12'>

			<div className='relative z-10 mx-auto w-full max-w-6xl text-center'>
				<div
					aria-hidden='true'
					className='absolute inset-x-0 top-1/2 hidden -translate-y-1/2 justify-between font-serif text-xs font-semibold uppercase tracking-widest text-white/50 lg:flex'>
					<span>
						Independent
						<br />
						Web developer
					</span>
					<span className='text-right'>
						Kathmandu
						<br />
						Nepal
					</span>
				</div>

				<p
					data-hero-initial
					aria-hidden='true'
					className='hero-initial font-serif text-2xl uppercase tracking-tight sm:text-3xl'>
					Sagar Khadka
				</p>

				<h1
					id='hero-title'
					data-hero-final
					className='hero-final font-serif text-4xl font-normal uppercase leading-none tracking-tight sm:text-5xl md:text-6xl lg:text-7xl'>
					<span className='block overflow-hidden'>
						<span
							data-hero-final-line
							className='block normal-case'>
							Sagar Khadka
						</span>
					</span>
					<span className='block overflow-hidden'>
						<span
							data-hero-final-line
							className='block'>
							Independent
						</span>
					</span>
					<span className='block overflow-hidden'>
						<span
							data-hero-final-line
							className='block'>
							Web developer
						</span>
					</span>
					<span className='block overflow-hidden'>
						<span
							data-hero-final-line
							className='block'>
							Based in Kathmandu
						</span>
					</span>
					<span className='block overflow-hidden'>
						<span
							data-hero-final-line
							className='block'>
							Portfolio © {new Date().getFullYear()}
						</span>
					</span>
				</h1>
			</div>
		</section>
	)
}
