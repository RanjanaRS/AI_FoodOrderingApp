const catchAsyncErrors = require("../middlewares/catchAsyncErrors")  ///for error prevention
 
const dotenv=require("dotenv")     //=>to load environment variables
dotenv.config({path:"./config/config.env"})       //to load variables from config from path given 
const stripe=require("stripe")(process.env.STRIPE_SECRET_KEY)  // to initailize stripe account
//console.log("KEY",process.env.STRIPE_SECRET_KEY)   =>for checking purpose

//process payemnt api

exports.processPayment=catchAsyncErrors(async(req,res,next)=>
{
    console.log(req.body)   //to view the cart items sent by front end
    //create stripe checkout session   
//=>checkout session    builtin methods
 
    const session=await stripe.checkout.sessions.create({
        customer_email:req.user.email,
        phone_number_collection:{
            enabled:true
        },
        line_items: req.body.items.map((item) => ({
                price_data:{
                    currency:"inr",
                    product_data:{
                        name:item.foodItem.name,
                        images:[item.foodItem.images[0].url],
                    },
                        //rs 100 becomes 10000paise in stripe
                        unit_amount : item.foodItem.price * 100
                },
                quantity:item.quantity
            })),
            mode:"payment",             //builtin methids from stripe package
            shipping_address_collection:{
                allowed_countries:["US","IN"]
            },
            shipping_options:[
                {
                    shipping_rate_data:{
                        display_name:"Delivery Charges",
                        type:"fixed_amount",
                        fixed_amount:{
                            amount:5500  ,///amount in paise(5500=>inr)==55/-
                            currency:"inr"
                        },
                        delivery_estimate:{
                                minimum:{
                                    unit:"hour",
                                    value:1
                                },
                                maximum:{
                                    unit:"hour",
                                    value:2
                                }
                        }
                    }
                }
            ],
            success_url:`${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,     
            cancel_url:`${process.env.FRONTEND_URL}/cart`  //when cancelled it goes back to cart page
    });
    res.status(200).json({url:session.url})
})

//send stripe api key

exports.sendStripeApi=catchAsyncErrors(async(req,res,next)=>
{
    res.status(200).json({
        StripeApiKey:process.env.STRIPT_API_KEY
    })
})