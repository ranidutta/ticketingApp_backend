const reserveholds = require("../controllers/createholds");

const router = require("express").Router();

router.post('/', reserveholds)

module.exports = router;