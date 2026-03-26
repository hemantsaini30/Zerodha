require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const {HoldingsModel} = require('./model/HoldingsModel');
const {OrdersModel} = require('./model/OrdersModel');
const {PositionsModel} = require('./model/PositionsModel');

const PORT = process.env.PORT || 3002;
const MONGO_URL = process.env.MONGO_URL;

const app = express();

mongoose.connect(MONGO_URL);


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});