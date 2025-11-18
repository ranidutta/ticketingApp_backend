const db = require("../../db.js");

async function avlSeats(id) {
    try{
        const data = await db("events").select("*").where('id', id);
        return data;
    } catch(err){

    }
}

module.exports = avlSeats;