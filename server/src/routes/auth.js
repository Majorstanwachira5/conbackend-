const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new admin (development only)
 *     tags: [Admin Authentication]
 *     description: Create a new admin account - should be disabled in production
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminRegister'
 *     responses:
 *       200:
 *         description: Admin successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       400:
 *         description: Bad request - missing fields or admin already exists
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// Register for development (disable in production)
router.post('/register', async (req,res)=>{
  try{
    const {email,password,name} = req.body;
    if (!email || !password) return res.status(400).json({error:'Email and password required'});
    const exists = await Admin.findOne({email});
    if (exists) return res.status(400).json({error:'User exists'});
    const hash = bcrypt.hashSync(password, 8);
    const admin = await Admin.create({email, password: hash, name});
    res.json({id: admin._id, email: admin.email});
  }catch(e){
    console.error(e); res.status(500).json({error:'Server error'});
  }
});

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Admin login
 *     tags: [Admin Authentication]
 *     description: Authenticate admin and receive JWT token with role-based access
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/AdminLogin'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AdminAuthResponse'
 *       401:
 *         description: Invalid credentials
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
// Login
router.post('/login', async (req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await Admin.findOne({email});
    if (!user) return res.status(401).json({error:'Invalid credentials'});
    if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({error:'Invalid credentials'});
    const token = jwt.sign({id: user._id, email: user.email, name: user.name, role: user.role}, process.env.JWT_SECRET || 'dev_jwt_secret_change_me', {expiresIn: '8h'});
    res.json({token, name: user.name, email: user.email, role: user.role});
  }catch(e){
    console.error(e); res.status(500).json({error:'Server error'});
  }
});

module.exports = router;
