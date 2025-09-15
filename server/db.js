const mongoose = require('mongoose')

module.exports = async () => {
    const uri = process.env.DB;
    try{
        await mongoose.connect(uri)
        console.log("Connected to Mongoose")
    }catch(err){
        console.log("Connection error: ",err.message);
        process.exist(1);

    }
}