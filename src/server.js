// Starts the app on this computer.
import app from "./app.js";

const port = process.env.PORT || 3000;

app.listen(port, (err) => {
  if (err) {
    console.error(`NaapLo could not start: ${err.message}`);
    process.exit(1);
  }
  console.log(`NaapLo is running at http://localhost:${port}`);
});
