const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/staycasa";
async function main(){
    await mongoose.connect(MONGO_URL);
}

main().then(()=>{
    console.log("Connected to DB");
}).catch((err)=>{
    console.log(err);
})

const initDB = async() => {
    //await Listing.deleteMany({});
    initData.data = initData.data.map((obj)=>({...obj, owner: "6a09abedc9c222852120dd1f"}))
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}

initDB();