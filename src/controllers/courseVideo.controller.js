import CourseVideo from '../models/courseVideo.model.js';
import { BaseController } from './base.controller.js';
import { AppError } from '../error/AppError.js';
import { successRes } from '../utils/success-res.js';

class CourseVideoController extends BaseController {
    constructor() {
        super(CourseVideo);
    }

}

export default new CourseVideoController();
