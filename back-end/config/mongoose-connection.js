const dotenv = require('dotenv');
const mongoose = require('mongoose');
const dbgr = require("debug")("development:mongoose");
require("dotenv").config();
console.log("ENV VALUE:", process.env.MONGO_URI);

mongoose
.connect(`${process.env.MONGO_URI}/mini-project`)
.then(function(){
    dbgr("connection");
})
.catch(function(err){
    console.log(err);
})

module.exports = mongoose.connection;