const http = require('http')
const querystring = require('querystring')

const server = http.createServer((req, res) => {

    if (req.method === 'POST' && req.url === '/') {

        let body = ''

        req.on('data', chunk => body += chunk)
        req.on('end', () => {

            const data = querystring.parse(body)

            res.writeHead(200, { 'Content-Type': 'text/plain' })

            if (data.Client) {
                res.end(
                    'Client: ' + data.Client + '\n' +
                    'ID: ' + data.id + '\n' +
                    'Repat: ' + data.repat + '\n' +
                    'Date: ' + data.date
                )
            } else {
                res.end('no data received')
            }
        })
    }
})

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000')
})