import React from 'react'
import About from '../components/About'
import Hero from '../components/Hero'
import Skills from '../components/skills'
import Projects from '../components/Projects'
import Contact from '../components/contact.jsx'
import Footer from '../components/Footer'

const Home = () => {
	return (
		<main className="min-h-screen bg-[var(--color-dark-100)] text-white">
			<Hero />
			<About />
			<Skills />
			<Projects />
			<Contact />
			<Footer />
		</main>
	)
}

export default Home
