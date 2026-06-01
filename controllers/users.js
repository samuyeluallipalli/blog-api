const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  try {

    const users = await User.find()
      .select('-__v');

    res.json(users);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};

exports.getUser = async (req, res) => {
  try {

    const user = await User.findById(req.params.id)
      .select('-__v');

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.json(user);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};

exports.createUser = async (req, res) => {
  try {

    const user = await User.create(req.body);

    res.status(201).json(user);

  } catch (err) {

    if (err.code === 11000) {
      return res.status(400).json({
        message: 'Email already exists'
      });
    }

    if (err.name === 'ValidationError') {
      return res.status(400).json({
        message: err.message
      });
    }

    res.status(500).json({
      message: err.message
    });
  }
};

exports.deleteUser = async (req, res) => {
  try {

    const user = await User.findOneAndDelete({
      _id: req.params.id
    });

    if (!user) {
      return res.status(404).json({
        message: 'User not found'
      });
    }

    res.json({
      message: 'User and posts deleted'
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};