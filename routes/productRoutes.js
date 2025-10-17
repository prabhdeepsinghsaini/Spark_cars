import express from "express";
import {  brainTreePaymentControllers,  braintreeTokenController, createProductController, deleteproductController, getproductController, getsingleproductController, productCategoryController, productCountController, productFilterController, productlistController, productphotoController, realtedProductController, searchProductController,  updateProductController } from "../controllers/productController.js";
import { isAdmin, requireSignIn } from "../midlewares/authMiddleware.js";
import formidable from "express-formidable";

const router = express.Router();


//routes
router.post ("/create-product", requireSignIn, isAdmin, formidable(), createProductController);
router.get ("/get-product", getproductController);
router.post ("/update-product/:pid", requireSignIn, isAdmin, formidable(), updateProductController);
router.get ("/get-product/:slug", getsingleproductController);

//get photo
router.get ("/get-product-photo/:pid",productphotoController);

router.delete("/delete-product/:pid",deleteproductController);


router.post ("/get-product-filters", productFilterController);

//product count
router.get("/product-count", productCountController )

//product per page
router.get("/product-list/:page", productlistController )

router.get("/related-product/:pid/:cid", realtedProductController);

router.get("/product-category/:slug", productCategoryController);

//serch
router.get("/search/:keyword", searchProductController )

router.get("/braintree/token", braintreeTokenController)

router.post("/braintree/payment", requireSignIn,  brainTreePaymentControllers )
export default router