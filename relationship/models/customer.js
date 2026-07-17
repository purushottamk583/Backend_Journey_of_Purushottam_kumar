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

const orderSchema = new Schema({
    orderName: String,
    price: Number,
});

const CustomerSchema = new Schema({
    name: String,
    orders: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Order"
        },
    ],
});

// CustomerSchema.pre("findOneAndDelete", async () => {
//     console.log("pre middleware called!");
// });

CustomerSchema.post("findOneAndDelete", async (customer) => {
    if(customer.orders.length) {
        let res = await Order.deleteMany({ _id: { $in: customer.orders } });
        console.log(res);
    }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", CustomerSchema);

const findCustomer = async () => {
    let result = await Customer.find({}).populate("orders");
    console.log(result[0]);
};

const addCust = async () => {
    let newCust = new Customer({
        name: "Purushottam Kumar",
    });

    let order1 = new Order({
        orderName: "Macbook Pro",
        price: 150000,
    });

    newCust.orders.push(order1);

    await order1.save();
    await newCust.save();

    console.log("added new customer successfully!");
};

const deleteCust = async () => {
    let data = await Customer.findOneAndDelete('6a222421ad71e31ca66f6145');
    console.log(data);
};

//addCust();
deleteCust();