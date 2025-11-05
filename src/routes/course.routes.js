import { Router } from "express";
import controller from '../controllers/course.controller.js';

const router = Router();

router
    .post('/', controller.createCourse)
    .get('/', controller.findAll)
    .get('/:id', controller.findById)

export default router;