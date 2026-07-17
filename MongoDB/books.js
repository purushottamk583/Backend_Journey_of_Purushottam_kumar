const mongoose = require('mongoose');

main()
.then(() => {
    console.log("connected to database");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/books');
}

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        maxlength: 30,
    },
    Author: {
        type: String,
    },
    price: {
        type: Number,
        min: [1, "Price must be at least 1"],
    },
    discount: {
        type: Number,
        default: 0,
    },
    category: {
        type: String,
        enum: ['Science', 'Fiction', 'Technology', 'History'],
    },
    genre: [String],
});

const Book = mongoose.model('Book', bookSchema);

// Book.findByIdAndUpdate(
//     "6a11057683150124c3ba33bc",
//     {price: -20},
//     {runValidators: true}
// )
//     .then( (res) => {
//         console.log(res);
//     })
//     .catch( (err) => {
//         console.log(err.errors.price.properties.message);
//     });

const book1 = new Book({
    title: "The art of being alone",
    Author: "Renuka gavrani",
    price: 149,
    genre: ["self-help", "experience"],
});

book1
    .save()
        .then( (res) => {
            console.log(res);
        })
        .catch( (err) => {
            console.log(err);
        });