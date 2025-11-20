const mongoose = require('mongoose');
const mongooseURI = "mongodb://localhost:27017/inotebook?"

const connectTomongo = async () => {
    try {
        await mongoose.connect(mongooseURI);
        console.log("Connected to Mongo Successfully");
    }catch (error) {
        console.log("Could not connect to MongoDB", error);
    } 

}

module.exports = connectTomongo;