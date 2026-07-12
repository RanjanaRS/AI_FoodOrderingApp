const mongoose=require("mongoose")

//this defines structure and validation rules for food item documents

const foodSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Please Enter Fooditem name"],
        trim:true,   //to remove whitespaces
        maxLength:[100,"FoodItem name cannot exceed 100 charcters"]
    },
    price:{
        type:Number,
        required:[true,"Please Enter Price"],
       maxLength:[5,"Price  cannot exceed 5 charcters"],
       default:0.0
    },
    description:{
      type:String,
      required:[true,"Please Enter Description"]
    },
    ratings:{
      type:Number,
       default:0
    },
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
    menu:{
        type:mongoose.Schema.Types.ObjectId,
         ref:"Menu"   //link to Menu to get menu details   
    },
    stock:{
        type:Number,
        required:[true,"Please Enter fooditem stock"],
        maxLength:[5,"foodItems stock do not exceed 5 characters"],
        default:0,
    },
    restaurant:{
       type:mongoose.Schema.Types.ObjectId,
       ref:"Restaurant"
    },
    numOfReviews:{
        type:Number,
        default:0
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
    createdAt:{
        type:Date,
        default:Date.now()
    }
})
module.exports=mongoose.model("FoodItem",foodSchema)

//fooditem chngs to fooditems(becomes plural)