const http = require('http');
const fs = require('fs');
const { Server } = require('socket.io');

const server = http.createServer((req, res) => {

    console.log(req.url);

    if (req.url === '/') {

        fs.readFile('./index.html', (err, data) => {

            if (err) {
                console.log('ERROR:', err);
                res.writeHead(500);
                res.end('index.html not found');
                return;
            }

            res.writeHead(200, {
                'Content-Type': 'text/html'
            });

            res.end(data);

        });

    }

});

const io = new Server(server);

io.on('connection', (socket) => {

    console.log('A user connected');

    socket.on('chat message', (message) => {

        console.log('Message:', message);

        io.emit('chat message', message);

    });

});

server.listen(3000, () => {

    console.log('Server is running on port 3000');

});