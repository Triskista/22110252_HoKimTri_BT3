"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const homeController_1 = __importDefault(require("../controller/homeController"));
const router = express_1.default.Router();
const initWebRoutes = (app) => {
    // cách 1: simple text
    router.get('/', (req, res) => {
        return res.send('Hồ Kim Trí');
    });
    // cách 2: gọi hàm trong controller
    router.get('/home', homeController_1.default.getHomePage);
    router.get('/about', homeController_1.default.getAboutPage);
    router.get('/crud', homeController_1.default.getCRUD);
    router.get('/get-crud', homeController_1.default.getFindAllCrud);
    router.post('/post-crud', homeController_1.default.postCRUD);
    router.get('/edit-crud', homeController_1.default.getEditCRUD);
    router.post('/put-crud', homeController_1.default.putCRUD);
    router.get('/delete-crud', homeController_1.default.deleteCRUD);
    return app.use('/', router);
};
exports.default = initWebRoutes;
//# sourceMappingURL=web.js.map