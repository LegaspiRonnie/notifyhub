import app from './app';

// Use PORT from the environment, or 3000 if it isn't set.
const PORT = Number(process.env.PORT) || 3000;

// Start the server and wait for requests.
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
