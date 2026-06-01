const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title required'],
      trim: true
    },

    body: {
      type: String,
      required: [true, 'Body required']
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    tags: [String],

    published: {
      type: Boolean,
      default: false
    }
  },

  {
    timestamps: true
  }
);

postSchema.index({
  title: 'text',
  body: 'text'
});

module.exports = mongoose.model('Post', postSchema);