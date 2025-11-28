const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const Resource = require('../models/Resource');
const Certification = require('../models/Certification');
const Content = require('../models/Content');
const pg = require('../config/postgres');

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     summary: Get dashboard statistics
 *     tags: [Dashboard]
 *     description: Retrieve aggregated statistics for resources, certifications, content, visits, and leads (requires authentication)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard statistics
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Dashboard'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Server error
 */
router.get('/', auth, rbac(['super-admin', 'editor', 'viewer']), async (req,res)=>{
  try{
    const resources = await Resource.countDocuments();
    const certifications = await Certification.countDocuments();
    const contents = await Content.countDocuments();
    // PG analytics example: total visits and leads
    const db = require('../config/postgres').getDB();
    let visits = 0, leads = 0;
    if (db){
      const v = await db('analytics').where({event: 'visits'}).sum('value as total');
      const l = await db('analytics').where({event: 'leads'}).sum('value as total');
      visits = (v[0] && v[0].total) || 0;
      leads = (l[0] && l[0].total) || 0;
    }

    res.json({resources, certifications, contents, visits, leads});
  }catch(e){ console.error(e); res.status(500).json({error:'Server error'}) }
});

module.exports = router;
