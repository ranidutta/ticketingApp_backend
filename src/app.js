const express = require("express");
const cors = require("cors");
const availableSeats = require("../src/routes/fetchaval.js");
const createHolds = require("../src/routes/seathold.js")

const app = express();

app.use(cors({
    methods: ['GET', 'POST', 'PATCH', 'DELETE', 'PUT'],
    origin: ['http://localhost:5173'],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(express.json());

app.use('/events', availableSeats);

app.use('/holds', createHolds);


app.use('/test', (req, res) => {
    res.send("testing api");
})

module.exports = app;