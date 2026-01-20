import { Router } from "express";
import { healthCheck } from "../controllers/health.controller";

const healthRoute = Router();

healthRoute.get("/", healthCheck);

export default healthRoute;    