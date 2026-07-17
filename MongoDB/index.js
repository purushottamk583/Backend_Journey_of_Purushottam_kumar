const mongoose = require('mongoose');

main()
.then(() => {
    console.log("connected to database");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/tests');
}

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    age: Number
});

const User = mongoose.model('User', userSchema);

const user1 = new User({
    name: "John Doe",
    email: "John@gmal.com",
    age: 30,
});

user1.save()
        .then( (res) => {
            console.log(res);
        })
        .catch( (err) => {
            console.log(err);
        });