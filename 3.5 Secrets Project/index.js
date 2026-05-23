//To see how the final website should work, run "node solution.js".
//Make sure you have installed all the dependencies with "npm i".
//The password is ILoveProgramming


import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import morgan from "morgan";
const __dirname = dirname(fileURLToPath(import.meta.url));

var bandName = ''
var userAuthorisation
const app = express();
const port = 3000;
app.use(morgan('tiny'))
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static("public"));

function passWordChecker(req, res, next) {
  let password=  req.body.password;
    if (password == "riyaz") {
        userAuthorisation = true;
       
    }
    next()
}
app.use(passWordChecker)
app.post("/check", (req, res) => {

    if(userAuthorisation)
    {
res.sendFile(__dirname+"/public/secret.html")
    }
    else{
        res.redirect("/")

    }

})

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});

app.get("/", (req, res) => {
    console.log(__dirname + "/public/index.html");
    res.sendFile(__dirname + "/public/index.html");

})