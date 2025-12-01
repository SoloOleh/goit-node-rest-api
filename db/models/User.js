import { DataTypes } from "sequelize";

import sequelize from "../sequelize.js";

import { emailRegExp } from "../constants/authConstants.js";

const User = sequelize.define("user", {
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: {
      args: true,
      msg: "Email already exist",
    },
    validate: {
      is: emailRegExp,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  subscription: {
    type: DataTypes.ENUM("starter", "pro", "business"),
    allowNull: false,
    defaultValue: "starter",
  },
  avatarURL: {
    type: DataTypes.STRING,
  },
  token: {
    type: DataTypes.STRING,
    allowNull: true,
  },
});

// User.sync({ alter: true });

export default User;
