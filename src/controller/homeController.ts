import express, { Request, Response } from 'express';
import CRUDService from '../services/CRUDService';

const getHomePage = async (req: Request, res: Response): Promise<any> => {
  try {
    const data = await CRUDService.getAllUser();
    return res.render('homepage.ejs', {
      data: JSON.stringify(data),
    });
  } catch (e) {
    console.log(e);
    return res.render('home.ejs', { title: 'Home' });
  }
};

const getAboutPage = (req: Request, res: Response): any => {
  return res.render('test/about.ejs');
};

const getCRUD = (req: Request, res: Response): any => {
  return res.render('crud.ejs');
};

const getFindAllCrud = async (req: Request, res: Response): Promise<any> => {
  const data = await CRUDService.getAllUser();
  return res.render('users/findAllUser.ejs', { datalist: data });
};

const postCRUD = async (req: Request, res: Response): Promise<any> => {
  const message = await CRUDService.createNewUser(req.body);
  console.log(message);
  return res.send('Post crud to server');
};

const getEditCRUD = async (req: Request, res: Response): Promise<any> => {
  const userId = req.query.id as string;
  if (userId) {
    const userData = await CRUDService.getUserInfoById(userId);
    return res.render('users/editUser.ejs', { data: userData });
  } else {
    return res.send('không lấy được id');
  }
};

const putCRUD = async (req: Request, res: Response): Promise<any> => {
  const data = req.body;
  const data1 = await CRUDService.updateUser(data);
  return res.render('users/findAllUser.ejs', { datalist: data1 });
};

const deleteCRUD = async (req: Request, res: Response): Promise<any> => {
  const id = req.query.id as string;
  if (id) {
    await CRUDService.deleteUserById(id);
    return res.send('Deleted!!!!!!!!!!!!');
  } else {
    return res.send('Not find user');
  }
};

export default {
  getHomePage,
  getAboutPage,
  getCRUD,
  getFindAllCrud,
  postCRUD,
  getEditCRUD,
  putCRUD,
  deleteCRUD,
};
