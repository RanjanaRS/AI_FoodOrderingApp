const mongoose=require("mongoose")
const connectdatabase= ()=>
{
    mongoose.connect(process.env.DB_URI).then((con)=>
    {
        console.log(`Mongo db connected with HOST:${con.connection.host}`)
    })
}
module.exports=connectdatabase