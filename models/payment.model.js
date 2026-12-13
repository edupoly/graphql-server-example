import mongoose from "mongoose"
var paymentSchema = new mongoose.Schema({
    "username":String,
    "amount":Number,
    "timestamp":String,
    "modeofPayment":String,
    "transactionID":String
})
export var PaymentModel = new mongoose.model('payment',paymentSchema) 