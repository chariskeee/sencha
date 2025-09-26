const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'backend', time: new Date().toISOString() });
});

app.use('/api/auth', require('./routes/auth.server.routes'));

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});