exports.homePage = function(req, res){
    res.send("Welcome to the Home Page")
}


exports.aboutPage =  (req, res) => {
    res.send("Welcome to the About Page")
}

// Terminologies
// exports -> export the singular function
// exports.*functionName* -> *functionName* servers as the name of the function