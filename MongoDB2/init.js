const mongoose = require('mongoose');
const Chat = require('./models/chat');

main()
.then(() => {
    console.log("connected to database");
})
.catch(err => {
    console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsapp');
}

let allChats = [
    {
        from: "John",
        to: "Doe",
        Msg: "Hello, how are you?",
        createdAt: new Date(),
    },
    {
        from: "Doe",
        to: "John",
        Msg: "I am fine, thank you!",
        createdAt: new Date(),
    },
    {
        from: "John",
        to: "Doe",
        Msg: "What are you doing?",
        createdAt: new Date(),
    },
    {
        from: "Doe",
        to: "John",
        Msg: "I am working on a project.",
        createdAt: new Date(),
    },
    {
        from: "John",
        to: "Doe",
        Msg: "That's great! Good luck with your project.",
        createdAt: new Date(),
    },
    {
        from: "Doe",
        to: "John",
        Msg: "Thank you! I appreciate it.",
        createdAt: new Date(),
    },
];

Chat.insertMany(allChats);