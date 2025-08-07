//calling in express to be used thorughout the application
const express = require('express'); //telling system that we require a specific import

const app = express(); //this sets up express with the default parameters

//used fofr deubgging purposes
//log every response
app.use((request, next) => {
    //print out to the console (terminal) what type of method and prints out which endpoint that request was made from
    console.log(`${req.method} ${req.url}`)
    //prepare to handle the next incoming request
    next();
})

//starting the server
//tells teh API to start listening on a port we provide (which will eventually move to a .env file)
app.listen(3000, () =>{
    console.log(`The API is now listening on port 3000.`)
}) //3000 is the port that we want our program to listen on