const cookieParser = require('cookie-parser');
const express = require('express');
const app = express();

const path = require('path');
const expressSession = require ("express-session");
const flash = require ("connect-flash");


const db = require('./config/mongoose-connection');
// const ownerRouter = require('./routes/owner-Router');
const usersRouter = require('./routes/users-Router');
// const productRouter = require('./routes/product-Router');
// const { availableParallelism } = require('os');
const indexRouter= require ('./routes/indexRouter');


require("dotenv").config();


// Body parsers
app.use(express.json());  
app.use(express.urlencoded({ extended: true }));

app.use(expressSession ({resave: false,
    saveUninitialized: false,
    secret: process.env.EXPRESS_SESSION_SECRET,
}));

app.use(flash());



// Cookie parser
app.use(cookieParser());

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.get("/", (req, res) => {
    res.render("index");
});

// Routes
app.use('/', indexRouter);
app.use('/users', usersRouter);
// app.use('/product', productRouter);
// app.use('/owner', ownerRouter);





// Start server
app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
