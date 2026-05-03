const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const path = require('path');
const Datastore = require('nedb-promises');

const app = express();
const PORT = 3000;
const JWT_SECRET = 'ev_charge_india_secret_2024';

// ==================== DATABASE SETUP ====================
const db = {
  users: Datastore.create({ filename: path.join(__dirname, 'data/users.db'), autoload: true }),
  stations: Datastore.create({ filename: path.join(__dirname, 'data/stations.db'), autoload: true }),
  bookings: Datastore.create({ filename: path.join(__dirname, 'data/bookings.db'), autoload: true }),
};

// ==================== SEED DATA ====================
const stationsSeed = [
  { _id: 's1', name: 'BKC EV Hub', city: 'Mumbai', address: 'Bandra Kurla Complex, Mumbai - 400051', area: 'Bandra East', distance: 1.2, rating: 4.8, totalRatings: 156, amenities: ['cafe', 'wifi', 'restrooms', 'security'], operatingHours: '24/7', pricePerKwh: 18.50, slots: [
    { id: 101, number: 1, occupied: false, type: 'Fast DC', power: '150kW', soc: 85, timeRemaining: null },
    { id: 102, number: 2, occupied: true, type: 'Fast DC', power: '150kW', soc: 45, timeRemaining: 25 },
    { id: 103, number: 3, occupied: false, type: 'Level 2', power: '22kW', soc: 90, timeRemaining: null },
    { id: 104, number: 4, occupied: true, type: 'Level 2', power: '22kW', soc: 20, timeRemaining: 45 }
  ]},
  { _id: 's2', name: 'Phoenix Mall Charging', city: 'Mumbai', address: 'Phoenix Marketcity, Kurla, Mumbai - 400070', area: 'Kurla', distance: 2.5, rating: 4.6, totalRatings: 98, amenities: ['shopping', 'food', 'restrooms', 'wifi'], operatingHours: '10:00 AM - 10:00 PM', pricePerKwh: 20.00, slots: [
    { id: 201, number: 1, occupied: false, type: 'Fast DC', power: '150kW', soc: 95, timeRemaining: null },
    { id: 202, number: 2, occupied: true, type: 'Fast DC', power: '150kW', soc: 30, timeRemaining: 60 },
    { id: 203, number: 3, occupied: false, type: 'Level 2', power: '22kW', soc: 60, timeRemaining: null },
    { id: 204, number: 4, occupied: false, type: 'Level 2', power: '22kW', soc: 75, timeRemaining: null }
  ]},
  { _id: 's3', name: 'DLF Cyber City', city: 'Delhi NCR', address: 'DLF Phase 3, Gurugram - 122002', area: 'Gurugram', distance: 0.8, rating: 4.9, totalRatings: 203, amenities: ['cafe', 'wifi', 'lounge', 'security'], operatingHours: '24/7', pricePerKwh: 19.00, slots: [
    { id: 301, number: 1, occupied: true, type: 'Fast DC', power: '150kW', soc: 40, timeRemaining: 35 },
    { id: 302, number: 2, occupied: false, type: 'Fast DC', power: '150kW', soc: 100, timeRemaining: null },
    { id: 303, number: 3, occupied: false, type: 'Level 2', power: '22kW', soc: 80, timeRemaining: null },
    { id: 304, number: 4, occupied: true, type: 'Level 2', power: '22kW', soc: 15, timeRemaining: 90 }
  ]},
  { _id: 's4', name: 'Electronic City', city: 'Bengaluru', address: 'Electronic City Phase 1, Bengaluru - 560100', area: 'Electronic City', distance: 1.5, rating: 4.7, totalRatings: 167, amenities: ['cafe', 'wifi', 'restrooms'], operatingHours: '6:00 AM - 11:00 PM', pricePerKwh: 17.50, slots: [
    { id: 401, number: 1, occupied: false, type: 'Fast DC', power: '150kW', soc: 70, timeRemaining: null },
    { id: 402, number: 2, occupied: false, type: 'Fast DC', power: '150kW', soc: 85, timeRemaining: null },
    { id: 403, number: 3, occupied: true, type: 'Level 2', power: '22kW', soc: 25, timeRemaining: 50 }
  ]},
  { _id: 's5', name: 'Hinjewadi IT Park', city: 'Pune', address: 'Phase 3, Hinjewadi, Pune - 411057', area: 'Hinjewadi', distance: 2.0, rating: 4.5, totalRatings: 134, amenities: ['cafe', 'wifi', 'security'], operatingHours: '24/7', pricePerKwh: 16.00, slots: [
    { id: 501, number: 1, occupied: true, type: 'Fast DC', power: '150kW', soc: 55, timeRemaining: 40 },
    { id: 502, number: 2, occupied: false, type: 'Fast DC', power: '150kW', soc: 90, timeRemaining: null },
    { id: 503, number: 3, occupied: false, type: 'Level 2', power: '22kW', soc: 65, timeRemaining: null }
  ]},
  { _id: 's6', name: 'OMR IT Corridor', city: 'Chennai', address: 'Old Mahabalipuram Road, Chennai - 603103', area: 'OMR', distance: 1.8, rating: 4.6, totalRatings: 112, amenities: ['cafe', 'restrooms', 'wifi'], operatingHours: '6:00 AM - 10:00 PM', pricePerKwh: 16.50, slots: [
    { id: 601, number: 1, occupied: false, type: 'Fast DC', power: '150kW', soc: 95, timeRemaining: null },
    { id: 602, number: 2, occupied: true, type: 'Fast DC', power: '150kW', soc: 35, timeRemaining: 70 }
  ]}
];

