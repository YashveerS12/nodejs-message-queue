const { getChannel } = require("../config/rabbitmq");

async function receiveMessage(queue) {
  const channel = getChannel();

  await channel.assertQueue(queue, { durable: true });

  channel.consume(queue, (msg) => {
    if (msg !== null) {
      const data = msg.content.toString();
      console.log("Received:", data);

      channel.ack(msg);
    }
  });

  console.log(`👂 Listening to queue: ${queue}`);
}

module.exports = receiveMessage;