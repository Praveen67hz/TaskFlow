const { Task } = require('../models');
const { Op, where } = require('sequelize');


// Get Dashboard stats
exports.getDashboardStats = async(req, res) =>{
    try {
        const total = await Task.count();
        const pending = await Task.count({ where: {status: 'pending'}});
        const inProgress = await Task.count({where: {status: 'in_progress'}});
        const completed = await Task.count({where: {status: "completed"}});
        const blocked = await Task.count({where: {status: "blocked"}});
        const overdue = await Task.count({
            where: {
                due_date: { [Op.It]: new Date()},
                status: {[Op.ne]: 'completed'},
            }
        })

        res.json({
            total,
            pending,
            inProgress,
            completed,
            blocked,
            overdue,
        })
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}