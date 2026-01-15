import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const http = createServer(app);
const io = new Server(http);

const port = process.env.PORT || 5173;
// users array to track all the socket connections
let users = [];

app.use('/', express.static(import.meta.dirname + '/drawingPublic'));

io.on('connection', (socket) => {
    users.push({ id: socket.id });
    socket.on('drawing', (data) => socket.broadcast.emit('drawing', data));
    console.log('a user connected');
    socket.on("disconnect", () => {
        console.log("user disconnected");
        users = users.filter(u => u.id !== socket.id);

    });
    socket.on('guess input changed', (msg) => {
        const newMsg = msg.msg;
        socket.broadcast.emit('send new input', { msg: newMsg })
    })
});

http.listen(port, '0.0.0.0', () => {
    console.log(`listening on port:${port}`);
});
