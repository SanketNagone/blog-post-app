const express = require('express');
const router = express.Router();
const {
  addComment,
  getCommentsByPostId,
  deleteComment,
} = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

// Add comment (protected)
router.post('/', protect, addComment);

// Get comments by post ID (public)
router.get('/:postId', getCommentsByPostId);

// Delete own comment or admin (protected)
router.delete('/:id', protect, deleteComment);

module.exports = router;
