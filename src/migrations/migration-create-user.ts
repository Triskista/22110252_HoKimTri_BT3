/**
 * Migration file for creating users table (Legacy - converted to TypeScript)
 * Note: This project uses Mongoose with MongoDB, not Sequelize
 */

interface QueryInterface {
  createTable: (tableName: string, attributes: any) => Promise<void>;
  dropTable: (tableName: string) => Promise<void>;
}

interface Sequelize {
  INTEGER: any;
  STRING: any;
  BOOLEAN: any;
  DATE: any;
}

export const up = async (queryInterface: QueryInterface, Sequelize: Sequelize): Promise<void> => {
  await queryInterface.createTable('users', {
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: Sequelize.INTEGER,
    },
    email: {
      type: Sequelize.STRING,
    },
    password: {
      type: Sequelize.STRING,
    },
    firstName: {
      type: Sequelize.STRING,
    },
    lastName: {
      type: Sequelize.STRING,
    },
    address: {
      type: Sequelize.STRING,
    },
    phoneNumber: {
      type: Sequelize.STRING,
    },
    gender: {
      type: Sequelize.BOOLEAN,
    },
    image: {
      type: Sequelize.STRING,
    },
    roleId: {
      type: Sequelize.STRING,
    },
    positionId: {
      type: Sequelize.STRING,
    },
    createdAt: {
      allowNull: false,
      type: Sequelize.DATE,
    },
    updatedAt: {
      allowNull: false,
      type: Sequelize.DATE,
    },
  });
};

export const down = async (queryInterface: QueryInterface, Sequelize: Sequelize): Promise<void> => {
  await queryInterface.dropTable('users');
};
