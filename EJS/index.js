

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

// app.get("/", (req, res) => {

//    number= today.getDay()
//     //checkHolidayOrNot(number)
//     // console.log(__dirname + "/public/index.html");
//     // res.sendFile(__dirname + "/public/index.html");

// })
app.get("/", (req, res) => {

    number= today.getDay()
   //  checkHolidayOrNot(number)
     // console.log(__dirname + "/public/index.html");
     // res.sendFile(__dirname + "/public/index.html");
     if(today.getDay>0 && today.getDay<=5){
 res.render("index.ejs",
{
    dayType: "This is a weekday",
    advice: " Work Hard , Work Smart for your Family"
});
 
}

else{
    res.render("index.ejs",
        {
            dayType: "This is a Weekend",
            advice: " Enjoy your time with family . Make the time more rememberable"
        });  
}

})


// function checkHolidayOrNot(res, number) {


//     switch (number) {
//         case 0:
//         case 6:
//             {
//                 res.rend(__dirname + "/public/index.html");
//             }
//             break;
//         case 1:
//         case 2:
//         case 3:
//         case 4:
//         case 5:
//             {
//                 res.sendFile(__dirname + "/public/index.html");
//             }
//             break;

//             default:
                

//     }



//}