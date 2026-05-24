const http = require('http');
const server = http.createServer((req, res) => {
    if(req.url == '/')(
        res.end("Welcome to the Home Page")
    )
    if(req.url == 'about')(
        res.end("Welcome to the About Page")
    )
    
  res.end(`
    <h1> opps!<h1>
    <p> we cant seem to find the page you are looking for</p>
    <a href="/">back home</a>
    `)
    
})

server.listen(5050);
