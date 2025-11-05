import Owner from '../models/owner.model.js';
import { BaseController } from './base.controller.js';
import crypto from '../utils/Crypto.js';
import { AppError } from '../error/AppError.js';
import { successRes } from '../utils/success-res.js';
import token from '../utils/Token.js';
import config from '../config/index.js';

class OwnerController extends BaseController {
    constructor() {
        super(Owner, ['courses']);
    }

    async createOwner(req, res, next) {
        try {
            const { username, email, password } = req.body;
            const existsPhone = await Owner.findOne({ username });
            if (existsPhone) {
                throw new AppError('Username already exists', 409);
            }
            const existsEmail = await Owner.findOne({ email });
            if (existsEmail) {
                throw new AppError('Email address already exists', 409);
            }
            const hashedPassword = await crypto.encrypt(password);
            delete req.body.password;
            const owner = await Owner.create({
                ...req.body,
                hashedPassword,
                image: req?.file?.filename ?? ''
            });
            return successRes(res, owner, 201);
        } catch (error) {
            next(error);
        }
    }

    async signIn(req, res, next) {
        try {
            const { username, password } = req.body;
            const owner = await Owner.findOne({ username });
            const isMatchPassword = await crypto.decrypt(password, owner?.hashedPassword ?? '');
            if (!isMatchPassword) {
                throw new AppError('Username or password incorrect', 400);
            }
            const payload = {
                id: owner._id, isActive: owner.isActive
            };
            const accessToken = token.generateAccessToken(payload);
            const refreshToken = token.generateRefreshToken(payload);
            token.writeToCookie(res, 'refreshTokenSaller', refreshToken, 30);
            return successRes(res, {
                token: accessToken,
                owner
            });
        } catch (error) {
            next(error);
        }
    }

    async generateNewToken(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenSaller;
            if (!refreshToken) {
                throw new AppError('Authorization error', 401);
            }
            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expire', 401);
            }
            const owner = await Owner.findById(verifiedToken?.id);
            if (!owner) {
                throw new AppError('Forbidden user', 403);
            }
            const paylod = {
                id: owner._id, isActive: owner.isActive
            }
            const accessToken = token.generateAccessToken(paylod);
            return successRes(res, {
                token: accessToken
            });
        } catch (error) {
            next(error);
        }
    }

    async signOut(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenSaller;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }
            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expire', 401);
            }
            const owner = await Owner.findById(verifiedToken?.id);
            if (!owner) {
                throw new AppError('Forbidden user', 403);
            }
            res.clearCookie('refreshTokenSaller');
            return successRes(res, {});
        } catch (error) {
            next(error);
        }
    }


}

export default new OwnerController();