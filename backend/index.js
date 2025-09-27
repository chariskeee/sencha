const express = require ('express');
const cors = require ('cors');
const {ensureDefaultCategories} = require ('./models/category');

const app = express ();
const PORT = process.env.PORT || 3001;

app.use (cors ({origin: 'http://localhost:5173'}));
app.use (express.json ());
app.use (express.urlencoded ({extended: true}));

app.get ('/api/health', (req, res) => {
  res.json ({ok: true, service: 'backend', time: new Date ().toISOString ()});
});

app.use ('/api/auth', require ('./routes/auth.server.routes'));
app.use ('/api/categories', require ('./routes/category.routes'));
app.use ('/api/listings', require ('./routes/listing.routes'));
app.use ('/api/users', require ('./routes/user.routes'));

async function start () {
  try {
    await ensureDefaultCategories ();
  } catch (e) {
    console.warn ('Category seeding skipped:', e.message);
  }
  app.listen (PORT, () => {
    console.log (`Backend listening on http://localhost:${PORT}`);
  });
}

start ();
