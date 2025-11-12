import bcrypt from 'bcryptjs';
import db from '../models/index';

const salt: string = bcrypt.genSaltSync(10);

interface UserData {
  password: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  phoneNumber: string;
  gender: string;
  roleId: string;
}

const hashUserPassword = (password: string): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    try {
      const hashPassword: string = await bcrypt.hashSync(password, salt);
      resolve(hashPassword);
    } catch (e) {
      reject(e);
    }
  });
};

const createNewUser = async (data: UserData): Promise<string> => {
  return new Promise(async (resolve, reject) => {
    try {
      const hashPasswordFromBcrypt = await hashUserPassword(data.password);
      await db.User.create({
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
    } catch (e) {
      reject(e);
    }
  });
};

const getAllUser = (): Promise<any[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const users = await db.User.find({});
      resolve(users);
    } catch (e) {
      reject(e);
    }
  });
};

const getUserInfoById = (userId: string): Promise<any> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findById(userId);
      if (user) {
        resolve(user);
      } else {
        resolve([]);
      }
    } catch (e) {
      reject(e);
    }
  });
};

interface UpdateData {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
}

const updateUser = (data: UpdateData): Promise<any[]> => {
  return new Promise(async (resolve, reject) => {
    try {
      const user = await db.User.findById(data.id);
      if (user) {
        user.firstName = data.firstName;
        user.lastName = data.lastName;
        user.address = data.address;
        await user.save();
        const allusers = await db.User.find({});
        resolve(allusers);
      } else {
        resolve([]);
      }
    } catch (e) {
      reject(e);
    }
  });
};

const deleteUserById = (userId: string): Promise<void> => {
  return new Promise(async (resolve, reject) => {
    try {
      await db.User.deleteOne({ _id: userId });
      resolve();
    } catch (e) {
      reject(e);
    }
  });
};

export default {
  createNewUser,
  getAllUser,
  getUserInfoById,
  updateUser,
  deleteUserById,
};
