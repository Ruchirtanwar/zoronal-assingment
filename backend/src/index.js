import app from './app.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`=========================================`);
  console.log(`  Review & RATE Backend Server Running   `);
  console.log(`  Local URL: http://localhost:${PORT}     `);
  console.log(`=========================================`);
});