async function seedDatabase() {
  const count = await db.stations.count({});
  if (count === 0) {
    await db.stations.insert(stationsSeed);
    console.log('✅ Stations seeded');
  }

  const userCount = await db.users.count({});
  if (userCount === 0) {
    const hashed = await bcrypt.hash('password123', 10);
    await db.users.insert({
      name: 'Rahul Sharma', mobile: '9876543210', password: hashed,
      city: 'Mumbai', totalSaved: 4250, createdAt: new Date()
    });
    console.log('✅ Demo user seeded (mobile: 9876543210, password: password123)');
  }
}

// ==================== MIDDLEWARE ====================
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../frontend/public')));

function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token provided' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// ==================== AUTH ROUTES ====================
app.post('/api/auth/login', async (req, res) => {
  const { mobile, password } = req.body;
  const user = await db.users.findOne({ mobile });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ id: user._id, mobile: user.mobile, name: user.name, city: user.city }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { name: user.name, mobile: user.mobile, city: user.city } });
});

app.post('/api/auth/register', async (req, res) => {
  const { name, mobile, password, city } = req.body;
  const existing = await db.users.findOne({ mobile });
  if (existing) return res.status(400).json({ error: 'Mobile already registered' });
  const hashed = await bcrypt.hash(password, 10);
  const user = await db.users.insert({ name, mobile, password: hashed, city, totalSaved: 0, createdAt: new Date() });
  const token = jwt.sign({ id: user._id, mobile: user.mobile, name: user.name, city: user.city }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { name: user.name, mobile: user.mobile, city: user.city } });
});

// ==================== STATIONS ROUTES ====================
app.get('/api/stations', async (req, res) => {
  const { city, type } = req.query;
  let query = {};
  if (city && city !== 'all') query.city = city;
  let stations = await db.stations.find(query).sort({ distance: 1 });
  if (type && type !== 'all') {
    stations = stations.filter(s => s.slots.some(sl => sl.type === type));
  }
  res.json(stations);
});

app.get('/api/stations/:id', async (req, res) => {
  const station = await db.stations.findOne({ _id: req.params.id });
  if (!station) return res.status(404).json({ error: 'Station not found' });
  res.json(station);
});

// ==================== BOOKINGS ROUTES ====================
app.get('/api/bookings', authMiddleware, async (req, res) => {
  const bookings = await db.bookings.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(bookings);
});

app.post('/api/bookings', authMiddleware, async (req, res) => {
  const { stationId, slotId, startTime, duration } = req.body;
  const station = await db.stations.findOne({ _id: stationId });
  if (!station) return res.status(404).json({ error: 'Station not found' });
  const slot = station.slots.find(s => s.id === slotId);
  if (!slot) return res.status(404).json({ error: 'Slot not found' });
  if (slot.occupied) return res.status(400).json({ error: 'Slot already occupied' });

  // Mark slot as occupied
  slot.occupied = true;
  slot.timeRemaining = duration;
  await db.stations.update({ _id: stationId }, { $set: { slots: station.slots } });

  const start = new Date(startTime);
  const end = new Date(start.getTime() + duration * 60000);
  const amount = 50 + duration * 1 + 20;

  const booking = await db.bookings.insert({
    userId: req.user.id, userName: req.user.name,
    stationId, stationName: station.name, slotNumber: slot.number,
    slotId, type: slot.type, power: slot.power,
    date: start.toLocaleDateString('en-IN'),
    startTime: start.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    endTime: end.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    duration, amount, status: 'upcoming', createdAt: new Date()
  });
  res.json(booking);
});

app.put('/api/bookings/:id/cancel', authMiddleware, async (req, res) => {
  const booking = await db.bookings.findOne({ _id: req.params.id, userId: req.user.id });
  if (!booking) return res.status(404).json({ error: 'Booking not found' });

  // Free the slot
  const station = await db.stations.findOne({ _id: booking.stationId });
  if (station) {
    const slot = station.slots.find(s => s.id === booking.slotId);
    if (slot) { slot.occupied = false; slot.timeRemaining = null; }
    await db.stations.update({ _id: booking.stationId }, { $set: { slots: station.slots } });
  }

  await db.bookings.update({ _id: req.params.id }, { $set: { status: 'cancelled' } });
  res.json({ success: true });
});

// ==================== ANALYTICS ROUTES ====================
app.get('/api/analytics', authMiddleware, async (req, res) => {
  const bookings = await db.bookings.find({ userId: req.user.id });
  const totalSessions = bookings.length;
  const totalSpent = bookings.reduce((a, b) => a + (b.amount || 0), 0);
  const moneySaved = Math.floor(totalSessions * 15);
  const co2Saved = (totalSessions * 0.75).toFixed(1);
  res.json({ totalSessions, totalSpent, moneySaved, co2Saved });
});

// ==================== SERVE FRONTEND ====================
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/public/index.html'));
});

// ==================== REALTIME SIMULATION ====================
setInterval(async () => {
  const stations = await db.stations.find({});
  for (const station of stations) {
    let changed = false;
    station.slots.forEach(slot => {
      if (slot.occupied && slot.timeRemaining > 0) {
        slot.timeRemaining -= 1;
        slot.soc = Math.min(100, slot.soc + 2);
        if (slot.timeRemaining <= 0) { slot.occupied = false; slot.timeRemaining = null; }
        changed = true;
      }
    });
    if (changed) await db.stations.update({ _id: station._id }, { $set: { slots: station.slots } });
  }
}, 60000); // Every 60 seconds

// ==================== START ====================
async function start() {
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`\n🚀 EV Charge India Server running at: http://localhost:${PORT}`);
    console.log(`📱 Open your browser to: http://localhost:${PORT}`);
    console.log(`🔑 Demo login: 9876543210 / password123\n`);
  });
}

start();
