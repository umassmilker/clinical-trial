import express from "express";
import trialsRouter from './routes/trial.js';

const app = express();
const port = 3000;
app.use('/', (req, res, next) => {
  res.send("Hello World!")
});
app.use('/', trialsRouter);
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
//testing
