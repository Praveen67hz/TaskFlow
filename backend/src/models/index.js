const sequelize = require('../config/database');
const Board = require('./Board');
const Column = require('./Column');
const Task = require('./Task');


Board.hasMany(Column, { foreignKey: 'board_id', as: 'columns' });
Column.belongsTo(Board, { foreignKey: 'board_id', as: 'board' });

Column.hasMany(Task, { foreignKey: 'column_id', as: 'tasks' });
Task.belongsTo(Column, { foreignKey: 'column_id', as: 'column' });

module.exports = {
  sequelize,
  Board,
  Column,
  Task,
};