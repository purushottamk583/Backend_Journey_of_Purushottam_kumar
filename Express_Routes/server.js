const express = require('express');
const app = express();
const users = require('./Routes/users');
const posts = require('./Routes/posts');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(session({secret: "secretcode", resave: false, saveUninitialized: true}));
app.use(flash());

app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    next();
});

app.get("/register", (req, res) => {
    let { name = "anonymous" } = req.query;
    req.session.name = name;
    if(name==="anonymous") {
        req.flash("error", "You have registered as anonymous");
    } else {
        req.flash("success", `You have successfully registered as ${name}`);
    }
    res.redirect("/hello");
});

app.get("/hello", (req, res) => {
    //let { name = "anonymous" } = req.session;
    res.render("page.ejs", { name: req.session.name});
});

// app.get("/reqcount", (req, res) => {
//     if(req.session.count) {
//         req.session.count += 1;
//     } else {
//         req.session.count = 1;
//     }
//     res.send(`You have visited this page ${req.session.count} times`);
// });

 
// app.use(cookieParser("secretcode"));

// app.get("/signedcookies", (req, res) => {
//     res.cookie("madeIn", "India", { signed: true });
//     res.send("Signed cookie has been set");
// });

// app.get("/verify", (req, res) => {
//     console.log(req.signedCookies);
//     res.send("verified");
// });

// app.get("/getcookies", (req, res) => {
//     res.cookie("great", "namaste");
//     res.send(req.cookies);
// });

// app.get("/great", (req, res) => {
//     let {name = "anonymous"} = req.cookies;
//     res.send(`Hii i am cookie, ${name}`);
// });

// app.get("/", (req, res) => {
//     console.dir(req.cookies);
//     res.send("Hii i am root route");
// });


// // Use the routes
// app.use("/users", users);
// app.use("/posts", posts);


// app.get("/admin", (req, res) => {
//     res.send("Hii i am admin route");
// });

app.listen(3000, () => {
    console.log("Server is running on port 3000");
});