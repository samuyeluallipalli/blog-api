const Post = require('../models/Post');

exports.getAllPosts = async (req, res) => {
  try {

    const { search } = req.query;

    const filter = search
      ? {
          $or: [
            {
              title: {
                $regex: search,
                $options: 'i'
              }
            },
            {
              body: {
                $regex: search,
                $options: 'i'
              }
            }
          ]
        }
      : {};

    const posts = await Post.find(filter)
      .populate('author', 'name email')
      .select('-__v')
      .sort({ createdAt: -1 });

    res.json(posts);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};

exports.getPost = async (req, res) => {
  try {

    const post = await Post.findById(req.params.id)
      .populate('author', 'name email')
      .select('-__v');

    if (!post) {
      return res.status(404).json({
        message: 'Post not found'
      });
    }

    res.json(post);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};

exports.createPost = async (req, res) => {
  try {

    const post = await Post.create(req.body);

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'name email')
      .select('-__v');

    res.status(201).json(populatedPost);

  } catch (err) {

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

exports.updatePost = async (req, res) => {
  try {

    const post = await Post.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    )
    .populate('author', 'name email')
    .select('-__v');

    if (!post) {
      return res.status(404).json({
        message: 'Post not found'
      });
    }

    res.json(post);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};

exports.deletePost = async (req, res) => {
  try {

    const post = await Post.findByIdAndDelete(req.params.id);

    if (!post) {
      return res.status(404).json({
        message: 'Post not found'
      });
    }

    res.json({
      message: 'Post deleted'
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
};