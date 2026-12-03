const User = require("../models/user.js")

module.exports.renderSignupForm = (req, res)=>{
    res.render("user/signup.ejs");
};

module.exports.signup = async(req, res, next)=>{
    try{
        let{username, email, password} = req.body;
        const newUser = new User({ email, username})
        const registeredUser = await User.register(newUser, password);
        console.log(registeredUser);
        req.login(registeredUser, (err)=>{
            if(err){
                next(err);
            }
             req.flash("success", "Welcome to StayCasa!!");
            res.redirect("/listings");
        })
    }
    catch(e){
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.renderLoginForm = (req, res)=>{
    res.render("user/login.ejs");
};

module.exports.login = async(req, res)=>{
        req.flash("success", "Welcome back to StayCasa!");
        const redirectUrl = res.locals.redirectUrl || req.session.redirectUrl || "/listings";
        delete req.session.redirectUrl;
        res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next)=>{
    req.logOut((err)=>{
        if(err){
           return next(err);
        }
        req.flash("success", "you are Logged out!");
        res.redirect("/listings");
    })
};