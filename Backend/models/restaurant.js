const mongoose=require("mongoose")
const restaurantschema=new mongoose.Schema(
    {
        name:{
            type:String,
            required:[true,"please Enter restaurant name"],
            trim:true,
            maxLength:[100,"Restaurant name cannot exceed 100 characters"]
        },
        isVeg:{
           type:Boolean,
           default:false
        },
        address:{
            type:String,
            required:[true,"Please Provide Address"]
        },
        ratings:{
           type:Number,
           default:0
        },
        numOfReviews:{
            type:Number,
            default:0
        },
        location:{
            type:{
                type:String,
                enum:["Point"],
                required:true,
            },
            coordinates:{
                type:[Number],
                required:true
            }
        },
       reviews:[
        {
            name:{
                type:String,
                required:true,
            },
            rating:{
                type:Number,
                required:true
            },
            Comment:{
                type:String,
                required:true
            }
        }
       ],
       images:[
        {
            public_id:{
                type:String,
                required:true
            },
            url:{
                type:String,
                required:true
            }
        }
       ],
        createdAt:{
            type:Date,
            default:Date.now
        }
    }
)
restaurantschema.index({location:"2dsphere"});//2d sphere finds restaurant near us
restaurantschema.index({address:"text"})  //text based match search by typing part of address not exact one
module.exports=mongoose.model("Restaurant",restaurantschema)