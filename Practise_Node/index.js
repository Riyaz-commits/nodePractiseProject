    import express from "express";
    const app = express();
    const port = 3000;

    app.listen(3000,()=>{

        console.log(`node Port running on  ${port}`)

     

    })
    app.get("/",(req,res)=>
    {
        res.send("<h1> Hello  Shaik ! Glad it is your First API </h1>")

        console.log(req.rawHeaders)
    })


    app.get("/about",(req,res)=>
        {
            res.send("<h1> You can read about me.. Email me to skriyazbasha911@gmail.com for information </h1>")
    
            console.log(req.rawHeaders)
        })

        app.post("/register",(req,res)=>{
            res.sendStatus(200)
            res.send("<h2>Request Received, Our team will be working on it </h2>")
        })

        app.post("/register/user",(req,res)=>{
            res.sendStatus(201)
        })

        app.delete("/user/case",(req,res)=>{
            res.sendStatus(204)
        })