const mongoose = require("mongoose");

const AccountSchema = new mongoose.Schema({

})

const AccountModel = new mongoose.model("account" , AccountSchema);

exports.model = AccountModel