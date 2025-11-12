import express, { Router, Request, Response } from 'express';
import homeController from '../controller/homeController';

const router: Router = express.Router();

const initWebRoutes = (app: express.Application): express.Application => {
  // cách 1: simple text
  router.get('/', (req: Request, res: Response) => {
    return res.send('Hồ Kim Trí');
  });

  // cách 2: gọi hàm trong controller
  router.get('/home', homeController.getHomePage);
  router.get('/about', homeController.getAboutPage);
  router.get('/crud', homeController.getCRUD);
  router.get('/get-crud', homeController.getFindAllCrud);
  router.post('/post-crud', homeController.postCRUD);
  router.get('/edit-crud', homeController.getEditCRUD);
  router.post('/put-crud', homeController.putCRUD);
  router.get('/delete-crud', homeController.deleteCRUD);

  return app.use('/', router);
};

export default initWebRoutes;
