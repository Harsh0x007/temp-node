const http = require('http')

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.end("Welcome to my home Page")
        return
    }
    if (req.url === '/about') {
        res.end("Here come it's a about page")
        return
    }

    res.end(`
        <h1>Oops!</h1>
        <p>We can't see, to find the page you are looling for.</p>
        <a href="/">back Home</a>
        `)
})

server.listen(5000)