// const { WebSocketServer } = require("ws");
const WebSocket = require("ws");
// const wss = new WebSocketServer({ port: 4000 });
const wss = new WebSocket.Server({ port: 4000 });

// note: this event is emitted when a client connects
wss.on("connection", function (ws) {
	console.log("Client connected");

	ws.on("message", (data) => {
		console.log(`Message from Client: ${data}`);
	});

	ws.send("Hello from Server");

	// note: this event is emitted when the socket from the client is closed
	ws.on("close", () => {
		console.log("Connection closed");
	});
});

wss.on("listening", () => {
	console.log("Server started");
});
