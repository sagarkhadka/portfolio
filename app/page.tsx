import { type Metadata } from 'next'
import { notFound } from 'next/navigation'
import { asImageSrc, isFilled } from '@prismicio/client'
import { SliceZone } from '@prismicio/react'
import { PrismicNextImage } from '@prismicio/next'
import { ArrowUpRight, MapPin } from 'lucide-react'

import { createClient } from '@/prismicio'
import { components } from '@/slices'
import { Bounded } from '@/components/Bounded'
import { HeroSection } from '@/components/HeroSection'
import Hero from '@/components/hero'

const SOCIAL = [
	{
		label: 'Github',
		url: 'https://www.github.com/sagarkhadka'
	},
	{
		label: 'Linkedin',
		url: 'https://www.linkedin.com/in/sagarkdk/'
	},
	{
		label: 'Email',
		url: 'mailto:khadkasagar109@gmail.com'
	},
	{
		label: 'WhatsApp',
		url: 'https://wa.me/9779863692780'
	}
]

export default async function Page() {
	const client = createClient()
	const page = await client.getSingle('home_page').catch(() => notFound())

	return (
		<>
			{/* <Preloader /> */}
			{/* <HeroSection /> */}
			<Hero />
			<Bounded
				as='main'
				className='py-8 font-sans md:py-10'>
				<div className='grid items-start gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-10'>
					<aside
						id='profile'
						className='lg:sticky lg:top-8'>
						<div className='overflow-hidden rounded-md border border-white/15 bg-[#171717]'>
							<div className='portfolio-banner relative h-32 overflow-hidden'>
								<span className='absolute bottom-4 left-6 text-[10px] font-semibold tracking-[0.24em] text-white/80'>
									DESIGN · ENGINEERING · PEOPLE
								</span>
							</div>
							{isFilled.image(page.data.portrait) ? (
								<div className='relative -mt-12 ml-6 size-24 overflow-hidden rounded-full border-4 border-[#171717] bg-[#292929]'>
									<PrismicNextImage
										field={page.data.portrait}
										fallbackAlt=''
										fill
										sizes='96px'
										className='object-cover'
									/>
								</div>
							) : (
								<div className='profile-monogram relative -mt-12 ml-6 flex size-24 items-center justify-center rounded-full border-4 border-[#171717] font-heading text-3xl font-bold text-white'>
									SK
								</div>
							)}
							<div className='space-y-4 px-5 pb-5 pt-3'>
								<div>
									<h1 className='font-heading text-4xl font-bold leading-[0.98] tracking-tight text-white'>
										Sagar
										<br />
										Khadka
									</h1>
									<p className='mt-3 text-sm leading-6 text-white/65'>
										Front-end developer focused on people, not just pixels.
									</p>
								</div>
								<div className='flex items-center gap-2 text-xs text-white/50'>
									<MapPin
										className='size-4 text-white/60'
										aria-hidden='true'
									/>
									Kathmandu, Nepal
								</div>
								<hr className='border-white/15' />
								<nav
									aria-label='Social links'
									className='flex flex-col gap-1'>
									{SOCIAL.map(({ label, url }) => (
										<a
											key={url}
											href={url}
											target='_blank'
											rel='noreferrer'
											className='group relative flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-white/70 transition hover:bg-white/5 hover:text-white'>
											<span>{label}</span>
											<ArrowUpRight className='size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5' />
										</a>
									))}
								</nav>
							</div>
						</div>
					</aside>
					<div
						id='work'
						className='min-w-0 space-y-8'>
						<div className='flex flex-col gap-6'>
							<SliceZone
								slices={page.data.slices}
								components={components}
							/>
						</div>
					</div>
				</div>
			</Bounded>
		</>
	)
}

export async function generateMetadata(): Promise<Metadata> {
	const client = createClient()
	const page = await client.getSingle('home_page').catch(() => notFound())

	return {
		title: page.data.meta_title || 'Sagar Khadka — Front-end Developer',
		description:
			page.data.meta_description ||
			'Design-minded front-end developer building thoughtful digital experiences.',
		openGraph: {
			images: [{ url: asImageSrc(page.data.meta_image) ?? '' }]
		}
	}
}
