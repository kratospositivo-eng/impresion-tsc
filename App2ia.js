var express = require('express');
var http = require('http');
var app = express();

console.log("INICIANDO SERVIDOR NODE");

var usuario = 'sucredito';
var password = 'N3BNyEx4wY0l';

function generarUrl(id, prod, empr, suc) {

    return 'http://150.151.80.67:8080/jasperserver/rest_v2/reports/reports/PFCRELCLI0100_RES_SCR_V3_PROD.pdf?P_EMPR0100_ID='
        + encodeURIComponent(empr)
        + '&P_NP_HASTA=&P_DM_MOVI=&P_PROD0260_ITEM=&P_NP_DESDE=&P_EMPR0110NSUC='
        + encodeURIComponent(suc)
        + '&P_CORR0400_ID=&P_DM_REVI=&P_CORR0100_ID=&P_ID='
        + encodeURIComponent(id)
        + '&P_RANGO_HASTA=&P_ORDEN=1&P_CARG0100_ID=&P_RANGO_DESDE=&P_PROC0100_ID=&P_PROC0130_ITEM=&P_PROD0100_ID='
        + encodeURIComponent(prod)
        + '&P_DM_SINO=&j_username=' + encodeURIComponent(usuario)
        + '&j_password=' + encodeURIComponent(password);
}

app.use(function(req, res, next) {

    console.log("PETICION RECIBIDA:", req.url);

    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Headers",
        "Origin, X-Requested-With, Content-Type, Accept");

    next();
});


// PRUEBA 1: DESCARGA NORMAL
app.get('/', function(req, res) {

    console.log("1 - RECIBI SOLICITUD");

    var id = req.query.id;
    var prod = req.query.prod;
    var empr = req.query.empr;
    var suc = req.query.suc;

    console.log("ID:", id);
    console.log("PRODUCTO:", prod);
    console.log("EMPRESA:", empr);
    console.log("SUCURSAL:", suc);

    var url = generarUrl(id, prod, empr, suc);

    console.log("2 - INICIANDO DESCARGA");

    http.get(url, function(response) {

        console.log("STATUS JASPER:", response.statusCode);
        console.log("CONTENT-TYPE:", response.headers['content-type']);

        var archivo = fs.createWriteStream('ejemplo.pdf');
        var bytes = 0;

        response.on('data', function(chunk) {
            bytes += chunk.length;
        });

        response.pipe(archivo);

        archivo.on('finish', function() {

            archivo.close(function() {

                console.log("BYTES RECIBIDOS:", bytes);

                res.send(
                    "STATUS: " + response.statusCode +
                    " - BYTES: " + bytes +
                    " - CONTENT-TYPE: " + response.headers['content-type']
                );

            });

        });

        response.on('error', function(error) {
            console.log("ERROR RESPUESTA:", error);
            res.status(500).send("Error en respuesta Jasper");
        });

    }).on('error', function(error) {

        console.log("ERROR CONEXION:", error);
        res.status(500).send(error.message);

    });

});


// PRUEBA 2: CONSULTAR JASPER SIN GUARDAR PDF
app.get('/prueba-jasper', function(req, res) {

    console.log("PROBANDO CONEXION DIRECTA A JASPER");

    var url = generarUrl(
        req.query.id,
        req.query.prod,
        req.query.empr,
        req.query.suc
    );

    http.get(url, function(response) {

        console.log("STATUS JASPER:", response.statusCode);
        console.log("CONTENT-TYPE:", response.headers['content-type']);
        console.log("CONTENT-LENGTH:", response.headers['content-length']);

        var bytes = 0;

        response.on('data', function(chunk) {
            bytes += chunk.length;
        });

        response.on('end', function() {

            console.log("BYTES RECIBIDOS:", bytes);

            res.send(
                "STATUS: " + response.statusCode +
                " - BYTES: " + bytes +
                " - CONTENT-TYPE: " + response.headers['content-type']
            );

        });

    }).on('error', function(error) {

        console.log("ERROR HTTP:", error);
        res.status(500).send(error.message);

    });

});


app.listen(3000, function() {

    console.log("SERVIDOR ESCUCHANDO EN PUERTO 3000");

});