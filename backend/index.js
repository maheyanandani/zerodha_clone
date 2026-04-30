require('dotenv').config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require('cors');
const bodyParser = require("body-parser");

const PORT = process.env.PORT || 3002;
const url = process.env.MONGO_URL;

const {HoldingsModel} = require("./model/HoldingsModel");
const {OrdersModel} = require("./model/OrdersModel");
const {PositionsModel} = require("./model/PositionsModel")

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.get("/",(req,res)=>{
    res.send("Hello World")
});

// for adding data to database
// app.get("/addPositions",async(req,res)=>{
//     let tempPositions = [   {
//     product: "CNC",
//     name: "EVEREADY",
//     qty: 2,
//     avg: 316.27,
//     price: 312.35,
//     net: "+0.58%",
//     day: "-1.24%",
//     isLoss: true,
//   },
//   {
//     product: "CNC",
//     name: "JUBLFOOD",
//     qty: 1,
//     avg: 3124.75,
//     price: 3082.65,
//     net: "+10.04%",
//     day: "-1.35%",
//     isLoss: true,
//   },]


// tempPositions.forEach((item)=>{
//     let newPosition = new PositionsModel({
//             product: item.product,
//             name: item.name,
//             qty: item.qty,
//             avg: item.avg,
//             price: item.price,
//             net: item.net,
//             day: item.day,
//             isLoss: item.isLoss,
//     });
//     newPosition.save();
// })
// res.send("data has been stored to database");
// });

app.get("/allHoldings",async(req,res)=>{
    let allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
});

app.get("/allOrders",async(req,res)=>{
    let allOrders = await OrdersModel.find({});
    res.json(allOrders);
})


app.get("/allPositions",async(req,res)=>{
    let allPositions = await PositionsModel.find({});
    res.json(allPositions);
})

app.post("/newOrder",async(req,res)=>{
    let newOrder = new OrdersModel({
        name:req.body.name,
        qty:req.body.qty,
        price:req.body.price,
        mode:req.body.price
    })
    newOrder.save();
    res.send("Order Saved!");
})

app.listen(PORT,()=>{
    console.log("App Listening on port");
    mongoose.connect(url);
    console.log("Database Connected");
});