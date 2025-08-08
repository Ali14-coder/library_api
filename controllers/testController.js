//we declare a new asynchrnous method called "healthCheck". that returns 200 OK when called
const healthCheck = async(req, res) => {
    console.log("Everything is okay :))") //this just prints into the console
    //res.status() expects an http response code. In this case we use 200, which means OK
    //.json then expects data that we will pass back to the calling browser/application 
     res.status(200).json({status: "OK"}) //this prints out in the browser (postman, swggaer etc.) when we call it
};

const greeter = async(req, res) =>{
    //we are going to get input from the response body
    //make usre to call erq body, as that is where the data lies
    //the api is also expecting the body to be in json format
    const username = req.body.username

    //check if null
    if(!username){
        console.log("Please enetr a valid username");
        //return an error if the user did not enter anything into the erquest body
        res.status(418).json({error: "Invalid or missing input"});
    }
    //if all is good, greet the user
    res.status(200).json({greeting: `Heyyyy, ${username}!`})
}


//this exposes the healthCheck method so that other files can see it
//by exporting our methods, we make them accessible in any other file that we call this file in
//think "public", from c#/java0

module.exports = {
    healthCheck,
    greeter
}