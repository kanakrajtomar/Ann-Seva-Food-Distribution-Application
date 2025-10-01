const Broadcast = require('../models/Broadcast');
const User = require('../models/User');
const { geocode } = require('../utils/geocode');
const { sendEmail, sendWhatsApp } = require('../utils/notify');

// radius in meters, e.g. 10000 = 10 km
const RADIUS_METERS = 10000;

exports.createBroadcast = async (req, res) => {
  try {
    const { hospitalAddress, message, name, contact } = req.body;
    const createdBy = req.userId;

    // geocode hospital address
    const coords = await geocode(hospitalAddress);
    if (!coords) return res.status(400).json({ error: 'Could not geocode address' });
    const [lat, lng] = [coords.lat, coords.lng];

    const broadcast = new Broadcast({
      createdBy,
      hospitalAddress,
      hospitalLocation: [lng, lat],
      message,
      name,
      contact
    });
    await broadcast.save();

    // find nearby users using Mongo geospatial query
    const nearbyUsers = await User.find({
      location: {
        $nearSphere: {
          $geometry: { type: 'Point', coordinates: [lng, lat] },
          $maxDistance: RADIUS_METERS
        }
      }
    });

    // notify each user; keep failures non-blocking
    const notifyPromises = nearbyUsers.map(async u => {
      const text = `Ann Seva: ${message}\nHospital: ${hospitalAddress}\nContact: ${contact || name || 'N/A'}`;
      try {
        if (u.email) await sendEmail(u.email, 'Ann Seva - Nearby Need', text);
      } catch(e) { console.error('email fail', e.message); }
      // the below commented code is for the twillo code part 
    //   try {
    //     if (u.phone) await sendWhatsApp(u.phone, text);
    //   } catch(e) { console.error('whatsapp fail', e.message); }
      return u._id;
    });

    await Promise.allSettled(notifyPromises);

    res.json({ message: 'Broadcast created successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};
