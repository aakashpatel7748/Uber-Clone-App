const app = require("./app")
const http = require("http")
const PORT = process.env.PORT || 3000


const server = http.createServer(app)
const { initializeSocket } = require('./socket')

initializeSocket(server)

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
