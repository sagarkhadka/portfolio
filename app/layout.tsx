import type { Metadata } from 'next'
import { Great_Vibes, Syne, Manrope, Source_Serif_4 } from 'next/font/google'
import { PrismicPreview } from '@prismicio/next'
import { repositoryName } from '@/prismicio'
import { Header } from '@/components/Header'

import './globals.css'

const manrope = Manrope({
	variable: '--font-manrope',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700']
})

const syne = Syne({
	variable: '--font-syne',
	subsets: ['latin'],
	weight: ['400', '500', '600', '700', '800']
})

const script = Great_Vibes({
	variable: '--font-great-vibes',
	subsets: ['latin'],
	weight: '400'
})

const serif = Source_Serif_4({
	variable: '--font-serif',
	subsets: ['latin'],
	weight: '400'
})

export const metadata: Metadata = {
	title: 'Sagar Khadka — Front-end Developer',
	description:
		'Design-minded front-end developer building thoughtful digital experiences.'
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en'>
			<body
				className={`${syne.variable} ${script.variable} ${serif.variable} ${manrope.variable} antialiased`}>
				<Header />
				{children}
			</body>
			<PrismicPreview repositoryName={repositoryName} />
		</html>
	)
}
