const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

/**
 * @swagger
 * /api/user/signup:
 *   post:
 *     summary: Register a new user
 *     tags: [User Authentication]
 *     description: Create a new user account with email and password
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       200:
 *         description: User successfully created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/UserResponse'
 *       400:
 *         description: Bad request - missing fields or user already exists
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
router.post('/signup', async (req,res)=>{
  try{
    const { firstName, lastName, email, phoneNumber, role, password } = req.body;
    if (!email || !password || !firstName || !lastName || !role) {
      return res.status(400).json({error:'First name, last name, email, role, and password are required'});
    }
    const exists = await User.findOne({email});
    if (exists) return res.status(400).json({error:'User exists'});
    const hash = bcrypt.hashSync(password, 8);
    const user = await User.create({
      firstName,
      lastName,
      email,
      phoneNumber,
      role,
      password: hash
    });
    res.json({id: user._id, email: user.email});
  }catch(e){
    console.error(e); res.status(500).json({error:'Server error'});
  }
});

/**
 * @swagger
 * /api/user/signin:
 *   post:
 *     summary: User login
 *     tags: [User Authentication]
 *     description: Authenticate user and receive JWT token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SignInRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthResponse'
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
router.post('/signin', async (req,res)=>{
  try{
    const {email,password} = req.body;
    const user = await User.findOne({email});
    if (!user) return res.status(401).json({error:'Invalid credentials'});
    if (!bcrypt.compareSync(password, user.password)) return res.status(401).json({error:'Invalid credentials'});
    const token = jwt.sign(
      {id: user._id, email: user.email, firstName: user.firstName, lastName: user.lastName, role: user.role},
      process.env.JWT_SECRET || 'dev_jwt_secret_change_me',
      {expiresIn: '8h'}
    );
    res.json({token, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role});
  }catch(e){
    console.error(e); res.status(500).json({error:'Server error'});
  }
});

module.exports = router;
