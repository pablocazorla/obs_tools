// Example in a React component (src/App.jsx)
import { useEffect, useState } from "react";
import socket from "./socket";

function Admin() {
  const [message, setMessage] = useState("");
  const [receivedMessages, setReceivedMessages] = useState([]);

  useEffect(() => {
    // Listen for 'receive_message' events from the server
    socket.on("receive_message", (data) => {
      setReceivedMessages((prev) => [...prev, data.message]);
    });

    // Clean up the event listener when the component unmounts
    return () => {
      socket.off("receive_message");
    };
  }, []);

  const sendMessage = () => {
    if (message) {
      // Emit a 'send_message' event to the server
      socket.emit("send_message", { message });
      setMessage("");
    }
  };
  // ... rest of your component rendering UI

  return (
    <div>
      <h1>Admin</h1>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border border-gray-300 rounded px-2 py-1"
      />
      <button
        onClick={sendMessage}
        className="bg-blue-500 text-white px-2 py-1 rounded"
      >
        Send
      </button>
      <ul>
        {receivedMessages.map((message, index) => (
          <li key={index} className="my-2">
            {message}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Admin;
