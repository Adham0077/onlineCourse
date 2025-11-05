import { Schema, model } from "mongoose";

const OrderSchema = new Schema({
    clientID: { type: Schema.Types.ObjectId, ref: 'Client' },
    courseID: { type: Schema.Types.ObjectId, ref: 'Course' },
    status: { type: Boolean, default: false }
}, { timestamps: true, versionKey: false });

const Order = model('Order', OrderSchema);
export default Order;