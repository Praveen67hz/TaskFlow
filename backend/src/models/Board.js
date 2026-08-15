const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Board = sequelize.define('Board', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    defaultValue: 'My Board',
  },
}, {
  tableName: 'boards',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false,
});

module.exports = Board;