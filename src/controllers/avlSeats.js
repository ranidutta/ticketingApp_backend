const {StatusCodes} = require("http-status-codes");
const db = require("../../db.js");
const avlSeatsSer = require("../services/avlSeatsService.js");
const avlSeats = async (req, res, next) => {
    try{

        const id = req.params.id;
        
        const data = await avlSeatsSer(id);
        res.status(StatusCodes.OK).json({
            status: "success",
            message: "Fetched successfully",
            data
        });

    } catch(err){
        next(err);
    }

}

module.exports = avlSeats