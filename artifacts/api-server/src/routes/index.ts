import { Router, type IRouter } from "express";
import healthRouter from "./health";
import auth from "./auth";
import org from "./org";
import placements from "./placements";
import documents from "./documents";
import comms from "./comms";
import market from "./market";

const router: IRouter = Router();
router.use(healthRouter, auth, org, placements, documents, comms, market);
export default router;
