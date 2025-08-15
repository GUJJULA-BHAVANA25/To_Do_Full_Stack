const userSchema = require("../db");

userSchema.post("/signup", function(req, res){
    const email = req.body
    const password = req.body
    const firstName = req.body
    const lastName = req.body

    res.json({
        message: "signup successful"
    })
});

userSchema.post("/signin", function(req, res){

    const email = req.body
    const password = req.body
    
    res.json({
        message: "signin succeded"
    })
});

module.exports = {
    userSchema
}