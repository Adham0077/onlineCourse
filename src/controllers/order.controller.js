import Client from '../models/client.model.js';
import { BaseController } from './base.controller.js';
import { AppError } from '../error/AppError.js';
import { successRes } from '../utils/success-res.js';

class ClientController extends BaseController {
    constructor() {
        super(Client);
    }

}

export default new ClientController();
