##Add Node.js application##
const http = require('http');

function getMessage() {
    return 'Hello! My first Jenkins CI/CD application is running!';
}

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/plain'
    });

    res.end(getMessage());
});

if (require.main === module) {
    server.listen(3000, () => {
        console.log('Application running on port 3000');
    });
}

module.exports = { getMessage };
