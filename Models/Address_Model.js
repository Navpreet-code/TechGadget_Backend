import mongoose from "mongoose";

const AddressSchema = new mongoose.Schema({
    UserId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true,
    },

    FullName: {type: String, require:true},
    PhoneNumber: {type: String, require:true},
    City: {type: String, require:true},
    State: {type: String, require:true},
    Country: {type: String, require:true},
    PinCode: {type: String, require:true},
    Address: {type: String, require:true},

});

export const Address = mongoose.model("Address", AddressSchema)