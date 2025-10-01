const axios = require('axios');

async function geocode(address) {
  const key = process.env.GEOCODE_API;
  if (key) {
    // Google Maps Geocoding API
    const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(address)}&key=${key}`;
    const res = await axios.get(url);
    if (res.data.results && res.data.results.length) {
      const loc = res.data.results[0].geometry.location;
      return { lat: loc.lat, lng: loc.lng };
    }
  } else {
    // OpenStreetMap Nominatim (no key)
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
    const res = await axios.get(url, { headers: { 'User-Agent': 'AnnSevaApp' }});
    if (res.data && res.data.length) {
      const loc = res.data[0];
      return { lat: parseFloat(loc.lat), lng: parseFloat(loc.lon) };
    }
  }
  return null;
}

module.exports = { geocode };
