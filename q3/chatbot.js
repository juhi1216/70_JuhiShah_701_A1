function getResponse(message) {
    message = message.toLowerCase();

    if (message === "hello" || message === "hi") {
        return "Hello! Welcome to Booking Assistant. How can I help you?";
    }

    else if (message.includes("book")) {
        return "Sure! I can help you with booking. Please provide your destination and date.";
    }

    else if (message.includes("service")) {
        return "We provide flight booking, hotel booking and bus booking services.";
    }

    else if (message.includes("price") || message.includes("cost")) {
        return "Prices depend on your selected service, destination and booking date.";
    }

    else if (message.includes("cancel")) {
        return "Your booking cancellation request has been received. Please provide your booking ID.";
    }

    else if (message.includes("status")) {
        return "Please provide your booking ID to check the booking status.";

    }

    else if (message === "bye") {
        return "Thank you for using Booking Assistant. Have a great day!";

    }

    else {
        return "Sorry, I could not understand. Please ask about booking, services, price, cancellation or status.";

    }
}
module.exports = getResponse;