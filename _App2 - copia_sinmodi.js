var express = require('express');
var fs = require('fs-extra');
var http = require('http');
var exec = require('child_process').exec;
var download = require('download-pdf');
var app = express();
var child;

app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

app.get('/', function (req, res) {
  console.log(console.log(unescape(req.query.direccion)));
  asincrona(req, res);
});

async function asincrona(req, res){
  var descarga = await imprime(req.query.id,req.query.prod,req.query.empr,req.query.suc,res);
  
  res.send('OK');
}

function imprime(id,prod,empr,suc, res){
 //var dir = 'http://150.151.0.11/reports/rwservlet?userid=scr$sl/sl@sucredito+report=PF$CRE$LCLI0100_RES_SCR+destype=CACHE+desformat=PDF+p_id=';
 //var pdf = dir + id;
var dir = 'https://scas05.tarjetasucredito.com.ar/jasperserver/rest_v2/reports/reports/PFCRELCLI0100_RES_SCR_V3_PROD.pdf?P_EMPR0100_ID=' + empr + '&P_NP_HASTA=&P_DM_MOVI=&P_PROD0260_ITEM=&P_NP_DESDE=&P_EMPR0110NSUC=' + suc + '&P_CORR0400_ID=&P_DM_REVI=&P_CORR0100_ID=&P_ID=' + id + '&P_RANGO_HASTA=&P_ORDEN=1&P_CARG0100_ID=&P_RANGO_DESDE=&P_PROC0100_ID=&P_PROC0130_ITEM=&P_PROD0100_ID=' + prod + '&P_DM_SINO=&j_username=sucredito&j_password=N3BNyEx4wY0l';

var pdf = dir;
  var options = {
      //directory: "C:\Users\sjcuello\Desktop\prueba",
      directory: "",
      filename: "ejemplo.pdf"
  };
   
  download(pdf, options, function(err){
      if (err) throw err;
      console.log("Bajo el archivo");
  });

  /*Elimino el archivo*/
  setTimeout(()=>{
  //fs.unlinkSync('UserssjcuelloDesktopprueba/ejemplo2.pdf');
  console.log("Por Imprimir");
  	child = exec('python printPython.py',
	  function (error, stdout, stderr){
		console.log('stdout: '+stdout);
		console.log('stderr: '+stderr);
		if(error !== null){
		  console.log('exec error: ' + error);
		  res.send('Error');
		}
	  });
  }, 10000);
  console.log("Imprimio");
  /*Ejecuta el archivo en Java*/
  
}

app.listen(3000, function () {

});

