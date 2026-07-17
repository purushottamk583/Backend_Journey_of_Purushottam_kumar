const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const Chat = require('./models/chat');
const methodOverride = require('method-override');
const ExpressError = require("./ExpressError")

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

main()
.then(() => {
    console.log("connected to database");
})
.catch( (err) => {
    console.log(err);
});

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakeWhatsapp');
}

function asyncWrap(fn){
    return function(req, res, next){
        fn(req, res, next).catch((err) => next(err));
    };
}

// Index route
app.get('/chats', asyncWrap(async (req, res, next) => {
        let chats = await Chat.find({});
        res.render('index.ejs', {chats});
}));

// Create route
app.post('/chats', asyncWrap(async (req, res, next) => {
        let { from, to, Msg } = req.body;
        let newChat = new Chat({
            from: from,
            to: to,
            Msg: Msg,
            createdAt: new Date(),
        });
        await newChat.save();
        res.redirect('/chats');
}));

// New route 
app.get('/chats/new', (req, res) => {
    //throw new ExpressError(404, "page not found");
    res.render('new.ejs');
});

// New - Show Route
app.get('/chats/:id', asyncWrap(async (req, res, next) => { 
        let { id } = req.params;
        let chat = await Chat.findById(id);
        if(!chat){
            return next(new ExpressError(404, "chat not found"));
        }
        res.render("edit.ejs", { chat });
}));

// Edit route
app.get('/chats/:id/edit', asyncWrap(async (req, res, next) => {
        let { id } = req.params;
        let chat = await Chat.findById(id);
        res.render('edit.ejs', {chat});
}));

// Update route
app.put('/chats/:id', asyncWrap(async (req, res) => {
        let { id } = req.params;
        let { Msg : newMsg } = req.body;
        await Chat.findByIdAndUpdate(id, { Msg : newMsg }, { runValidators: true, new: true });
        res.redirect('/chats');    
}));

// Destroy route
app.delete('/chats/:id', asyncWrap(async (req, res) => {
        let { id } = req.params;
        let chatToDelete = await Chat.findByIdAndDelete(id);
        res.redirect('/chats');
}));



app.get('/', (req, res) => {
    console.log("root is working");
});


const handleValidationErr = (err) => {
    console.log("This was a validation error. please follow rules.");
    console.dir(err.message);
    return err;
};


app.use((err, req, res, next) => {
    console.log(err.name);
    if(err.name === "ValidationError"){
        err = handleValidationErr(err);
    }
    next(err);
});


// Error Handling Middleware
app.use((err, req, res, next) => {
    let { status = 500, message = "some error occured..."} = err;
    //console.log(err);
    res.status(status).send(message);
});


app.listen(8080, () => {
    console.log("server is listening on port 8080");
});