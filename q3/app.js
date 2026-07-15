const readline = require("readline");
const chatbot = require("./chatbot");
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("================================");
console.log("   Booking Assistant Chatbot");
console.log("================================");
console.log("Type 'bye' to exit\n");

function startChat() {
    rl.question("You: ", function(message) {
        let response = chatbot(message);

        console.log("Bot:", response);
        console.log();

        if (message.toLowerCase() === "bye") {
            rl.close();
        }      
        else {

            startChat();

        }
    });
}
startChat();