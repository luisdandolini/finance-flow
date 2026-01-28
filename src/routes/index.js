import { Router } from "express";
import UserController from "../app/controllers/UserController.js";

const router = Router();

router.get("/users", UserController.index);
router.post("/users", UserController.create);
router.get("/users/:id", UserController.indexId);
router.put("/users/:id", UserController.updated);

export default router;
