import { useState, useEffect } from 'react';
import api from '../services/api';

export const useListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchListings = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.getListings();
      setListings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const searchListings = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.searchListings(query);
      setListings(data.results || []);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const createListing = async (title, description, category) => {
    try {
      const newListing = await api.createListing(title, description, category);
      setListings(prev => [newListing, ...prev]);
      return newListing;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateListing = async (id, title, description, category) => {
    try {
      const updatedListing = await api.updateListing(id, title, description, category);
      setListings(prev => prev.map(listing => 
        listing._id === id ? updatedListing : listing
      ));
      return updatedListing;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteListing = async (id) => {
    try {
      await api.deleteListing(id);
      setListings(prev => prev.filter(listing => listing._id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  return {
    listings,
    loading,
    error,
    fetchListings,
    searchListings,
    createListing,
    updateListing,
    deleteListing,
  };
};
