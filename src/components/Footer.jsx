import React from 'react'

export default function Footer() {
  return (
    <footer className="relative bg-white mt-20 border-t">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 to-pink-500"></div>
      <div className="container mx-auto px-6 py-8 text-center text-gray-600">
        © {new Date().getFullYear()} Ani — Crafted with ❤️ using React + Tailwind
      </div>
    </footer>
  )
}
