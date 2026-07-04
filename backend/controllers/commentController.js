const mongoose = require('mongoose');
const Comment = require('../models/Comment');
const Post = require('../models/Post');

/**
 * @desc    Add a comment to a post
 * @route   POST /api/comments
 * @access  Private
 */
const addComment = async (req, res, next) => {
  try {
    const { postId, text } = req.body;

    if (!postId || !text) {
      res.status(400);
      throw new Error('postId and text are required');
    }

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      res.status(400);
      throw new Error('Invalid post id');
    }

    const post = await Post.findById(postId);
    if (!post) {
      res.status(404);
      throw new Error('Post not found');
    }

    const comment = await Comment.create({
      postId,
      userId: req.user.id,
      text,
    });

    const populatedComment = await Comment.findById(comment._id)
      .populate('userId', 'name email role createdAt')
      .populate('postId', 'title');

    res.status(201).json({
      success: true,
      comment: populatedComment,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all comments for a post
 * @route   GET /api/comments/:postId
 * @access  Public
 */
const getCommentsByPostId = async (req, res, next) => {
  try {
    const { postId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(postId)) {
      res.status(400);
      throw new Error('Invalid post id');
    }

    const comments = await Comment.find({ postId })
      .populate('userId', 'name email role createdAt')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: comments.length,
      comments,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete a comment (owner or admin only)
 * @route   DELETE /api/comments/:id
 * @access  Private
 */
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      res.status(404);
      throw new Error('Comment not found');
    }

    const isOwner = comment.userId.toString() === req.user.id;
    const isAdmin = req.user.role === 'admin';

    if (!isOwner && !isAdmin) {
      res.status(403);
      throw new Error('Not authorized to delete this comment');
    }

    await comment.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Comment deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addComment,
  getCommentsByPostId,
  deleteComment,
};
