const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema({
    task:{
        type: String,
        require : true
    },
    done:{
        type : Boolean ,
        default : false,

    },
    createdAt :{
        type : Date,
        default : Date.now
    }

})

const todoModel = new mongoose.model("todo", todoSchema);

module.exports = todoModel ;