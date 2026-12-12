const express = require('express');
const path = require('node:path');
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});
app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body?.weight);
    const height = Number(req.body?.height);
    if (weight <= 0 || height <= 0 || !Number.isFinite(weight) || !Number.isFinite(height)) {
        res.status(400).send('Weight and height must be positive numbers.');
        return;
    }
    const bmi = weight / (height / 100) ** 2;
    let result;
    let resultClass;
    if (bmi < 18.5) {
        result = 'You are underweight.';
        resultClass = 'underweight';
    } else if (bmi >= 18.5 && bmi < 25) {
        result = 'You have a normal weight.';
        resultClass = 'normal'; 
    } else if (bmi >= 25 && bmi < 30) {
        result = 'You are overweight.';
        resultClass = 'overweight';
    } else {
        result = 'You are obese.';
        resultClass = 'obese';
    }
    res.send(`
    <!doctype html>
    <html lang="en">
    <head>
        <meta charset="utf-8">
        <title>BMI Result</title>
        <link rel="stylesheet" href="/style.css">
    </head>
    <body>
        <h1>Your BMI is ${bmi.toFixed(2)}</h1>
        <p class="${resultClass}">${result}</p>
        <a href="/">Back to calculator</a>
    </body>
    </html>
`);
});
app.listen(3000);