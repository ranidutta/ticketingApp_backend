const avlSeats = require("../controllers/avlSeats");

const router = require("express").Router();

router.get('/:id/seats', avlSeats)

module.exports = router;