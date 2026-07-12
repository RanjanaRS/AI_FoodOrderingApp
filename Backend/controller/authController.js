// //logic file
// //import required packages,files
// Logic File

const User = require("../models/user");
const ErrorHandler = require("../utils/errorHandler");
const catchAsyncErrors = require("../middlewares/catchAsyncErrors");
const sendToken = require("../utils/sendToken");
const cloudinary = require("../config/cloudinary");

const jwt = require("jsonwebtoken");
const { promisify } = require("util");
const crypto = require("crypto");

// ==========================
// SIGNUP
// ==========================


exports.signup = catchAsyncErrors(async (req, res, next) => {
  try {
    console.log("STEP 1");

    const { name, email, password, passwordConfirm, phoneNumber } = req.body;

    console.log("STEP 2");

    let avatar = {
      public_id: "default",
      url: "/images/images.png",
    };

    console.log("STEP 3");

    const users = await User.create({
      name,
      email,
      password,
      passwordConfirm,
      phoneNumber,
      avatar,
    });

    console.log("STEP 4");
    console.log(users);

    sendToken(users, 200, res);

    console.log("STEP 5");
  } catch (err) {
    console.log("ERROR IS:");
    console.log(err);
    next(err);
  }
});

// exports.signup = catchAsyncErrors(async (req, res, next) => {
//   console.log("===== SIGNUP REQUEST =====");
//   console.log(req.body);

//   res.status(200).json({
//     success: true,
//     message: "Signup API reached",
//   });
// }); 
// exports.signup = catchAsyncErrors(async (req, res, next) => {

//     const {
//         name,
//         email,
//         password,
//         passwordConfirm,
//         phoneNumber
//     } = req.body;

//     let avatar = {};

//     // Default avatar
//     if (!req.body.avatar || req.body.avatar === "/images/images.png") {

//         avatar = {
//             public_id: "default",
//             url: "/images/images.png",
//         };

//     } else {

//         const result = await cloudinary.uploader.upload(req.body.avatar, {
//             folder: "avatars",
//             width: 150,
//             crop: "scale",
//         });

//         avatar = {
//             public_id: result.public_id,
//             url: result.secure_url,
//         };
//     }

//     const newUser = await User.create({
//         name,
//         email,
//         password,
//         passwordConfirm,
//         phoneNumber,
//         avatar,
//     });

//     sendToken(newUser, 200, res);

// });

// ==========================
// LOGIN
// ==========================
exports.login = catchAsyncErrors(async (req, res, next) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return next(
            new ErrorHandler("Please Enter Email and Password", 400)
        );
    }

    const existingUser = await User.findOne({ email }).select("+password");

    if (!existingUser) {
        return next(
            new ErrorHandler("Invalid Email or Password", 401)
        );
    }

    const isPasswordMatched = await existingUser.correctPassword(
        password,
        existingUser.password
    );

    if (!isPasswordMatched) {
        return next(
            new ErrorHandler("Invalid Email or Password", 401)
        );
    }
    console.log("Logged in user:", existingUser);
console.log("Role:", existingUser.role);


    sendToken(existingUser, 200, res);

});

// ==========================
// PROTECT ROUTE
// ==========================
exports.protect = catchAsyncErrors(async (req, res, next) => {

    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    } else if (req.cookies.jwt) {
        token = req.cookies.jwt;
    }

    if (!token) {
        return next(
            new ErrorHandler(
                "You are not logged in! Please log in to get access.",
                401
            )
        );
    }

    const decoded = await promisify(jwt.verify)(
        token,
        process.env.JWT_SECRET
    );

    const currentUser = await User.findById(decoded.id);

    if (!currentUser) {
        return next(
            new ErrorHandler(
                "User no longer exists. Please login again.",
                401
            )
        );
    }

    if (currentUser.changedPasswordAfter(decoded.iat)) {
        return next(
            new ErrorHandler(
                "User recently changed password. Please login again.",
                401
            )
        );
    }

    req.user = currentUser;

    next();

});

// ==========================
// GET PROFILE
// ==========================
exports.getUserProfile = catchAsyncErrors(async (req, res, next) => {

    const user = await User.findById(req.user.id);

    res.status(200).json({
        success: true,
        user,
    });

});

