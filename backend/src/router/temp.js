const express = require("express");
const homeController = require("../app/controllers/homeController");
const multer =require("multer");
const {imageFilter} = require("../helper/helper_fuction");
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, "src/public/images")
    },
    filename: function(req, file, cb){
        cb(null, file.fieldname + "-" + Date.now())
    }
})
const upload = multer({storage: storage, fileFilter: imageFilter});

const router = express.Router();

router.get("/", homeController.getHomePage);
router.get("/create-user", homeController.createUser);
router.get("/update-user/:userId", homeController.updateUser);
router.post("/update-user/:userId", upload.single("image"), homeController.updateUserPost)
router.delete("/delete-user/:userId", homeController.deleteUser);
router.post("/store-user", upload.single("image"), homeController.storeUser);
module.exports = router;
