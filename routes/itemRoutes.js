const express = require("express");
const router = express.Router();

const itemController = require("../controllers/itemController");

router.get("/", itemController.getAllItems);
router.get("/new", itemController.createItemForm);
router.post("/new", itemController.createItem);

router.get("/:id/edit", itemController.updateItemForm);
router.put("/:id", itemController.updateItem);

router.delete("/:id", itemController.deleteItem);

module.exports = router;