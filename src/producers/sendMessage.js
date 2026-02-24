const { getChannel } = require("../config/rabbitmq");

async function sendMessage(queue, message) {
  const channel = getChannel();

  await channel.assertQueue(queue, { durable: true });

  channel.sendToQueue(queue, Buffer.from(message));

  console.log(" Message sent:", message);
}

module.exports = sendMessage;