import React from 'react'

const Hero = () => {
  return (
    <section className="w-full bg-gray-100 py-8 px-4 md:px-8 lg:px-16">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-4">
        
        <h2 className="flex-1 text-2xl font-semibold text-gray-800 text-center md:text-left">
          Support Portal
        </h2>
      
        <button className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
          My tickets
        </button>
      </div>

      <div className="mt-6 max-w-4xl mx-auto">
        <input
          type="search"
          placeholder="Eg: How do I open my account, How do I activate F&O..."
          className="w-full px-4 py-3 border border-gray-300 rounded bg-cyan-50 focus:outline-none focus:border-blue-500"
        />
      </div>
    </section>
  )
}

export default Hero
