// //to bulid engine
// //import packages
// const express=require("express") //require used to import packages
// //create express application
// const app=express() //client ->app->route->response
// const auth=require("./routes/auth")
// const restaurant=require("./routes/restaurant")
// //import middlware -it is like security
// const cors=require("cors")
// app.use(cors());//enabling cors
// app.use(express.json());//allows server to read request
// app.use("/api/v1/users",auth)
// app.use("/api/v1/eats/stores",restaurant)
// module.exports=app //exports file so that others can use it.. module means file

const express = require("express");
const app = express();

const path = require("path");
const cookieParser = require("cookie-parser");
const fileUpload = require("express-fileupload");
const cors = require("cors");

const errorMiddleware = require("./middlewares/errors");

// Routes
const foodRouter = require("./routes/foodItem");
const restaurant = require("./routes/restaurant");
const menuRouter = require("./routes/menu");
const order = require("./routes/order");
const auth = require("./routes/auth");
const payment = require("./routes/payment");
const cart = require("./routes/cart");
const ErrorHandler = require("./utils/errorHandler");
const aiRoutes = require("./routes/ai.routes");
// Middlewares
app.use(cors());
app.use(cookieParser());
app.use(
    fileUpload({
        useTempFiles: true,
        limits: {
            fileSize: 50 * 1024 * 1024, // 50 MB
        },
    })
);

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));

// Routes
app.use("/api/v1/eats", foodRouter);
app.use("/api/v1/eats/menus", menuRouter);
app.use("/api/v1/eats/stores", restaurant);
app.use("/api/v1/eats/orders", order);
app.use("/api/v1/users", auth);
app.use("/api/v1", payment);
app.use("/api/v1/eats/cart", cart);
app.use("/api/v1/ai", aiRoutes);

// View Engine
app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views"));

// 404 Handler
app.use((req, res, next) => {
  next(new ErrorHandler(`Route ${req.originalUrl} not found`, 404));
});


// Global Error Handler
app.use(errorMiddleware);

module.exports = app;