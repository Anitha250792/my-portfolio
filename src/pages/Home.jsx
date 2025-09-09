import React from 'react'

export default function Home() {
  return (
    <section className="bg-gradient-to-br from-indigo-50 to-pink-50 min-h-screen">
      <div className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        {/* Hero left */}
        <div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Hi, I’m <span className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">Ani</span> 👋
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-lg">
            A passionate front-end developer who builds beautiful, fast, and accessible web experiences using modern technologies.
          </p>
          <div className="flex gap-4">
            <a href="/contact" className="px-6 py-3 rounded-lg bg-indigo-600 text-white font-medium shadow hover:scale-105 transition">
              Contact Me
            </a>
            <a href="#projects" className="px-6 py-3 rounded-lg border border-gray-300 bg-white hover:bg-gray-100 font-medium transition">
              View Projects
            </a>
          </div>
        </div>

        {/* Hero right */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-pink-400 rounded-2xl blur-2xl opacity-40"></div>
            <img
              src="/assets/ani.jpg"
              alt="Ani"
              className="relative w-72 h-72 object-cover rounded-2xl shadow-xl border-4 border-white"
            />
          </div>
        </div>
      </div>

      {/* Projects */}
      <section id="projects" className="container mx-auto px-6 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">✨ Featured Projects</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {['Project One', 'Project Two', 'Project Three'].map((title, idx) => (
            <article
              key={idx}
              className="group bg-white rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform"
            >
              <div className="h-40 bg-gradient-to-br from-indigo-100 to-pink-100 rounded-xl mb-4"></div>
              <h4 className="font-semibold text-lg mb-2">{title}</h4>
              <p className="text-gray-600 text-sm mb-4">A short description about this project and technologies used.</p>
              <div className="flex gap-4 text-sm">
                <a href="#" className="text-indigo-600 hover:underline">View</a>
                <a href="#" className="text-gray-500 hover:underline">Code</a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </section>
  )
}
