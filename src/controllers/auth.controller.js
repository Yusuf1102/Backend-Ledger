const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken') 
const emailService = require('../services/email.service')

/** 
* - user register controller
* - POST /api/auth/register
*/

async function userRegisterController(req, res) {
    // Extract name, email, and password from request body
    const { name, email, password } = req.body

    // Check if user with the same email already exists
    const isExists = await userModel.findOne({ email })
    if (isExists) {
        return res.status(422).json({ 
            message: 'Email is already registered',
            status: 'failed'
        })
    }

    // Create new user
    const user = await userModel.create({
            name,
            email,
            password
})

    // Generate JWT token for the new user
    const token = jwt.sign({ 
        userId: user._id 
        }, process.env.JWT_SECRET, 
            { expiresIn: '3d' })


    // Set token in HTTP-only cookie
     res.cookie('token', token)

    // Respond with user data and token
    res.status(201).json({
        user:{
            _id: user._id,
            name: user.name,
            email: user.email   
        },
        
        message: 'User registered successfully',
        status: 'success',
        token
    })
    // Send registration email to the user
     await emailService.sendRegistrationEmail(user.email, user.name) 
}

/**
 * - user login controller
 * - POST /api/auth/login
 */

async function userLoginController(req, res) {
    // Extract email and password from request body
    const { email, password } = req.body

    // Find user by email and include password field for verification
    const user = await userModel.findOne({ email }).select('+password')

    // If user not found, return unauthorized
    if (!user) {
        return res.status(401).json({
            message: 'Invalid email or password',
            status: 'failed'
        })
    }

    // Compare provided password with hashed password in database
    const isValidPassword = await user.comparePassword(password)

    // If password is invalid, return unauthorized
    if (!isValidPassword) {
        return res.status(401).json({
            message: 'Invalid email or password',
            status: 'failed'
        })
    }
    // Generate JWT token for the authenticated user
    const token = jwt.sign({ userId: user._id },
     process.env.JWT_SECRET, { expiresIn: '3d' })

    // Set token in HTTP-only cookie
    res.cookie('token', token)

    // Respond with user data and token
    res.status(200).json({
        user: {
            _id: user._id,
            name: user.name,
            email: user.email
        },
        message: 'User logged in successfully',
        status: 'success',
        token
    })
}

// Export controllers for use in routes
module.exports = {
    userRegisterController,
    userLoginController
}

