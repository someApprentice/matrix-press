import { term } from "./terminal";

// Wake up, Neo...
// The Matrix has you...
// Follow the white rabbit.
// Knock, knock, Neo.
function send(message, delay) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(message)
    }, delay); 
  });
}

const messages = [
  { payload: "Wake up, Neo...", delay: 2000 },
  { payload: "The Matrix has you...", delay: 5000 },
  { payload: "Follow the white rabbit.", delay: 5000 },
  { payload: "Knock, knock, Neo.", delay: 5000 }
];

export function exploit() {
  let messageElement;

  let sequence = Promise.resolve();

  for (let message of messages) {
    sequence = sequence
      .then(() => send(message.payload, message.delay))
      .then((payload) => {
        if (!messageElement || !jQuery.contains(document, messageElement[0])) {
          term.echo(payload, {
            finalize: (el) => {
              messageElement = el;
            }
          });
          return;
        }

        let index = jQuery(messageElement).data('index');

        term.update(index, payload);
      });
  }
}
