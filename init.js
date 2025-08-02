const mongoose= require("mongoose");
const Chat = require("./model/chat.js");


main()
.then(() => {
    console.log("connection successful")
})
.catch((err) => {   
    console.log(err)
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}


const manyChats = [
    {
    from:"moiz",
    to:"Hasan",
    msg:"Ya Husain",
    created_at: new Date(),
},
{
    from:"mufaddal",
    to:"husen",
    msg:"Ya ali",
    created_at: new Date(),
},
{
    from:"mohmd",
    to:"khadi",
    msg:"Ya allah",
    created_at: new Date(),
},
{
    from:"farida",
    to:"shabbir",
    msg:"Ya ali",
    created_at: new Date(),
}

];

Chat.insertMany(manyChats);