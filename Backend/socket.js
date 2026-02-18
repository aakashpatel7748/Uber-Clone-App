const socketIo = require('socket.io');
const userModel = require('./models/user.model');
const captainModel = require('./models/captain.model');

let io;

function initializeSocket(server) {
    io = socketIo(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST']
        }
    });

    io.on('connection', (socket) => {

        socket.on('join', async (data) => {
            const { userId, userType } = data;
            console.log(`--- SOCKET JOIN: ${userType} ${userId} with ID ${socket.id} ---`);
            if (userType === 'user') {
                const updatedUser = await userModel.findByIdAndUpdate(userId, { socketId: socket.id }, { returnDocument: 'after' });
                console.log(`Updated user ${userId} with socketId ${socket.id}`);
            } else if (userType === 'captain') {
                const updatedCaptain = await captainModel.findByIdAndUpdate(userId, { socketId: socket.id }, { returnDocument: 'after' });
                console.log(`Updated captain ${userId} with socketId ${socket.id}`);
            }
        });

        socket.on('update-location-captain', async (data) => {
            const { userId, location } = data;

            if (!location || !location.ltd || !location.lng) {
                return socket.emit('error', { message: 'Invalid location data' });
            }

            await captainModel.findByIdAndUpdate(userId, {
                location: {
                    type: 'Point',
                    coordinates: [location.lng, location.ltd]
                }
            });
        });

        socket.on('disconnect', () => {
            console.log(`Client disconnected: ${socket.id}`);
        });
    });
}

const sendMessageToSocketId = (socketId, messageObject) => {
    if (io) {
        console.log(`Sending ${messageObject.event} to socket ${socketId}`);
        io.to(socketId).emit(messageObject.event, messageObject.data);
    } else {
        console.log('--- SOCKET ERROR: Socket.io not initialized ---');
    }
}

module.exports = { initializeSocket, sendMessageToSocketId };
