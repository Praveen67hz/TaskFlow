const { User } = require('../models');

// Get all Users
exports.getAllUsers = async(req,res) => {
    try {
        const users = await User.findAll({
            attributes: ['id','name','email','role','created_at']
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
}

// Get Single User
exports.getUserById = async(req,res) => {
     try {
        const user = await User.findByPk(req.params.id, {
            attributes: ['id','name','email','role','created_at']
        })
        if(!user){
            return res.status(404).json({error: 'User not found'});
        }
        res.json(user)
     } catch (error) {
        res.status(500).json({error: error.message});
     }
}

// Create the User
exports.createUser = async(req,res) => {
    try {
        const { name, email, role} = req.body;
        if(!name || !email || !role){
            return res.status(400).json({error: "Missing required fields"})
        }
        const user = await User.create({ name, email, role});
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({error: error.message});
    }
}