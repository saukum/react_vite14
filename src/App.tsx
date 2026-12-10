import { useState } from 'react'
import { ContactForm } from './components/ContactForm'
import { Destinations } from './components/Destinations'
import { Faq } from './components/Faq'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { MobileBar } from './components/MobileBar'
import { Process } from './components/Process'
import { Services } from './components/Services'

export default function App() {
  const [country, setCountry] = useState('')

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Destinations onSelect={setCountry} />
        <Services />
        <Process />
        <Faq />
        <ContactForm country={country} onCountryChange={setCountry} />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
