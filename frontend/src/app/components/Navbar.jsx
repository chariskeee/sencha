"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { ChevronDown } from "lucide-react"

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:3001"

export default function Navbar() {
  const [categories, setCategories] = useState([])
  const [open, setOpen] = useState(false)

  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch(`${API_BASE}/api/categories`)
        const data = await res.json()
        setCategories(data)
      } catch (err) {
        console.error("Failed to load categories:", err)
      }
    }
    fetchCategories()
  }, [])

  return (
    <nav className="w-full bg-[#3b2f2f] text-white px-6 py-4 flex justify-between items-center relative">
      {/* Logo */}
      <Link href="/" className="text-xl font-bold">
        USydSwaps
      </Link>

      {/* Menu */}
      <div className="flex gap-6 items-center">
        {/* Marketplace dropdown on click */}
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1 hover:underline"
          >
            Marketplace
            <ChevronDown
              size={16}
              className={`mt-0.5 transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>

          {open && (
            <div className="absolute left-0 mt-2 bg-white text-black rounded-lg shadow-lg w-40 z-50">
              {categories.map((cat) => (
                <Link
                  key={cat._id}
                  href={`/marketplace/${cat.name}`}
                  className="flex justify-between items-center px-4 py-2 hover:bg-gray-100"
                  onClick={() => setOpen(false)} // close after click
                >
                  {cat.name}
                  <span>›</span>
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link href="/how-we-work" className="hover:underline">
          How We Work
        </Link>
        <Link href="/post-listing" className="hover:underline">
          Post A Listing
        </Link>
        <Link href="/profile" className="hover:underline">
          Profile
        </Link>
      </div>
    </nav>
  )
}
