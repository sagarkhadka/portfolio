import { ArrowUpRight } from 'lucide-react'

export function Header() {
	return (
		<header className='fixed right-5 top-5 z-50 font-sans text-xs font-semibold uppercase tracking-widest text-hero-foreground sm:right-8 sm:top-6'>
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
