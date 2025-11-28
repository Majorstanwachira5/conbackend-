const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Certification = require('../models/Certification');

/**
 * @swagger
 * /api/certifications:
 *   get:
 *     summary: Get all certifications
 *     tags: [Certifications]
 *     description: Retrieve all certifications (requires authentication)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of certifications
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Certification'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.get('/', auth, rbac(['super-admin', 'editor', 'viewer']), async (req,res)=>{
  res.json(await Certification.find().sort({created_at:-1}));
});

/**
 * @swagger
 * /api/certifications:
 *   post:
 *     summary: Create new certification
 *     tags: [Certifications]
 *     description: Add new certification (requires super-admin or editor role)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CertificationInput'
 *     responses:
 *       200:
 *         description: Certification created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Certification'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
router.post('/', auth, rbac(['super-admin', 'editor']), async (req,res)=>{
  const {title,body,issued_by,valid_until} = req.body;
  const r = await Certification.create({title,body,issued_by,valid_until});
  res.json(r);
});

/**
 * @swagger
 * /api/certifications/{id}:
 *   put:
 *     summary: Update certification
 *     tags: [Certifications]
 *     description: Update existing certification (requires super-admin or editor role)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Certification ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CertificationInput'
 *     responses:
 *       200:
 *         description: Certification updated successfully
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
  const {title,body,issued_by,valid_until} = req.body;
  await Certification.findByIdAndUpdate(req.params.id, {title,body,issued_by,valid_until});
  res.json({ok:true});
});

/**
 * @swagger
 * /api/certifications/{id}:
 *   delete:
 *     summary: Delete certification
 *     tags: [Certifications]
 *     description: Delete certification (requires super-admin role)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Certification ID
 *     responses:
 *       200:
 *         description: Certification deleted successfully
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
  await Certification.findByIdAndDelete(req.params.id);
  res.json({ok:true});
});

module.exports = router;
