import { ArrowUpRight } from 'lucide-react'

export function Header() {
	return (
		<header className='relative z-50 flex items-center justify-between bg-hero-background px-5 py-5 font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-hero-foreground sm:px-8 sm:py-6 sm:text-xs lg:px-12'>
			<span className='text-white/60'>Sagar Khadka</span>
			<nav aria-label='Main navigation' className='flex gap-5 sm:gap-8'>
				<a className='transition-opacity hover:opacity-60' href='#work'>Work</a>
				<a className='transition-opacity hover:opacity-60' href='#profile'>About</a>
				<a className='transition-opacity hover:opacity-60' href='mailto:khadkasagar109@gmail.com'>
					Contact <ArrowUpRight className='ml-0.5 inline size-3' />
				</a>
			</nav>
		</header>
	)
}
