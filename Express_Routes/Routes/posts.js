const express = require("express");
const router = express.Router();


// Index posts
router.get("/", (req, res) => {
    res.send("Hii i am posts route");
});

// Show post
router.get("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Hii i am post with id ${id}`);
});

// post route
router.post("/", (req, res) => {
    res.send("Hii i am post route");
});

// delete route
router.delete("/:id", (req, res) => {
    const { id } = req.params;
    res.send(`Hii i am delete route for post with id ${id}`);
});

module.exports = router;