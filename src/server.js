import http, { METHODS } from 'http';
import url from 'url';
import os from 'node:os'
import fs from 'fs'
import path from 'path'
import logger from './utils/logger.js';


const PORT= 3000;
const server = http.createServer((req,res)=>{
    const { method, url } = req;
    const parsedUrl = new URL(url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;
    


     if (method === 'GET' && pathname === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end("<h1>Bienvenido a Mini API</h1>");
    logger.logger(req);
    return

  }

    if (method === 'GET' && pathname === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end("<h1>API creada por Arlinton Feliz</h1>");
    logger.logger(req);
    return
  }

  if (method === 'GET' && pathname === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    const fecha = new Date();
    const horas = fecha.getHours();
    const minutos = fecha.getMinutes(); // (0-59)
    const segundos = fecha.getSeconds(); // (0-59)
    const horaActual = `${horas}:${minutos}:${segundos}`;

    const hora = [{'Hora':horaActual}]
    
    res.end(JSON.stringify(hora));
    logger.logger(req);
    return
  }
  
  if (method === 'GET' && pathname === '/users') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    
    const direccion = process.cwd()
    const users = path.join(direccion,'src/data/users.json') 

    const json = fs.readFileSync(users,'utf8')

    res.end(json);
    logger.logger(req);
    return
  }

    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end("<h1>Ruta no encontrada</h1>");
    logger.logger(req);

});



server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);

});
