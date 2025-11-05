import { Schema, model } from "mongoose";

const OwnerSchema = new Schema({
    email: { type: String, unique: true, required: true },
    username: { type: String, required: true },
    fullName: { type: String, required: true },
    hashedPassword: { type: String, required: true },
    isActive: { type: Boolean, default: false },
    wallet: { type: Number, default: 0 },
    experience: { type: String }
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

OwnerSchema.virtual('courses', {
    ref: 'Course',
    localField: '_id',
    foreignField: 'ownerID'
});

const Owner = model('Owner', OwnerSchema);
export default Owner;