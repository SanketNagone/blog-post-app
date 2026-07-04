const express = require('express');
const router = express.Router();
const {
  createPost,
  getPosts,
  getPostById,
  likePost,
  updatePost,
  deletePost,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

// Public read routes
router.get('/', getPosts);
router.put('/like/:id', protect, likePost);
router.get('/:id', getPostById);

// Protected write routes
router.post('/', protect, createPost);
router.put('/:id', protect, updatePost);
router.delete('/:id', protect, deletePost);

module.exports = router;
