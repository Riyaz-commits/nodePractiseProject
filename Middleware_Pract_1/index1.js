import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import bodyParser from "body-parser";
import morgan from "morgan";
const __dirname = dirname(fileURLToPath(import.meta.url));

var bandName=''
const app = express();
const port = 3000;
app.use(morgan('tiny'))
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }))

app.use(logger);

function logger(req, res, next) {

  console.log("Request Method " + req.method);
  console.log("Request url  " + req.url);
  next()
}

function bandNameGenerator(req, res, next){
  bandName= `${req.body.name}${req.body.street}`
  next();
}
app.use(bandNameGenerator)

app.get("/", (req, res) => {
  console.log(__dirname + "/public/index.html");
  res.sendFile(__dirname + "/public/index.html");
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

app.post("/submit", (req, res) => {
  console.log(req.body.name)
  // console.log(res)
  res.send(`<h2>Request Received, Our team will be working on it </h2>\n ${bandName} `)

  //console.log(req.rawHeaders)
  // console.log(res)
})