:getadmin:getadmin
cd C:\impresion
start /min cmd /C "node App2.js"
timeout /t 15
start chrome "https://servicios.tarjetasucredito.com.ar/ords/f?p=114:1:5612986095106:::::" 
goto :eof