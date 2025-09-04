// const mongoose=require("mongoose");


// const Chat=require("./models/chat");


// main()
//     .then(()=>{
//         console.log("connection successful")
//     })
//     .catch((err)=>{
//         console.log(err);
//     })

//     async function main() {
//         await mongoose.connect('mongodb://127.0.0.1:27017/Whatsapp');
//     }


//     const chatData = [
//         {
//           from: "neha",
//           to: "priya",
//           msg: "Hey! Did you finish the assignment?",
//           created_at: new Date()
//         },
//         {
//           from: "arjun",
//           to: "ravi",
//           msg: "Join the call at 4 PM.",
//           created_at: new Date()
//         },
//         {
//           from: "ananya",
//           to: "diya",
//           msg: "Let's meet at the library after lunch.",
//           created_at: new Date()
//         },
//         {
//           from: "rahul",
//           to: "akash",
//           msg: "Game night today?",
//           created_at: new Date()
//         },
//         {
//           from: "sneha",
//           to: "isha",
//           msg: "Forward the notes please.",
//           created_at: new Date()
//         }
//       ];

//       Chat.insertMany(chatData)
//       .then(res => {
//         console.log("Inserted chats:", res);
//       })
//       .catch(err => {
//         console.log("Error inserting chats:", err);
//       });
