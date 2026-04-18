const express = require("express")
const router = express.Router()
const investigationController = require("../controllers/investigationController")

router.post("/", investigationController.addInvestigation)

module.exports = router