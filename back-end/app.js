const express = require('express');
const app = express();
const db = require("./config/mongoose-connection");
const userModel = require("./models/user");
const postModel = require("./models/post");
const cookieParser = require('cookie-parser');
const upload = require('./config/multerconfig');
const bcrypt = require('bcrypt');
const jwt = require("jsonwebtoken");
const path = require('path');
const flash = require("connect-flash");

const PORT = process.env.PORT || 3000;


app.set("view engine","ejs");
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(cookieParser());
app.use(express.static(path.join(__dirname,"public")));

const session = require("express-session");

app.use(session({
    secret: process.env.JWT_KEY,
    resave: false,
    saveUninitialized: true
}));

app.use(flash());

app.get('/',(req,res)=>{
    res.render("index",{ error: req.flash("error") , success: req.flash("success") });
});

app.get('/profile/upload',isLoggedIn,(req,res)=>{
    res.render("test");
});

app.post('/upload',isLoggedIn,upload.single("image"),async (req,res)=>{
    try{
    let user = await userModel.findOne({email:req.user.email});
    user.profilepic = req.file.filename;
    await user.save()
    res.redirect("/profile");
    } catch (err){
            res.redirect("/profile");
    }
});

app.get('/login',(req,res)=>{
    res.render("login",{ message: req.flash("message")});
});

app.get('/profile',isLoggedIn,async (req,res)=>{
    let user = await userModel.findOne({email:req.user.email}).populate("posts");
    res.render("profile",{user});
});


app.get('/like/:id',isLoggedIn,async (req,res)=>{
    let post = await postModel.findOne({_id:req.params.id}).populate("user");

    if(post.likes.indexOf(req.user.userid) == -1){
        post.likes.push(req.user.userid);
    }
    else{
        post.likes.splice(post.likes.indexOf(req.user.userid), 1);
    }
    /*console.log(req.user);*/
    await post.save();
    res.redirect("/profile");
});


app.get('/delete/:id',isLoggedIn,async (req,res)=>{
    let post = await postModel.findOneAndDelete({_id:req.params.id});
    res.redirect("/profile");
});

app.get('/edit/:id',isLoggedIn, async (req,res)=>{
    let post = await postModel.findById(req.params.id);

    res.render("edit", { post });
});

app.post('/update/:id',isLoggedIn,async (req,res)=>{
    let post = await postModel.findOneAndUpdate({_id:req.params.id},{content: req.body.content})
    res.redirect("/profile",);
});

app.post('/post',isLoggedIn,async (req,res)=>{
    let user = await userModel.findOne({email:req.user.email})
    let{content}=req.body

    let post = await postModel.create({
        user:user._id,
        content
    });
    user.posts.push(post._id);
    await user.save();
    res.redirect("/profile");
});

app.post('/register', async (req,res)=>{
    let{email,password,username,name,age} = req.body;

    let user = await userModel.findOne({email});
    if(user) {
        req.flash("error","user already registered");
        return res.redirect("/");
    }
    bcrypt.genSalt(10, (err,salt)=>{
        bcrypt.hash(password,salt, async (err,hash)=>{
            let user = await userModel.create({
                username,
                name,
                age,
                password:hash,
                email

            });
            let token = jwt.sign({email:email,userid:user._id},process.env.JWT_KEY);
            res.cookie("token",token);
            req.flash("success","Account created successfully");
            res.redirect("/");
        })
    })
});

app.post('/login', async (req, res) => {
    try {
        let { email, password } = req.body;

        let user = await userModel.findOne({ email });

        if (!user) {
            req.flash("message", "Invalid email or password");
            return res.redirect("/login");
        }

        bcrypt.compare(password, user.password, function (err, result) {
            if (err) {
                req.flash("message", "Something went wrong");
                return res.redirect("/login");
            }

            if (result) {
                let token = jwt.sign({ email: user.email, userid: user._id },process.env.JWT_KEY);

                res.cookie("token", token,{
                    httpOnly: true, 
                    sameSite: "none"
                });

                return res.redirect("/profile");
            } else {
                req.flash("message", "Invalid email or password");
                return res.redirect("/login");
            }
        });

    } catch (error) {
        req.flash("message", "Server error");
        return res.redirect("/login");
    }
});

app.get('/logout',(req,res)=>{
    res.cookie("token","");
    res.redirect("/login");
});

function isLoggedIn(req, res, next) {
    try {
        if (!req.cookies.token) {
            return res.redirect("/login");
        }

        let data = jwt.verify(req.cookies.token, process.env.JWT_KEY);
        req.user = data;
        next();

    } catch (err) {
        return res.redirect("/login");
    }
}

app.listen(PORT, () => {
  console.log(`it is running ${PORT}`);
});