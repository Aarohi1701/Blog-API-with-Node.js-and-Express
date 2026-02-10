const { body, param, query } = require('express-validator');

const authValidators = {
  register: [
    body('username')
      .trim()
      .isLength({ min: 3, max: 30 })
      .withMessage('Username must be between 3 and 30 characters')
      .matches(/^[a-zA-Z0-9_]+$/)
      .withMessage('Username can only contain letters, numbers, and underscores'),
    
    body('email')
      .trim()
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters long')
      .matches(/\d/)
      .withMessage('Password must contain at least one number'),
    
    body('confirmPassword')
      .custom((value, { req }) => {
        if (value !== req.body.password) {
          throw new Error('Passwords do not match');
        }
        return true;
      })
  ],

  login: [
    body('email')
      .trim()
      .isEmail()
      .withMessage('Please provide a valid email')
      .normalizeEmail(),
    
    body('password')
      .notEmpty()
      .withMessage('Password is required')
  ]
};

const postValidators = {
  createPost: [
    body('title')
      .trim()
      .isLength({ min: 5, max: 200 })
      .withMessage('Title must be between 5 and 200 characters'),
    
    body('content')
      .trim()
      .isLength({ min: 50 })
      .withMessage('Content must be at least 50 characters long'),
    
    body('excerpt')
      .optional()
      .trim()
      .isLength({ max: 300 })
      .withMessage('Excerpt cannot exceed 300 characters'),
    
    body('tags')
      .optional()
      .isArray()
      .withMessage('Tags must be an array'),
    
    body('categories')
      .optional()
      .isArray()
      .withMessage('Categories must be an array'),
    
    body('status')
      .optional()
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Status must be one of: draft, published, archived'),
    
    body('featuredImage')
      .optional()
      .isURL()
      .withMessage('Featured image must be a valid URL')
  ],

  updatePost: [
    body('title')
      .optional()
      .trim()
      .isLength({ min: 5, max: 200 })
      .withMessage('Title must be between 5 and 200 characters'),
    
    body('content')
      .optional()
      .trim()
      .isLength({ min: 50 })
      .withMessage('Content must be at least 50 characters long'),
    
    body('excerpt')
      .optional()
      .trim()
      .isLength({ max: 300 })
      .withMessage('Excerpt cannot exceed 300 characters'),
    
    body('tags')
      .optional()
      .isArray()
      .withMessage('Tags must be an array'),
    
    body('categories')
      .optional()
      .isArray()
      .withMessage('Categories must be an array'),
    
    body('status')
      .optional()
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Status must be one of: draft, published, archived')
  ],

  getPosts: [
    query('page')
      .optional()
      .isInt({ min: 1 })
      .withMessage('Page must be a positive integer'),
    
    query('limit')
      .optional()
      .isInt({ min: 1, max: 100 })
      .withMessage('Limit must be between 1 and 100'),
    
    query('sort')
      .optional()
      .isIn(['createdAt', 'updatedAt', 'viewCount', 'likesCount'])
      .withMessage('Invalid sort field'),
    
    query('order')
      .optional()
      .isIn(['asc', 'desc'])
      .withMessage('Order must be either asc or desc'),
    
    query('status')
      .optional()
      .isIn(['draft', 'published', 'archived'])
      .withMessage('Invalid status'),
    
    query('author')
      .optional()
      .matches(/^[0-9a-fA-F]{24}$/)
      .withMessage('Invalid author ID'),
    
    query('search')
      .optional()
      .trim()
      .isLength({ min: 2 })
      .withMessage('Search term must be at least 2 characters long')
  ]
};

const commentValidators = {
  createComment: [
    body('content')
      .trim()
      .isLength({ min: 1, max: 1000 })
      .withMessage('Comment must be between 1 and 1000 characters'),
    
    body('postId')
      .matches(/^[0-9a-fA-F]{24}$/)
      .withMessage('Invalid post ID'),
    
    body('parentCommentId')
      .optional()
      .matches(/^[0-9a-fA-F]{24}$/)
      .withMessage('Invalid parent comment ID')
  ],

  updateComment: [
    body('content')
      .trim()
      .isLength({ min: 1, max: 1000 })
      .withMessage('Comment must be between 1 and 1000 characters')
  ]
};

module.exports = {
  authValidators,
  postValidators,
  commentValidators
};