const express = require('express')
const cookieParser = require('cookie-parser')

/**
 *  
 * - Routes required
 */
const authRouter = require('./routes/auth.routes')  
const accountRouter = require('./routes/account.routes')
const transactionRoutes = require('./routes/transaction.routes')

const app = express()

/**
 * Middlewares
 */
app.use(express.json())
app.use(cookieParser())

/**
 * - Use Routes
 * - /api/auth for authentication related routes
 * - /api/accounts for account management routes
 */
app.use('/api/auth', authRouter)
app.use('/api/accounts', accountRouter)
app.use('/api/transactions', transactionRoutes)

/**
 * 
 */

module.exports = app