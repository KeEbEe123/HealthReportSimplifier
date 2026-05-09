// mongodbPing.js — minimal MongoDB Atlas connectivity check.
//
// Install:  npm install mongodb dotenv
// Run:      node mongodbPing.js
//
// Reads MONGODB_URI from the environment (via dotenv -> .env file as fallback).
// The connection string is never hardcoded so credentials don't leak into git.

require('dotenv').config(); // loads .env into process.env if present
const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;

async function main() {
  if (!uri) {
    // Fail fast with an actionable message — beginners often forget this step.
    console.error('❌ MONGODB_URI is not set. Add it to your environment or a .env file.');
    process.exit(1);
  }

  console.log('→ Creating MongoClient...');
  // serverSelectionTimeoutMS keeps the script from hanging if Atlas is unreachable
  // (default is 30s, which feels broken to a beginner running a quick check).
  const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });

  try {
    console.log('→ Connecting to MongoDB Atlas...');
    await client.connect();

    console.log('→ Sending ping...');
    // `ping` is the canonical lightweight health check — it doesn't read or write
    // any user data, so it's safe and cheap to run against any cluster.
    await client.db('admin').command({ ping: 1 });

    console.log('✅ Success: connected to MongoDB Atlas and ping succeeded.');
  } catch (err) {
    // Surface the message but not the full stack — usually it's a network,
    // IP allowlist, or credentials issue, and the message is enough to diagnose.
    console.error('❌ Connection or ping failed:', err.message);
    process.exitCode = 1;
  } finally {
    // Always close, even on failure, so the Node process exits cleanly.
    await client.close();
    console.log('→ Connection closed.');
  }
}

main();
