import Client from '../models/client.model.js';
import { BaseController } from './base.controller.js';
import crypto from '../utils/Crypto.js';
import { AppError } from '../error/AppError.js';
import { successRes } from '../utils/success-res.js';
import token from '../utils/Token.js';
import config from '../config/index.js';

class ClientController extends BaseController {
    constructor() {
        super(Client, ['orders']);
    }

}

export default new ClientController();
