

import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import morgan from "morgan";
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;
app.use(morgan('tiny'))
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static("public"));

const today = new Date();
let number=''
app.listen(port, () => {
    console.log(`Listening on port ${port}`);
});


app.get("/", (req, res) => {

const data={
    title: "Riyaz Learning EJS Tags",
    seconds: new Date().getSeconds(),
    items:["Sana", "Ayaan","Azra","Sarah","Rayyan"],
    htmlContent: "<strong> These people are the smartest people as of today </strong>"
}
res.render("index.ejs",data)
})

 