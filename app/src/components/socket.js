// src/socket.js (for a reusable connection)
import { io } from "socket.io-client";

// The URL of your backend server
const URL = "http://localhost:3012";
const socket = io(URL);

export default socket;
