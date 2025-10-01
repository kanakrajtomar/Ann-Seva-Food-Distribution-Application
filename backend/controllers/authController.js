const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { geocode } = require('../utils/geocode');

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, locationName } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ error: 'Email already in use' });

    const hash = await bcrypt.hash(password, 10);
    const loc = await geocode(locationName).catch(()=>null);
    const coords = loc ? [loc.lng, loc.lat] : [0,0];

    const user = new User({
      name, email, password: hash, phone, locationName,
      location: { type: 'Point', coordinates: coords }
    });
    await user.save();
    res.json({ message: 'Registered' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const u = await User.findOne({ email });
    if (!u) return res.status(400).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, u.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: u._id, name: u.name, email: u.email, phone: u.phone, locationName: u.locationName }});
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
