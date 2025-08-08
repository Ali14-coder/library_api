const express = require ('express')
//Calling in our testController so that w can use its methods
const testController = require('../controllers/testController.js')

//Set up the singleton for the router
const router = express.Router();

//Here we first specify the type (.get for GET request). 
// We then specify which URL it lives at
//We finally tell it which method in the controller will handle the logic
router.get('/healthCheck', testController.healthCheck)
router.post('/greet', testController.greeter)

//Exporting our router (map), so that we can call it in the main program (app.js)
module.exports = router