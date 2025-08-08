//calling in express to be used thorughout the application
const express = require('express'); //telling system that we require a specific import
require ('dotenv').config();

//calling in in our router
const testRoutes = require('./routes/testRoutes.js')


const app = express(); //this sets up express with the default parameters

//calling in express.json middleware, so that our app can handle json
app.use(express.json());

//used fofr deubgging purposes
//log every response
//the logger will look at the request, generate a response, then handle the next incoming request
app.use((req, res, next) => {
    //print out to the console (terminal) what type of method and prints out which endpoint that request was made from
    console.log(`${req.method} ${req.url}`)
    //prepare to handle the next incoming request
    next();
})

//first we version our api (v1) so htat breaking changes can live on a new version
//then we specify an area that we want the routes to live in (in this case /test)
//finally, we point the app to where our routes live
app.use('/v1/test', testRoutes) //this means that as soon as a request with this signature comes in, go look wihtin the testroutes file to determine whether it exists

const port = process.env.API_PORT || 3000

//starting the server
//tells teh API to start listening on a port we provide (which will eventually move to a .env file)
app.listen(port, () =>{
    console.log(`The API is now listening on port ${port}.`)
}) //3000 is the port that we want our program to listen on