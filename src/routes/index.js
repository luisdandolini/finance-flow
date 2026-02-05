import { Router } from "express";
import UserController from "../app/controllers/UserController.js";
import ExpenseController from "../app/controllers/ExpenseController.js";
import CategoryController from "../app/controllers/CategoryController.js";

const router = Router();

router.get("/users", UserController.index);
router.post("/users", UserController.create);
router.get("/users/:id", UserController.indexId);
router.put("/users/:id", UserController.updated);

router.get("/expenses", ExpenseController.index);
router.post("/users/:user_id/expenses", ExpenseController.create);
router.delete("/expenses/:id", ExpenseController.delete);

router.get("/categories", CategoryController.index);
router.post("/categories", CategoryController.store);
router.delete("/categories/:id", CategoryController.delete);

export default router;
