const express=require("express");
const app=express();

const path=require("path");
app.set("views", path.join(__dirname,"views"));
app.set("view engine","ejs");

app.use(express.urlencoded({extended: true}));

app.use(express.static(path.join(__dirname,"public")));

const mongoose=require("mongoose");

const Chat= require("./models/chat");

const methodOverride = require("method-override");
app.use(methodOverride("_method"));

require("dotenv").config();   // NEW

async function main() {
    await mongoose.connect(process.env.MONGO_URL);   // NEW
}
main()
    .then(()=>{
        console.log("connection successful")
    })
    .catch((err)=>{
        console.log(err);
    })

const port = process.env.PORT || 3000;   // NEW
app.listen(port,()=>{
    console.log(`server is listening on port ${port}`);
})

app.get("/",(req,res)=>{
    res.send("root is working togo to chat type /chats in the url");
});

app.get("/chats",async (req,res)=>{
   let chats = await Chat.find();
    res.render("index.ejs",{chats});
});

app.get("/chats/new",(req,res)=>{
     res.render("new.ejs");
 });

 app.post("/chats",async (req,res)=>{
    let{from,to,msg}= req.body;
    let newchat= new Chat({
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()
    });

    try {                // NEW
        await newchat.save();
        console.log("chat was saved");
    } catch(err) {       // NEW
        console.log(err);
    }

    res.redirect("/chats");
});

app.get("/chats/:id/edit",async(req,res)=>{
    let {id} = req.params;
    let chat=await Chat.findById(id);
    res.render("edit.ejs",{chat});
});

app.put("/chats/:id",async(req,res)=>{
    let {id} = req.params;
    let {msg:newmsg} = req.body;
    let updatedchat=await Chat.findByIdAndUpdate(id,{msg:newmsg},
    {runValidators:true, new: true}
    );
    res.redirect("/chats");
});


app.delete("/chats/:id",async(req,res)=>{
    let {id} = req.params;
    let chatdeleted= await Chat.findByIdAndDelete(id)
    res.redirect("/chats");
});
