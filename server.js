// Importar el modulo HTTP
const http = require('http');
const fs = require('fs').promises;
//Definir el puerto en que se ejecutara el servidor
const PORT = 3000;

const servidor = http.createServer((req, res) => {
  // Lectura asincrona: No bloquea el evento Loop
  fs.readFile('./index.html', 'utf8')
    .then(
        data =>
        {console.log('Ejecucion con exito. ', );}

    )
    .catch(
        err =>
        {
            console.log('Error en el archivo', err);
        }
    );
 }); 



servidor.listen(PORT, () => {
    console.log(`El servidor esta corriendo en el puerto ${PORT}`);
});