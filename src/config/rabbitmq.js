const amqp = require("amqplib");

let channel;
let connection;

const QUEUE_NAME = "test_queue";

async function connectRabbitMQ() {
  try {
    connection = await amqp.connect("amqp://localhost:5672");
    channel = await connection.createChannel();

    await channel.assertQueue(QUEUE_NAME, {
      durable: true,
    });

    console.log("RabbitMQ connected");
  } catch (err) {
    console.error(" RabbitMQ connection error:", err.message);
    throw err;
  }
}

function getChannel() {
  if (!channel) {
    throw new Error("RabbitMQ channel not initialized");
  }
  return channel;
}

module.exports = {
  connectRabbitMQ,
  getChannel,
  QUEUE_NAME,
};