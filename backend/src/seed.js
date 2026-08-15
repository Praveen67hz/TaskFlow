const { sequelize, Board, Column, Task } = require('./models');

async function seedDatabase() {
  try {
    await sequelize.sync({ force: true });
    console.log('Database synced');

    const board = await Board.create({ name: 'My Task Board' });
    console.log('Board created');

    const columns = await Column.bulkCreate([
      { name: 'To Do', board_id: board.id, order: 1 },
      { name: 'In Progress', board_id: board.id, order: 2 },
      { name: 'Done', board_id: board.id, order: 3 },
    ]);
    console.log('Columns created');

    await Task.bulkCreate([
      { 
        title: 'Setup project structure', 
        description: 'Initialize the project with proper folder structure, install dependencies, and configure ESLint and Prettier for code quality.',
        column_id: columns[0].id, 
        priority: 'High' 
      },
      { 
        title: 'Design database schema', 
        description: 'Create ER diagram and design tables for Board, Column, and Task with proper relationships and constraints.',
        column_id: columns[0].id, 
        priority: 'Medium' 
      },
      { 
        title: 'Build API endpoints', 
        description: 'Create REST APIs for CRUD operations on tasks, moving tasks between columns, and fetching board data with nested relationships.',
        column_id: columns[1].id, 
        priority: 'High' 
      },
      { 
        title: 'Create React components', 
        description: 'Build reusable components for Board, Column, Task cards, and forms. Implement dark mode and responsive design.',
        column_id: columns[1].id, 
        priority: 'Medium' 
      },
      { 
        title: 'Write tests', 
        description: 'Add backend tests for validation (empty title), moving tasks, and database queries (count per column, priority filter).',
        column_id: columns[2].id, 
        priority: 'Low' 
      },
      { 
        title: 'Deploy to production', 
        description: 'Deploy the application to Render (backend) and Vercel (frontend) with proper environment variables and build configuration.',
        column_id: columns[2].id, 
        priority: 'Medium' 
      },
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