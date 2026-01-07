const express = require("express");
const router = express.Router();
const multer = require("multer");
const path = require("path");
const apiController = require("../app/controllers/APIController");
const { imageFilter } = require("../helper/helper_fuction");
//Lấy danh sách user

router.get("/get-user", apiController.getUser)
//lưu user
const storage = multer.diskStorage({
    destination: (req, file, cb) =>{
        cb(null, path.join(__dirname, "../public/images"));
    },
    filename: (req, file,cb) => {
        cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
    }
})
const upload = multer({storage: storage, fileFilter: imageFilter});
router.post("/store-user", upload.single("image"), apiController.storeUser)
//xóa user
router.delete("/delete-user/:id", apiController.deleteUser);
router.post("/update-user/:id",upload.single("image"), apiController.updateUser)
module.exports = router