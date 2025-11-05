import { Schema, model } from "mongoose";

const ClientSchema = new Schema({
    email: { type: String, unique: true, required: true },
    phoneNumber: { type: Number,unique:true, required: true },
    fullName: { type: String, required: true },
    hashedPassword: { type: String, required: true },
    isActive: { type: Boolean, default: false },
    wallet: { type: Number, default: 0 }
}, {
    timestamps: true,
    versionKey: false,
    virtuals: true,
    toObject: {
        virtuals: true
    },
    toJSON: {
        virtuals: true
    }
});

ClientSchema.virtual('orders', {
    ref: 'Order',
    localField: '_id',
    foreignField: 'clientID'
});

const Client = model('Client', ClientSchema);
export default Client;