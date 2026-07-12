const mongoose=require("mongoose");
const restaurant = require("./restaurant");
const menuSchema=new mongoose.Schema({
   menu:[
    {
        category:{
            type:String },
        items:[
            {
                type:mongoose.Schema.Types.ObjectId,
                ref:"FoodItem"
            }
        ]
    }
   ],
   restaurant:{
      type:mongoose.Schema.Types.ObjectId,
      ref:"Restaurant"
   },
},
   {
     toJSON:{virtuals:true},    //converts doc ument to json and jsobject
     toObject:{virtuals:true}
   }
)

menu=mongoose.model("Menu",menuSchema);
module.exports=menu