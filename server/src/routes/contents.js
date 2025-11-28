const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Content = require('../models/Content');

/**
 * @swagger
 * /api/contents:
 *   get:
 *     summary: Get all content
 *     tags: [Content]
 *     description: Retrieve all content items (requires authentication)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of content items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Content'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/', auth, rbac(['super-admin', 'editor', 'viewer']), async (req,res)=>{
  res.json(await Content.find().sort({updated_at:-1}));
});

/**
 * @swagger
 * /api/contents:
 *   post:
 *     summary: Create new content
 *     tags: [Content]
 *     description: Add new content item (requires super-admin or editor role)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContentInput'
 *     responses:
 *       200:
 *         description: Content created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Content'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post('/', auth, rbac(['super-admin', 'editor']), async (req,res)=>{
  const {title,slug,body,status} = req.body;
  const r = await Content.create({title,slug,body,status});
  res.json(r);
});

/**
 * @swagger
 * /api/contents/{id}:
 *   put:
 *     summary: Update content
 *     tags: [Content]
 *     description: Update existing content item (requires super-admin or editor role)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Content ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContentInput'
 *     responses:
 *       200:
 *         description: Content updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.put('/:id', auth, rbac(['super-admin', 'editor']), async (req,res)=>{
  const {title,slug,body,status} = req.body;
  await Content.findByIdAndUpdate(req.params.id, {title,slug,body,status,updated_at:new Date()});
  res.json({ok:true});
});

/**
 * @swagger
 * /api/contents/{id}:
 *   delete:
 *     summary: Delete content
 *     tags: [Content]
 *     description: Delete content item (requires super-admin role)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Content ID
 *     responses:
 *       200:
 *         description: Content deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.delete('/:id', auth, rbac(['super-admin']), async (req,res)=>{
  await Content.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

/**
 * @swagger
 * /api/contents/search:
 *   get:
 *     summary: Search content
 *     tags: [Content]
 *     description: Search content by title, slug, or body (requires authentication)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Search query
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [draft, published]
 *         description: Filter by status
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Content'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/search', auth, rbac(['super-admin', 'editor', 'viewer']), async (req,res)=>{
  const {q, status} = req.query;
  let query = {};
  
  if (q) {
    query.$or = [
      { title: { $regex: q, $options: 'i' } },
      { slug: { $regex: q, $options: 'i' } },
      { body: { $regex: q, $options: 'i' } }
    ];
  }
  
  if (status) {
    query.status = status;
  }
  
  const results = await Content.find(query).sort({updated_at:-1});
  res.json(results);
});

module.exports = router;
