import Course from "../models/course.model.js";
import { BaseController } from './base.controller.js';
import Category from '../models/category.model.js';
import Owner from '../models/owner.model.js';
import { successRes } from "../utils/success-res.js";

class CourseController extends BaseController {
    constructor() {
        super(Course, ['ownerID', 'categoryID']);
    }

    async createCourse(req, res, next) {
        try {
            const { categoryID, ownerID } = req.body;
            await BaseController.checkById(Category, categoryID);
            await BaseController.checkById(Owner, ownerID);
            const course = await Course.create(req.body);
            return successRes(res, course, 201);
        } catch (error) {
            next(error);
        }
    }
}

export default new CourseController();