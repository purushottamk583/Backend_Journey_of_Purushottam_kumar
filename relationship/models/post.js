const mongoose = require("mongoose");
const { Schema } = require("mongoose");

main()
    .then(() => {
        console.log("connection succesful....")
    })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/relationshipDemo');
} 

const userSchema = new Schema({
    name: String,
    email: String,
});

const postSchema = new Schema({
    content: String,
    likes: Number,
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
});

const User = mongoose.model("User", userSchema);
const Post = mongoose.model("Post", postSchema);

const addData = async () => {
    let user = await User.findOne({ name: "Purushottam Kumar" });

    if (!user) {
        console.log("User not found!");
        return;
    }

    let post2 = new Post({
        content: "This is my second post",
        likes: 60,
    });

    post2.user = user._id;

    await post2.save();
};

addData();