// ==========================
// UPDATE PASSWORD
// ==========================
exports.updatePassword = catchAsyncErrors(async (req, res, next) => {

    const {
        oldPassword,
        newPassword,
        newPasswordConfirm,
    } = req.body;

    const user = await User.findById(req.user.id).select("+password");

    const isMatched = await user.correctPassword(
        oldPassword,
        user.password
    );

    if (!isMatched) {
        return next(
            new ErrorHandler("Old password is incorrect", 400)
        );
    }

    user.password = newPassword;
    user.passwordConfirm = newPasswordConfirm;

    await user.save();

    res.status(200).json({
        success: true,
        message: "Password updated successfully",
    });

});

// ==========================
// UPDATE PROFILE
// ==========================
exports.updateProfile = catchAsyncErrors(async (req, res, next) => {

    const newUserData = {
        name: req.body.name,
        email: req.body.email,
    };

    if (req.body.avatar && req.body.avatar !== "") {

        const user = await User.findById(req.user.id);

        if (user.avatar.public_id !== "default") {
            await cloudinary.uploader.destroy(user.avatar.public_id);
        }

        const result = await cloudinary.uploader.upload(req.body.avatar, {
            folder: "avatars",
            width: 150,
            crop: "scale",
        });

        newUserData.avatar = {
            public_id: result.public_id,
            url: result.secure_url,
        };
    }

    await User.findByIdAndUpdate(req.user.id, newUserData, {
        new: true,
        runValidators: true,
    });

    res.status(200).json({
        success: true,
    });

});

// ==========================
// RESET PASSWORD
// ==========================
exports.resetPassword = catchAsyncErrors(async (req, res, next) => {

    const hashedToken = crypto
        .createHash("sha256")
        .update(req.params.token)
        .digest("hex");

    const user = await User.findOne({
        passwordResetToken: hashedToken,
        passwordResetExpires: { $gt: Date.now() },
    });

    if (!user) {
        return next(
            new ErrorHandler(
                "Token is invalid or has expired",
                400
            )
        );
    }

    user.password = req.body.password;
    user.passwordConfirm = req.body.passwordConfirm;

    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    await user.save();

    sendToken(user, 200, res);

});

// ==========================
// LOGOUT
// ==========================
exports.logout = catchAsyncErrors(async (req, res, next) => {

    res.cookie("jwt", null, {
        expires: new Date(Date.now()),
        httpOnly: true,
    });

    res.status(200).json({
        success: true,
        message: "Logged out",
    });

});



















// const user=require("../models/user")
// const errorhandler=require("../utils/errorHandler")
// //const catchasyncerrors=require("../middlewares/catchAsyncErrors")
// const sendtoken=require("../utils/sendToken")
// const cloudinary=require("../config/cloudinary") //for avatar
// const catchAsyncErrors = require("../middlewares/catchAsyncErrors")
// const ErrorHandler = require("../utils/errorHandler")
// //const user = require("../models/user")

// //signup ->to extract user data

// exports.signup=catchAsyncErrors(async(req,res,next)=>
// {
//     const {name,email,password,passwordConfirm,phoneNumber}=req.body;
//     let avatar={}
//     //if avatar not proivided

//     if(!req.body.avatar || req.body.avatar=="/images/images.png")
//     {
//         avatar={
//             public_id:"default",
//             url:"/images/images.png"
//         }
//     }
//     else
//     {
//        const result = await cloudinary.uploader.upload(req.body.avatar, {
//     folder: "avatars",
//     width: 150,
//     crop: "scale",
//     });
//         avatar={
//             public_id:result.public_id,
//             url:result.url
//         }
//     }
//     const users=await user.create(
//         {
//           name,
//           email,
//           password,
//           passwordConfirm,
//           phoneNumber,
//           avatar  
//         });
//         console.log(sendtoken);
//         sendtoken(users,200,res)
// })

// //login=>email & pass crosschecking ,400 status code of http

// exports.login=catchAsyncErrors(async(req,res,next)=>
// {
//     const{email,password}=req.body 
//      if(!email ||!password){
//        return next(new ErrorHandler("Please Enter Email and Password",400))
//      }
//      const User=await user.findOne({email}).select("+password")
//      if(!User){
//         return next(new ErrorHandler("Invalid Email or Password",401))
//      }

//      // pass match is  checked btwn user entered pass and pass stored in db

//      const isPasswordMatched=await User.correctPassword(password,User.password)
//      if(!isPasswordMatched){
//         return next(new ErrorHandler("Invalid Email or Password",401))
//      }
//      sendtoken(User,200,res)
// })

// //update...............

// // Protect Route
// exports.protect = catchAsyncErrors(async (req, res, next) => {

//   let token;

