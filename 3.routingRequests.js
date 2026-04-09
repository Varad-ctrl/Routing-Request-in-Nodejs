
const http = require('http');
const fs = require("fs");

const app = http.createServer((req, res) => {
    // if (req.url === '/') {
    //     res.write("<h1>Home Page</h1>")
    //     res.end()
    // } else if (req.url === '/products') {
    //     res.write("<h1>Product Page</h1>")
    //     res.end()
    // } else if (req.url === '/about-us') {
    //     res.write("<h1>About us page</h1>")
    //     res.end()
    // } else {
    //     res.write("<h1>Implementation not done yet</h1>")
    // }

    if (req.url === '/form') {
        res.write("<h1>Login Page:</h1>")
        res.write(`
          <form action="/submit-form" method="POST">
          <label for="name">Name:</label>
          <input type="text" id="name" name="userName" required>
          <br><br>
        
          <label for="email">Email:</label>
          <input type="email" id="email" name="userEmail" required>
          <br><br>
        
          <button type="submit">Submit</button>
          </form>

            `)
        return res.end()
    } else if (req.url === '/redirected') {
        res.write("<h1>Redirected to this page</h1>");
        return res.end();
    }
    else if (req.method === 'POST' && req.url.toLowerCase() === '/submit-form') {
        res.statusCode = 302;
        fs.writeFileSync("user-data.txt", 'Varad Jadhav');
        res.setHeader('Location', '/redirected')
        return res.end();
    }
    res.write('<h1>No User Input!!</h1>')

})

const Port = 4000;
app.listen(4000, () => {
    console.log(`Nodejs server is up and running: http://localhost:${Port}`);
})

