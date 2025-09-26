'use client';

import {useEffect, useState} from 'react';
import {useParams} from 'next/navigation';
import Navbar from '../../components/Navbar';
import ListingCard from '../../components/ListingCard';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:3001';

export default function CategoryPage () {
  const {category} = useParams ();
  const [listings, setListings] = useState ([]);

  useEffect (
    () => {
      async function fetchListings () {
        try {
          const res = await fetch (
            `${API_BASE}/api/listings/by-category/${category}`
          );
          const data = await res.json ();
          setListings (data);
        } catch (err) {
          console.error ('Failed to load listings:', err);
        }
      }
      fetchListings ();
    },
    [category]
  );

  return (
    <div className="min-h-screen bg-[#f1f8f2] flex flex-col">
      <Navbar />
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold mb-8">
          {category} Listings
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 pb-12">
          {listings.length === 0 &&
            <p className="text-gray-600">
              No listings found in this category.
            </p>}

          {listings.map (item => <ListingCard key={item._id} item={item} />)}
        </div>
      </div>
    </div>
  );
}
