import app from './app';

// Use PORT from the environment, or 3000 if it isn't set.
const PORT = Number(process.env.PORT) || 3000;

// Start the server and wait for requests.
app.listen(PORT, (error) => {

  if (error) 
  {
    console.error(`Server failed to start: ${error.message}`);
    process.exit(1); // Exit the process with an error code 
  }
  console.log(`Server is running at http://localhost:${PORT}`);
});
