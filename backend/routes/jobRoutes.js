// routes/jobRoutes.js
const express = require("express");
const router = express.Router();
const { getJobs, createJob, updateJobStatus, deleteJob } = require("../controllers/jobController");

// 1. IMPORT YOUR AUTH MIDDLEWARE FUNCTION HERE
const checkAuth = require("../middleware/authMiddleware"); 

// 2. APPLY checkAuth TO EVERY JOB ROUTE PROTECTION LAYER
router.get("/", checkAuth, getJobs);
router.post("/", checkAuth, createJob);
router.patch("/:id", checkAuth, updateJobStatus);
router.delete("/:id", checkAuth, deleteJob);

module.exports = router;