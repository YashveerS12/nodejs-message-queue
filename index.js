const express = require("express");
const startApp = require("./src/app");
const { getChannel, QUEUE_NAME } = require("./src/config/rabbitmq");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Server is running",
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working",
  });
});

app.post("/api/send", async (req, res) => {
    try {
      const { message } = req.body;
  
      const channel = getChannel();
  
      channel.sendToQueue(
        QUEUE_NAME,
        Buffer.from(JSON.stringify({ message })),
        { persistent: true }
      );
  
      return res.json({
        success: true,
        message: "Message sent to queue",
      });
    } catch (err) {
      console.error("Send error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Failed to send message",
      });
    }
  });



async function startServer() {
  try {
    await startApp(); // connect RabbitMQ first

    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

startServer();