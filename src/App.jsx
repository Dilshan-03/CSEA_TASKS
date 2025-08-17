import React from 'react'
import Navbar from './components/Navbar'
import EventsSection from './components/EventsSection'
import Footer from './components/Footer'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl">
        <EventsSection />
      </main>
      <Footer />
    </div>
  )
}

export default App







