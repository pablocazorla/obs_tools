import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import fsPromises from "fs/promises";
import path from "path";

const app = express();
const httpServer = createServer(app);
// Configure CORS for your Vite development server URL
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3010", // Replace with your Vite app's URL
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Listen for a custom event from the client
  socket.on("send_message", (data) => {
    // Broadcast the message to all connected clients
    io.emit("receive_message", data);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected", socket.id);
  });
});

/* API *********************************************************/

app.get("/api/titles", async (req, res) => {
  const dataFilePath = path.join(process.cwd(), "data/titlesOptions.json");
  if (req.method === "GET") {
    const jsonData = await fsPromises.readFile(dataFilePath);
    const objectData = JSON.parse(jsonData);

    res.status(200).json(objectData);
  } else if (req.method === "POST") {
    try {
      const newData = req.body;

      const updatedData = JSON.stringify(newData);

      await fsPromises.writeFile(dataFilePath, updatedData);

      res.status(200).json({ message: "Data stored successfully" });
    } catch (error) {
      console.error(error);

      res.status(500).json({ message: "Error storing data" });
    }
  }
});

app.get("/api/pingpong", async (req, res) => {
  const dataFilePath = path.join(process.cwd(), "data/pingpongData.json");
  if (req.method === "GET") {
    const jsonData = await fsPromises.readFile(dataFilePath);
    const objectData = JSON.parse(jsonData);

    res.status(200).json(objectData);
  } else if (req.method === "POST") {
    try {
      const newData = req.body;
      const updatedData = JSON.stringify(newData);
      await fsPromises.writeFile(dataFilePath, updatedData);

      res.status(200).json({ message: "Data stored successfully" });
    } catch (error) {
      console.error(error);

      res.status(500).json({ message: "Error storing data" });
    }
  }
});

/****************************************************************/

const PORT = 3012; // Or any port you prefer
httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
