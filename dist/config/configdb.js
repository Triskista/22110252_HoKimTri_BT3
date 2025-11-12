"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const connectDB = async () => {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/node_fulltask';
    try {
        await mongoose_1.default.connect(uri, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log('MongoDB connection established.');
    }
    catch (error) {
        console.error('Unable to connect to MongoDB:', error);
        process.exitCode = 1;
    }
};
exports.default = connectDB;
//# sourceMappingURL=configdb.js.map