const express = require('express');
const bodyParser = require('body-parser');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", function(req, res){
    res.sendFile(__dirname + "/public/index.html");
});

app.post("/calculate", function(req, res){

    var height = parseFloat(req.body.height);
    var weight = parseFloat(req.body.weight);

    var bmi = weight / (height * height); // exact value

    let category = "";

    if(bmi < 18.5){
        category = "Underweight";
    } 
    else if(bmi < 25){
        category = "Normal Weight";
    } 
    else if(bmi < 30){
        category = "Overweight";
    } 
    else{
        category = "Obese";
    }

    res.send(`
    <html>
    <head>
        <title>BMI Result</title>
        <style>
        body{
            font-family: Arial;
            background: linear-gradient(135deg,#6a11cb,#2575fc);
            height:100vh;
            display:flex;
            justify-content:center;
            align-items:center;
        }

        .card{
            background:white;
            padding:40px;
            border-radius:15px;
            text-align:center;
            box-shadow:0 10px 25px rgba(0,0,0,0.2);
        }

        .bmi{
            font-size:35px;
            font-weight:bold;
            color:#2575fc;
        }

        a{
            display:inline-block;
            margin-top:20px;
            padding:10px 20px;
            background:#2575fc;
            color:white;
            text-decoration:none;
            border-radius:8px;
        }
        </style>
    </head>

    <body>

    <div class="card">
        <h2>Your BMI</h2>
        <div class="bmi">${bmi}</div>
        <p>${category}</p>
        <a href="/">Calculate Again</a>
    </div>

    </body>
    </html>
    `);

});

app.listen(3000, function(){
    console.log("Server running on port 3000");
});