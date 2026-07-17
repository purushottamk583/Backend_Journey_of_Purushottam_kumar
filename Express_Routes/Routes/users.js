const express = require("express");
const router = express.Router();


// Index users
router.get("/", (req, res) => {
    res.send("Hii i am users route");
});

// Show user
router.get("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Hii i am user with id ${id}`);
});

// post route
router.post("/", (req, res) => {
    res.send("Hii i am post route");
});

// delete route
router.delete("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Hii i am delete route for user with id ${id}`);
});

module.exports = router;