import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './Components/Header'
import Hero from './Components/Hero'
import Media from './Components/Media'
import Packages from './Components/Packages'
import Edition from './Components/Edition'
import History from './Components/History'
import SpeakersSection from './Components/SpeakersSection'
import Footer from './Components/Footer'

function App() {


  return (
    <>
      <Header />
      <Hero />
      <Media />
      <Packages />
      <Edition />
      <History />
      <SpeakersSection />
      <Footer />
    </>
  )
}

export default App
