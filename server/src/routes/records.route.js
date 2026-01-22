import express from "express";
import {
  findAllRecords,
  findRecordById,
} from "../controllers/records.controller.js";
import authMiddleware from "../middleware/middleware.js";

const router = express.Router();

router.get("/", authMiddleware, findAllRecords);
router.get("/:id", authMiddleware, findRecordById);
export default router;
