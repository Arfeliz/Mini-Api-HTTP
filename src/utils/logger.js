import http, { METHODS } from 'http';


function logger(req,res){
    const {url,method, } = req;

    req.time = new Date(Date.now()).toString();
    console.log(req.method,req.url, req.time);
  };


  export default {logger}
