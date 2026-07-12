//schema is structure,crypto to gen highly secure random tokens
//jsonwebtoken is uesd to check user login or not
//crypto=to rest pass when forgotten
//bcrcypt to hash the password(encryption)
//nodemailer to sent mails (click to reset password sent via mail)
//validator to validate content
//html to plaintext
//cloudinary- cloud related tasks
const mongoose = require("mongoose")
const validator = require("validator")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken")
const crypto = require("crypto")
//const { text } = require("stream/consumers")
//const { kMaxLength } = require("buffer")
//const { type } = require("os")
//const { isLowercase } = require("validator")

//step 2 to create schema

const userschema=new mongoose.Schema(
    { 
       name:{
           type:String,
       required:[true,"please enter your name"] ,
       maxlength:[30,"name cannot exceed 30 characters"]
       },
       email:{
        type:String,
        required:[true,"please enter email"],
        unique:true,
        lowercase:true,
        validate:[validator.isEmail,"Enter valid email"]
        },
        password:{
            type:String,
            required:[true,"Enter password"],
            minlength:8,
            select:false
        },
        passwordConfirm:{
            type:String,
            required:[true,"confirm password"],
            validate:{
                validator:function(e1){
                    return e1==this.password
                },
                message: "Passwords are not same"
                }
            },
              phoneNumber:{
                type:String,
                required:true,
                match:[/^[0-9]{10}$/,"Enter valid phonenumber"]
              },
              role:{
                type:String,
                enum:["user","admin"],
                default:"user"
              },
              avatar:{
                public_id:String,
                url:String,          //both from cloudinary site
              },
              passwordChangedAt:Date,
              passwordResetToken:String,
              passwordResetExpires:Date
          },
          {timestamps:true}
        );
        //hash passowrd
        //pre("save") -> runs before data is saved
        //ismodify to validate pass chnged or not

        userschema.pre("save",async function() //async make function return promises
    {
      if(!this.isModified("password")) return;  //await wait for promises
      this.password=await bcrypt.hash(this.password,12) // 12->length of pass
      this.passwordConfirm=undefined

    })

    //pass compare at login time

    userschema.methods.correctPassword=async function (candidatePassword,userPassword) //para1 is entered pass param2 => encrypted stored pass
    {
       return await bcrypt.compare(candidatePassword,userPassword)
    }

    //checks whether userpass was chnged after creating JWTtoken
    //if yes old token is invalid and user must login again

    userschema.methods.changedPasswordAfter = function (JWTTimestamp)
    {
        if(this.passwordChangedAt)
        {
            const changedTimestamp=parseInt(
                this.passwordChangedAt.getTime()/1000, 10                              
            )
            return JWTTimestamp<changedTimestamp //created before expiry time return it
        }
        return false; //if never created false returned
    }

    //custom method to generated jwt token
    userschema.methods.getJWTToken=function()
    {
        return jwt.sign(
          {id:this._id},process.env.JWT_SECRET,
         {expiresIn:process.env.JWT_EXPIRES}
        )
    }

    module.exports = mongoose.model("user",userschema)

   