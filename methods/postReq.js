const writeToFile = require('../util/write_');
const data = require('../data/sample.json');

module.exports = (req, res) => {
    if (req.url === '/api/users' && req.method === 'POST') {
        let body = '';
        req.on('data', (chunk) => {
            body += chunk;
        });
        req.on('end', () => {
            const parsedBody = body ? JSON.parse(body) : null;
            if (!parsedBody || typeof parsedBody !== 'object') {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid request body' }));
                return;
            }

            const nextId = data.reduce((max, item) => Math.max(max, item.id), 0) + 1;
            const newUser = { id: nextId, ...parsedBody };
            data.push(newUser);
            writeToFile(data);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'User created successfully', user: newUser, users: data }));
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Route not found' }));
    }
};
