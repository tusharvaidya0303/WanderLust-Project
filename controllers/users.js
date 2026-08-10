const User = require("../models/user")

module.exports.renderSignup = (req,res)=>{
    res.render("users/signup.ejs");
}


module.exports.signup = async (req,res)=>{
    try{
        let { username, email, password} = req.body;
    const newUser = new User({email,username});
    const registeredUser = await User.register(newUser,password)
    req.login(registeredUser,(err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","Welcome to WanderLust");
    res.redirect("/listings");
    })
    
    } catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}

module.exports.renderLoginform = (req,res)=>{
    res.render("users/login")
}

module.exports.login = async (req,res) => {
    req.flash("success","Welcome to WanderLust! You are logged in!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    res.redirect(redirectUrl);
}

module.exports.logout = (req,res,next)=>{
     req.logOut((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","you logged out successfully");
        res.redirect("/listings");
     });
    }
