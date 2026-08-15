const { sequelize, Board, Column, Task } = require('./models');

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log(' Database synced');

    const board = await Board.create({ name: 'My Task Board' });
    console.log(' Board created');

    const columns = await Column.bulkCreate([
      { name: 'To Do', board_id: board.id, order: 1 },
      { name: 'In Progress', board_id: board.id, order: 2 },
      { name: 'Done', board_id: board.id, order: 3 },
    ]);
    console.log(' Columns created');

    await Task.bulkCreate([
      { title: 'Setup project structure', column_id: columns[0].id, priority: 'High' },
      { title: 'Design database schema', column_id: columns[0].id, priority: 'Medium' },
      { title: 'Build API endpoints', column_id: columns[1].id, priority: 'High' },
      { title: 'Create React components', column_id: columns[1].id, priority: 'Medium' },
      { title: 'Write tests', column_id: columns[2].id, priority: 'Low' },
      { title: 'Deploy to production', column_id: columns[2].id, priority: 'Medium' },
    ]);
    console.log('Tasks created');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();