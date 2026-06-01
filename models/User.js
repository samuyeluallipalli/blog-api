const mongoose = require('mongoose');

const Post = require('./Post');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name required'],
      trim: true
    },

    email: {
      type: String,
      required: [true, 'Email required'],
      unique: true,
      lowercase: true
    },

    bio: {
      type: String,
      default: ''
    }
  },

  {
    timestamps: true
  }
);

// Cascade delete
userSchema.pre('findOneAndDelete', async function (next) {

  const userId = this.getFilter()._id;

  await Post.deleteMany({
    author: userId
  });

  next();
});

module.exports = mongoose.model('User', userSchema);