import express from "express";
import trialRouter from "./routes/trial.js";

const app = express();

app.set("view engine", "ejs");
app.set("views", "./views");

app.use("/", trialRouter);
app.use("/", (req, res) => {
  res.send("hello world");
});
app.use("/", (req, res) => {
  res.status(404).send("Not Found");
});
app.listen(3000, () => {
  console.log("Listening on http://localhost:3000");
});