//   if (
//     req.headers.authorization &&
//     req.headers.authorization.startsWith("Bearer")
//   ) {
//     token = req.headers.authorization.split(" ")[1];
//   } 
//   else if (req.cookies.jwt) {
//     token = req.cookies.jwt;
//   }

//   if (!token) {
//     return next(
//       new ErrorHandler(
//         "You are not logged in! Please log in to get access.",
//         401
//       )
//     );
//   }

//   const decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);

//   const currentUser = await User.findById(decoded.id);

// if (!currentUser) {
//   return next(
//     new ErrorHandler(
//       "User no longer exists. Please login again.",
//       401
//     )
//   );
// }

//   if (currentUser.changedPasswordAfter(decoded.iat)) {

//     return next(
//       new ErrorHandler(
//         "User recently changed password ! please log in again.",
//         404
//       )
//     );
//   }

//   req.user = currentUser;

//   next();
// });


// // Get profile
// exports.getUserProfile = catchAsyncErrors(async (req, res, next) => {

//   const user = await User.findById(req.user.id);

//   res.status(200).json({
//     success: true,
//     user,
//   });

// });


// // Update Password
// exports.updatePassword = catchAsyncErrors(async (req, res, next) => {

//   const { oldPassword, newPassword, newPasswordConfirm } = req.body;

//   const user = await User.findById(req.user.id).select("+password");

//   const isMatched = await user.correctPassword(oldPassword, user.password);

//   if (!isMatched) {
//     return next(new ErrorHandler("Old password is incorrect", 400));
//   }

//   user.password = newPassword;
//   user.passwordConfirm = newPasswordConfirm;

//   await user.save();

//   res.status(200).json({
//     success: true,
//     message: "Password updated successfully",
//   });

// });


// // Update Profile
// exports.updateProfile = catchAsyncErrors(async (req, res, next) => {

//   const newUserData = {
//     name: req.body.name,
//     email: req.body.email,
//   };

//   if (req.body.avatar !== "") {

//     const user = await User.findById(req.user.id);

//     const image_id = user.avatar.public_id;

//     await cloudinary.uploader.destroy(image_id);

//     const result = await cloudinary.uploader.upload(req.body.avatar, {
//       folder: "avatars",
//       width: 150,
//       crop: "scale",
//     });

//     newUserData.avatar = {
//       public_id: result.public_id,
//       url: result.secure_url,
//     };
//   }

//   await User.findByIdAndUpdate(req.user.id, newUserData, {
//     new: true,
//     runValidators: true,
//   });

//   res.status(200).json({
//     success: true,
//   });

// });


// // Forgot Password
// exports.forgotPassword = catchAsyncErrors(async (req, res, next) => {

//   const user = await User.findOne({ email: req.body.email });

//   if (!user) {
//     return next(new ErrorHandler("There is no user with email address .", 404));
//   }

//   const resetToken = user.createPasswordResetToken();

//   await user.save({ validateBeforeSave: false });

//   try {

//     const resetURL = `${process.env.FRONTEND_URL}/users/resetPassword/${resetToken}`;

//     await new Email(user, resetURL).sendPasswordReset();

//     res.status(200).json({
//       status: "success",
//       message: "Token sent to email!",
//     });

//   } catch (err) {

//     user.passwordResetToken = undefined;
//     user.passwordResetExpires = undefined;

//     await user.save({ validateBeforeSave: false });

//     return next(
//       new ErrorHandler(
//         "There was an error sending the email, try again later!",
//         500
//       )
//     );
//   }

// });


// // Reset Password
// exports.resetPassword = catchAsyncErrors(async (req, res, next) => {

//   const hashedToken = crypto
//     .createHash("sha256")
//     .update(req.params.token)
//     .digest("hex");

//   const user = await User.findOne({

//     passwordResetToken: hashedToken,
//     passwordResetExpires: { $gt: Date.now() },

//   });

//   if (!user) {
//     return next(new ErrorHandler("Token is invalid or has expired", 400));
//   }

//   user.password = req.body.password;
//   user.passwordConfirm = req.body.passwordConfirm;

//   user.passwordResetToken = undefined;
//   user.passwordResetExpires = undefined;

//   await user.save();

//   sendToken(user, 200, res);

// });


// // Logout
// exports.logout = catchAsyncErrors(async (req, res, next) => {

//   res.cookie("jwt", null, {
//     expires: new Date(Date.now()),
//     httpOnly: true,
//   });

//   res.status(200).json({
//     success: true,
//     message: "Logged out",
//   });

// });



