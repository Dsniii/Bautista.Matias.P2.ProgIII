import { Router } from "express";
import {
    createSale,
    downloadExcel
} from "../controllers/sales.controllers.js";

const router = Router();

router.post("/", createSale);

router.get("/excel", downloadExcel);

export default router;