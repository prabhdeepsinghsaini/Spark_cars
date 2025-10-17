import express from "express";
import { requireSignIn, isAdmin } from "../midlewares/authMiddleware.js";
import { createCategoryController, deletecategoryController, getcategoryController, singlecategoryController, updatecategoryController } from "../controllers/categoryController.js";

const router = express.Router();


//routes

//create category
router.post("/create-category", requireSignIn, isAdmin, createCategoryController);

//update category


router.put("/update-category/:id", requireSignIn, isAdmin, updatecategoryController);

//get all category
router.get("/get-category", getcategoryController);

//single category
router.get("/single-category/:slug",singlecategoryController);

//delete category
router.delete("/delete-category/:id", requireSignIn, isAdmin, deletecategoryController);






export default router