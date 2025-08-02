const mongoose= require("mongoose");


// Creating Schema for our chat
const chatSchema = mongoose.Schema({
    from:{
        type: String,
        required:true,
    },
    to:{
        type: String,
        required:true,
    },
    msg:{
        type: String,
        maxLength:5000,
    },
    created_at:{
        type: Date,
        required:true,
    },
})

// now creating a model(collection) which will be having the above Schema
const Chat= mongoose.model("Chat",chatSchema);

// now exporting the above model created

module.exports = Chat;