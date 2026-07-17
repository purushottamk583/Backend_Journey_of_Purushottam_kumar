const express = require("express");
const app = express();
const port = 8080;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/register", (req, res) => {
    let { username, password } = req.query;
    res.send(`Get request received welcome ${username} `);
});

app.post("/register", (req, res) => {
    let { username, password } = req.body;
    res.send(`Post request received welcome ${username} `);
});

app.listen(port, () => {
    console.log(`app is listening on port ${port}`);
});