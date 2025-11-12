"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const index_1 = __importDefault(require("../models/index"));
const salt = bcryptjs_1.default.genSaltSync(10);
const hashUserPassword = (password) => {
    return new Promise(async (resolve, reject) => {
        try {
            const hashPassword = await bcryptjs_1.default.hashSync(password, salt);
            resolve(hashPassword);
        }
        catch (e) {
            reject(e);
        }
    });
};
const createNewUser = async (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const hashPasswordFromBcrypt = await hashUserPassword(data.password);
            await index_1.default.User.create({
                email: data.email,
                password: hashPasswordFromBcrypt,
                firstName: data.firstName,
                lastName: data.lastName,
                address: data.address,
                phoneNumber: data.phoneNumber,
                gender: data.gender === '1' ? true : false,
                roleId: data.roleId,
            });
            resolve('OK create a new user successfull');
        }
        catch (e) {
            reject(e);
        }
    });
};
const getAllUser = () => {
    return new Promise(async (resolve, reject) => {
        try {
            const users = await index_1.default.User.find({});
            resolve(users);
        }
        catch (e) {
            reject(e);
        }
    });
};
const getUserInfoById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await index_1.default.User.findById(userId);
            if (user) {
                resolve(user);
            }
            else {
                resolve([]);
            }
        }
        catch (e) {
            reject(e);
        }
    });
};
const updateUser = (data) => {
    return new Promise(async (resolve, reject) => {
        try {
            const user = await index_1.default.User.findById(data.id);
            if (user) {
                user.firstName = data.firstName;
                user.lastName = data.lastName;
                user.address = data.address;
                await user.save();
                const allusers = await index_1.default.User.find({});
                resolve(allusers);
            }
            else {
                resolve([]);
            }
        }
        catch (e) {
            reject(e);
        }
    });
};
const deleteUserById = (userId) => {
    return new Promise(async (resolve, reject) => {
        try {
            await index_1.default.User.deleteOne({ _id: userId });
            resolve();
        }
        catch (e) {
            reject(e);
        }
    });
};
exports.default = {
    createNewUser,
    getAllUser,
    getUserInfoById,
    updateUser,
    deleteUserById,
};
//# sourceMappingURL=CRUDService.js.map