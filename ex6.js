const express = require('express');

const app = express();
const port = 3000;

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// GET request -> show survey form
app.get('/', (req, res) => {
res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Customer Survey</title>

<style>

body{
font-family: Arial, sans-serif;
background: linear-gradient(135deg,#74ebd5,#9face6);
display:flex;
justify-content:center;
align-items:center;
height:100vh;
margin:0;
}

.container{
background:white;
padding:30px;
width:350px;
border-radius:10px;
box-shadow:0 0 10px rgba(0,0,0,0.2);
}

h2{
text-align:center;
margin-bottom:20px;
}

label{
font-weight:bold;
}

input, select, textarea{
width:100%;
padding:8px;
margin-top:5px;
margin-bottom:15px;
border-radius:5px;
border:1px solid #ccc;
}

button{
width:100%;
padding:10px;
background:#007BFF;
color:white;
border:none;
border-radius:5px;
font-size:16px;
cursor:pointer;
}

button:hover{
background:#0056b3;
}

</style>
</head>

<body>

<div class="container">

<h2>Customer Survey Form</h2>

<form method="POST" action="/submit">

<label>Name</label>
<input type="text" name="name" required>

<label>Email</label>
<input type="email" name="email" required>

<label>Rate our Service</label>
<select name="rating" required>
<option value="">Select Rating</option>
<option>Excellent</option>
<option>Good</option>
<option>Average</option>
<option>Poor</option>
</select>

<label>Feedback</label>
<textarea name="feedback" rows="4"></textarea>

<button type="submit">Submit Survey</button>

</form>

</div>

</body>
</html>
`);
});


// POST request -> receive form data
app.post('/submit', (req, res) => {

const { name, email, rating, feedback } = req.body;

res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Survey Result</title>

<style>
body{
font-family:Arial;
background:#f4f4f4;
display:flex;
justify-content:center;
align-items:center;
height:100vh;
margin:0;
}

.result{
background:white;
padding:30px;
border-radius:10px;
box-shadow:0 0 10px rgba(0,0,0,0.2);
width:350px;
text-align:center;
}

a{
display:block;
margin-top:15px;
color:blue;
text-decoration:none;
}

</style>

</head>

<body>

<div class="result">

<h2>Thank You for Your Feedback!</h2>

<p><b>Name:</b> ${name}</p>
<p><b>Email:</b> ${email}</p>
<p><b>Rating:</b> ${rating}</p>
<p><b>Feedback:</b> ${feedback || "No feedback provided"}</p>

<a href="/">Submit Another Response</a>

</div>

</body>
</html>
`);
});


// Start server
app.listen(port, () => {
console.log("Server running at http://localhost:3000");
});
