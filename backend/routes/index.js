const express = require("express");

const router = express.Router({ mergeParams: true });

router.use("/product", require("./product"));
router.use("/", require("./auth"));

module.exports = router;
