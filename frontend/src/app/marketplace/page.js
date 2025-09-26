'use client';

import {useEffect, useState} from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export default function MarketplacePage () {
  const [categories, setCategories] = useState ([]);

  useEffect (() => {
    async function fetchCategories () {
      try {
        const res = await fetch (`${API_BASE}/api/categories`);
        const data = await res.json ();
        setCategories (data);
      } catch (err) {
        console.error ('Failed to load categories:', err);
      }
    }
    fetchCategories ();
  }, []);

  return (
    <div className="min-h-screen bg-[#f1f8f2] flex flex-col">
      <Navbar />
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold mb-6">Browse Categories</h1>
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map (cat => (
            <Link
              key={cat._id}
              href={`/marketplace/${cat.name}`}
              className="px-6 py-3 bg-white rounded-lg shadow hover:bg-green-100"
            >
              {cat.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
