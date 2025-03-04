let express=require("express");
require("dotenv").config();

let app=express();

app.set("view engine","ejs");
app.use(express.static("public"));

let port = process.env.PORT || 9000


app.get("/",(_,res)=>{
    res.render("index")
})

app.listen(port,()=>{
    console.log("server is on")
})