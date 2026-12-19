import express from "express";
import { getTrials, getTrialById } from "../service/trialservice.js";

const router = express.Router();

router.get("/trial", async (req, res) => {
  try {
    const data = await getTrials(10, req.query.pageToken);
    res.render("trials", {
      trials: data.studies,
      nextPageToken: data.nextPageToken,
    });
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).send(error.message);
  }
});

router.get("/trial/:id", async (req, res) => {
  try {
    const trial = await getTrialById(req.params.id);
    res.render("trial", { trial });
  } catch (error) {
    console.error(error);
    res.status(error.status || 500).send(error.message);
  }
});

export default router;
