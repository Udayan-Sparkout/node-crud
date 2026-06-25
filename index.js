const http = require('http');
const getReq = require('./methods/getReq');
const postReq = require('./methods/postReq');
const putReq = require('./methods/putReq');
const deleteReq = require('./methods/deleteReq');
const PORT = process.env.PORT || 4000;

const server = http.createServer((req, res) => {
    console.log('Incoming request:', req.method, req.url);
    switch (req.method) {
        case 'GET':
            getReq(req, res);
            break;
        case 'POST':
            postReq(req, res);
            break;
        case 'PUT':
            putReq(req, res);
            break;
        case 'DELETE':
            deleteReq(req, res);
            break;
        default:
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Not found' }));
    }
});

server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use.`);
        process.exit(1);
    }
    console.error(err);
});

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

