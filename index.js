const express= require("express");
const app = express();
const mongoose= require("mongoose");
const port = 8080;
const path = require("path");
const Chat = require("./model/chat.js");
const methodOverride = require("method-override"); 
const ExpressError = require("./ExpressError.js");


app.use(methodOverride("_method")); 
app.set('view engine', 'ejs'); 
app.set("views", path.join(__dirname,"views"));


app.use(express.urlencoded({ extended: true }));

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




//index route 

app.get("/chats", async (req,res)=>{
    let chat1 = await Chat.find();
    // console.log(chat1);
    res.render("index.ejs",{chat1});    
})



app.listen(port, ()=>{
    console.log(`Listening on ${port}.`);
})

app.get("/", (req,res)=>{
    res.send("Wroking");
})

// new route

app.get("/chats/new",(req,res)=>{
    try{
    res.render("new.ejs");
    }catch(err) {
        next(err);
    }
})

app.post("/chats",  async (req,res)=>{
    try{
  let{from,msg,to}= req.body;
  let newChat= new Chat({
    from: from,
    msg : msg,
    to :to,
    created_at: new Date(),
  } );
       await newChat.save()
        .then(()=>{
            console.log("chat saved success");
            res.redirect("/chats");
        })
} catch(err){
    next(err);
}
});
// edit Route
app.get("/chats/:id/edit", async (req,res)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs",{chat});  
})

app.put("/chats/:id", async (req,res)=>{
    let{id} = req.params;
    let { msg:newMsg} = req.body;
    let updateChat = await Chat.findByIdAndUpdate(id,{msg:newMsg}, {runValidators:true, new:true});
    // console.log(updateChat);
    res.redirect("/chats");
})

// destroy route
app.delete("/chats/:id", async (req,res)=>{
    let{id} = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    console.log(deletedChat);
    res.redirect("/chats");
})

//New - show route
app.get("/chats/:id",async(req,res,next)=>{
    let {id} = req.params;
    let chat = await Chat.findById(id);
    if(!chat || chat[0]===null){
        next(new ExpressError(404,"Page not found!"))   
    }
    res.render("edit.ejs",{chat});
});

// error name
app.use((err,req,res,next)=>{
    console.log(err.name);
    next(err);
})
// Error handling middleware
app.use((err,req,res,next)=>{
    let {status=500, message="Internal Server Error"} = err;
    res.status(status).send(message);
})