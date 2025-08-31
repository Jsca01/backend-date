// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint...
app.get("/api/hello", function (req, res) {
  res.json({greeting: 'hello API'});
});

//Comienzo date
app.use("/api/:date(\*)|/api", (req, res) =>{
	let fecha = req.params.date;
	console.log("entrada: ",req.params.date);
	if(fecha === undefined || (!(fecha.includes("-")||fecha.includes(" ")) && !(fecha.length<=15&&fecha))){
		fecha = new Date();
		console.log("nada: ",fecha);
	} else if(fecha.includes("-") || fecha.includes(" ")){
		fecha = new Date(Date.parse(fecha));
		console.log("parse: ",fecha);
	} else if (fecha.length<=15 && fecha) {
		fecha = new Date(Number(fecha));
		console.log("unix: ",fecha);
 	}/*else	{
		fecha = new Date();
		console.log("nada",fecha);
	}*/
 	let utc = fecha.toUTCString();
	if (utc == "Invalid Date" || !fecha){ return res.json({"error":utc})};
	let unix = fecha.getTime();
	return res.json({"unix":unix, "utc":utc});
 	});


// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
