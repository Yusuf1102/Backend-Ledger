const {Router} = require("express");
const transactionController = require("../controllers/transaction.controller")
const { authMiddleware } = require("../middleware/auth.middleware");


const transactionRoutes = Router();

/**
 * - POST /api/transactions/
 * - Create a new transaction
 */
transactionRoutes.post('/', authMiddleware.authMiddleware, transactionController.createTransaction);



/** * - POST /api/transactions/system/initial-funds
 *    - Create initial funds transaction from a system user 
 */
transactionRoutes.post('/system/initial-funds', authMiddleware.authSystemUserMiddleware, transactionController.createInitialFunds);


    

module.exports = transactionRoutes