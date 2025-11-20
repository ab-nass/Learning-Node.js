 
 const http = require('http');
 const port = process.env.PORT || 3000;




 const server = http.createServer((req, res) => {
     
    
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html')


    if (req.url == '/junnu') {
        res.statusCode = 200;
        res.end('<h1> This is Abinash</h1> <p> Abinash Loves Junnu</P>' );
        
    }
    else if ( req.url == '/about') {
    res.statusCode = 200;
    res.end('<h1> This is Abinash</h1> <p> hey this is the way to rock the world! </p>');
    }
    else {
        res.statusCode = 404;
        res.end('<h1> Not Found</h1> <p> Go to hell</p>');
    }
 })

 server.listen(port, ()=>{
    console.log(`server is listening on port ${port}`);
    
 });