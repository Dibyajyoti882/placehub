import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";
import bcrypt from "bcryptjs";

const User = sequelize.define("User", {
  id: { 
    type: DataTypes.INTEGER, 
    autoIncrement: true, 
    primaryKey: true 
  },
  name: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    allowNull: false, 
    unique: true,
    validate: { isEmail: true }
  },
  password: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  role: { 
    type: DataTypes.ENUM("student", "recruiter", "admin"), 
    defaultValue: "student" 
  },
  branch: { 
    type: DataTypes.STRING, 
    defaultValue: "" 
  },
  cgpa: { 
    type: DataTypes.FLOAT, 
    defaultValue: 0 
  },
  phone: { 
    type: DataTypes.STRING, 
    defaultValue: "" 
  },
  companyName: { 
    type: DataTypes.STRING, 
    defaultValue: "" 
  },
  location: { 
    type: DataTypes.STRING, 
    defaultValue: "" 
  },
  avatar: { 
    type: DataTypes.STRING, 
    defaultValue: "" 
  },
  isApproved: { 
    type: DataTypes.BOOLEAN, 
    defaultValue: true
  },
  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true
  },
  lastLogin: {
    type: DataTypes.DATE,
    defaultValue: null
  }
}, { timestamps: true });

// Hash password before save
User.beforeSave(async (user) => {
  if (user.changed("password")) {
    user.password = await bcrypt.hash(user.password, 10);
  }
});

// Compare password method
User.prototype.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Return user without password
User.prototype.toSafeObject = function () {
  const { password, ...safe } = this.toJSON();
  return safe;
};

export default User;