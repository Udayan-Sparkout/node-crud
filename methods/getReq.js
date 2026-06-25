module.exports = (req, res) => {
    const data = require('../data/sample.json');
    const id = req.url.split('/').pop();

    if (req.url === '/api/users' && req.method === 'GET') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ users: data }));
        return;
    }

    if (req.url.startsWith('/api/users/') && req.method === 'GET') {
        const userId = Number(id);
        if (Number.isNaN(userId)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'id is not valid' }));
            return;
        }

        const user = data.find((item) => item.id === userId);
        if (user) {
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ user }));
            return;
        }

        res.statusCode = 404;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'User not found' }));
        return;
    }

    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Route not found' }));
};
