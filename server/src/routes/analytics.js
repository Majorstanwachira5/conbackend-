const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const rbac = require('../middleware/rbac');
const pgConf = require('../config/postgres');

/**
 * @swagger
 * /api/analytics:
 *   get:
 *     summary: Get analytics data
 *     tags: [Analytics]
 *     description: Retrieve all analytics events timeseries (requires super-admin role)
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of analytics events
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/AnalyticsEvent'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 */
// get timeseries
router.get('/', auth, rbac(['super-admin']), async (req,res)=>{
  const db = pgConf.getDB();
  if (!db) return res.json([]);
  const rows = await db.select('*').from('analytics').orderBy('created_at','asc');
  res.json(rows);
});

/**
 * @swagger
 * /api/analytics:
 *   post:
 *     summary: Add analytics event
 *     tags: [Analytics]
 *     description: Record a new analytics event (requires super-admin role)
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AnalyticsInput'
 *     responses:
 *       200:
 *         description: Event recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Success'
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Postgres not available
 */
// add event
router.post('/', auth, rbac(['super-admin']), async (req,res)=>{
  const db = pgConf.getDB();
  if (!db) return res.status(500).json({error:'Postgres not available'});
  const {event, value} = req.body;
  await db('analytics').insert({event, value: value || 1, created_at: new Date()});
  res.json({ok:true});
});

module.exports = router;
