"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const CRUDService_1 = __importDefault(require("../services/CRUDService"));
const getHomePage = async (req, res) => {
    try {
        const data = await CRUDService_1.default.getAllUser();
        return res.render('homepage.ejs', {
            data: JSON.stringify(data),
        });
    }
    catch (e) {
        console.log(e);
        return res.render('home.ejs', { title: 'Home' });
    }
};
const getAboutPage = (req, res) => {
    return res.render('test/about.ejs');
};
const getCRUD = (req, res) => {
    return res.render('crud.ejs');
};
const getFindAllCrud = async (req, res) => {
    const data = await CRUDService_1.default.getAllUser();
    return res.render('users/findAllUser.ejs', { datalist: data });
};
const postCRUD = async (req, res) => {
    const message = await CRUDService_1.default.createNewUser(req.body);
    console.log(message);
    return res.send('Post crud to server');
};
const getEditCRUD = async (req, res) => {
    const userId = req.query.id;
    if (userId) {
        const userData = await CRUDService_1.default.getUserInfoById(userId);
        return res.render('users/editUser.ejs', { data: userData });
    }
    else {
        return res.send('không lấy được id');
    }
};
const putCRUD = async (req, res) => {
    const data = req.body;
    const data1 = await CRUDService_1.default.updateUser(data);
    return res.render('users/findAllUser.ejs', { datalist: data1 });
};
const deleteCRUD = async (req, res) => {
    const id = req.query.id;
    if (id) {
        await CRUDService_1.default.deleteUserById(id);
        return res.send('Deleted!!!!!!!!!!!!');
    }
    else {
        return res.send('Not find user');
    }
};
exports.default = {
    getHomePage,
    getAboutPage,
    getCRUD,
    getFindAllCrud,
    postCRUD,
    getEditCRUD,
    putCRUD,
    deleteCRUD,
};
//# sourceMappingURL=homeController.js.map