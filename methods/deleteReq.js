module.exports = (req, res) => {
    const data = require('../data/sample.json');
    const id = req.url.split('/').pop();
    const userID = Number(id);
    if (req.url.startsWith('/api/users/') && req.method === 'DELETE') {
        if (Number.isNaN(userID)) {
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'id is not valid' }));
            return;
        }if(userID < 1 || userID > data.length) {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'User not found' }));
            return;
        } else {
            const deleteUser = data.find((item) => item.id === userID);
            const deletedUserIndex = data.indexOf(deleteUser);
            data.splice(deletedUserIndex, 1);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ message: 'User deleted successfully', users: data }));
            
            return;
        }
}};