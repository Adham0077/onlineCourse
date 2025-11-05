import { Schema, model } from "mongoose";

const CourseSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    image: { type: String },
    price: { type: Number, required: true },
    ownerID: { type: Schema.Types.ObjectId, ref: 'Owner' },
    categoryID: { type: Schema.Types.ObjectId, ref: 'Category' }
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

CourseSchema.virtual('orders', {
    ref: 'Order',
    localField: '_id',
    foreignField: 'courseID'
});

CourseSchema.virtual('courseVideos', {
    ref: 'CourseVideo',
    localField: '_id',
    foreignField: 'courseID'
});

const Course = model('Course', CourseSchema);
export default Course;