const { connectRabbitMQ } = require("./config/rabbitmq");
const receiveMessage = require("./consumers/receiveMessage");

async function startApp() {
  await connectRabbitMQ();
  await receiveMessage("test_queue");
}

module.exports = startApp;