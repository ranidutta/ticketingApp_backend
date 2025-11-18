const {StatusCodes} = require("http-status-codes");
const db = require("../../db.js");
const createHolds = async (req, res, next) => {
    try{

        const id = req.params.id;
        
        const data = await db("holds").insert({event_id: 28,user_id: 28, seat_codes: 'A7', expires_at: 120, status:"confirmed" });
        res.status(StatusCodes.OK).json({
            status: "success",
            message: "Inserted successfully",
            data
        });

    } catch(err){
        next(err);
    }

}

module.exports = createHolds