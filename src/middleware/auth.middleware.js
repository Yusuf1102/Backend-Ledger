const userModel = require('../models/user.model')
const jwt = require('jsonwebtoken')

/**
 * - auth middleware to protect routes
 * - checks for valid JWT token in cookies
 */

async function authMiddleware(req, res, next) {

    // Check for token in cookies or Authorization header
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]

    // If no token, return unauthorized
    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized: No token provided',
            status: 'failed'
        })
    }


    // Verify token and attach user to request
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.userId)

        if (!user) {
            return res.status(401).json({
                message: 'Unauthorized: User not found',
                status: 'failed'
            })
        }
       // Attach user to request object for use in controllers
        req.user = user
        next()
    }catch (error) {
        return res.status(401).json({
            message: 'Unauthorized: Invalid token',
            status: 'failed'
        })
    }
}

async function authSystemUserMiddleware(req, res, next) {

    // Check for token in cookies or Authorization header
    const token = req.cookies.token || req.headers.authorization?.split(' ')[1]

    // If no token, return unauthorized
    if (!token) {
        return res.status(401).json({
            message: 'Unauthorized: No token provided',
            status: 'failed'
        })
    }

    // Verify token and attach user to request
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        const user = await userModel.findById(decoded.userId).select('+isSystemUser')

        if (!user.isSystemUser) {
            return res.status(403).json({
                message: 'Unauthorized: Invalid system user token',
                status: 'failed'
            })
        }

        // Attach user to request object for use in controllers
        req.user = user
        next()
    } catch (error) {
        return res.status(401).json({
            message: 'Unauthorized: Invalid token',
            status: 'failed'
        })
    }
}

module.exports = {
    authMiddleware,
    authSystemUserMiddleware

}