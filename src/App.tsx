import { useEffect } from 'react'
import { initSmooth } from './lib/smooth'
import { useReveal } from './lib/useReveal'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Story from './components/Story'
import Materials from './components/Materials'
import Lorries from './components/Lorries'
import Guide from './components/Guide'
import Calculator from './components/Calculator'
import Rates from './components/Rates'
import Services from './components/Services'
import Areas from './components/Areas'
import Proof from './components/Proof'
import Faq from './components/Faq'
import Quote from './components/Quote'
import Footer from './components/Footer'
import Dock from './components/Dock'

export default function App() {
  useEffect(() => initSmooth(), [])
  useReveal()

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Materials />
        <Lorries />
        <Guide />
        <Calculator />
        <Rates />
        <Services />
        <Areas />
        <Proof />
        <Faq />
        <Quote />
      </main>
      <Footer />
      <Dock />
    </>
  )
}
