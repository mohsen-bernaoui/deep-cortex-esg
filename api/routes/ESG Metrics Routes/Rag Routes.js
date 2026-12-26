// routes/ragRoutes.js
const express = require("express");
const router = express.Router();
const ragController = require("../../controllers/ESG Metrics Controller/ragController");

// POST /api/rag/run - Manually trigger RAG job
router.post("/run", ragController.runRagJob);

// GET /api/rag/status - Get RAG job status
router.get("/status", ragController.getRagJobStatus);

module.exports = router;
