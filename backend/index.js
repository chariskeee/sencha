const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.DB_NAME || 'sencha';

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', async (req, res) => {
  const dbHealthy = Boolean(app.locals?.mongo?.client) && (await app.locals.mongo.client.db(DB_NAME).command({ ping: 1 }).then(() => true).catch(() => false));
  res.json({ ok: true, service: 'backend', db: dbHealthy ? 'connected' : 'disconnected', time: new Date().toISOString() });
});

async function start() {
  if (!MONGODB_URI) {
    console.error('Missing MONGODB_URI in environment');
    process.exit(1);
  }

  const client = new MongoClient(MONGODB_URI, {
    serverApi: {
      version: ServerApiVersion.v1,
      strict: true,
      deprecationErrors: true
    }
  });

  try {
    await client.connect();
    await client.db(DB_NAME).command({ ping: 1 });
    console.log('Connected to MongoDB and ping successful');

    app.locals.mongo = { client, db: client.db(DB_NAME) };

    const server = app.listen(PORT, () => {
      console.log(`Backend listening on http://localhost:${PORT}`);
    });

    const shutdown = async (signal) => {
      console.log(`\nReceived ${signal}. Closing MongoDB connection and server...`);
      try {
        await client.close();
      } catch {}
      server.close(() => process.exit(0));
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  }
}

start();