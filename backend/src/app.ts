// Load the Express package, which helps us build web servers.
import express from 'express';

// Create the app. All routes and settings are added to it.
const app = express();

// Middleware: code that runs on each request before the routes below it.
// This one reads JSON sent by the caller and puts it in req.body.
app.use(express.json());

/**
 * GET /health
 * Health check: tells other tools that the server is running.
 * Returns status 200 and { "status": "ok" }.
 *
 * req = the request (what the caller sent)
 * res = the response (what we send back)
 */
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Share the app so other files can import it.
// server.ts starts it. Later, tests can use it without opening a port.
export default app;
