import { Router } from "express";

import { pageError } from '../error/page-not-found.error.js';
import adminRouter from './admin.routes.js';
import ownerRouter from './owner.routes.js';
import categoryRouter from './category.routes.js';
import courseRouter from './course.routes.js';
import clientRouter from './client.routes.js';
import orderRouter from './order.routes.js';
import courseVideoRouter from './courseVideo.routes.js';

const router = Router();

router
    .use('/admin', adminRouter)
    .use('/owner', ownerRouter)
    .use('/category', categoryRouter)
    .use('/course', courseRouter)
    .use('/client', clientRouter)
    .use('/order', orderRouter)
    .use('/courseVideo', courseVideoRouter)
    .use(pageError)

export default router;