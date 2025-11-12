import { Model, Document } from 'mongoose';
export interface IUser extends Document {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
    address?: string;
    phoneNumber?: string;
    gender?: boolean;
    image?: string;
    roleId?: string;
    positionId?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
declare const User: Model<IUser>;
export default User;
//# sourceMappingURL=user.d.ts.map