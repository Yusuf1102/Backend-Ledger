const accountModel = require('../models/account.model')


/**
 * - create account controller
 * - POST /api/accounts
 */ 
async function createAccountController(req, res) {
    // user is attached to req by auth middleware
    const user = req.user;

    // create account for the authenticated user
    const account = await accountModel.create({
        user: user._id,
    })
    res.status(201).json({
       account
    })
}

module.exports = {
    createAccountController
}
