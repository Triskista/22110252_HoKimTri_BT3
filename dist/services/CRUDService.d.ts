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
interface UpdateData {
    id: string;
    firstName: string;
    lastName: string;
    address: string;
}
declare const _default: {
    createNewUser: (data: UserData) => Promise<string>;
    getAllUser: () => Promise<any[]>;
    getUserInfoById: (userId: string) => Promise<any>;
    updateUser: (data: UpdateData) => Promise<any[]>;
    deleteUserById: (userId: string) => Promise<void>;
};
export default _default;
//# sourceMappingURL=CRUDService.d.ts.map