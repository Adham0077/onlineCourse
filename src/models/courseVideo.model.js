import { Schema, model } from "mongoose";

const CourseVideoSchema = new Schema({
    title: { type: String, required: true },
    videoUrl: { type: String, required: true },
    courseID: { type: Schema.Types.ObjectId, ref: 'Course' },
}, { timestamps: true, versionKey: false });

const CourseVideo = model('CourseVideo', CourseVideoSchema);
export default CourseVideo;