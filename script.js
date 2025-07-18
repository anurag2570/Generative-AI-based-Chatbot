// Function to handle chatbot interaction with generative AI
async function sendMessage() {
    // Get the user input from the text box and trim any extra spaces
    const userInput = document.getElementById("user-input").value.trim();

    if (userInput) {
        // Display user's message in the chatbox
        const chatbox = document.getElementById("chatbox");
        chatbox.innerHTML += `<div class="user-message">You: ${userInput}</div>`;

        // Send message to the backend server for AI response
        try {
            const response = await fetch('http://localhost:3000/chat', { // Backend API endpoint
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: userInput }) // Send the message to the backend
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();

            // Check if the response contains a valid AI-generated message
            if (data.message) {
                // Display chatbot's response in the chatbox
                chatbox.innerHTML += `<div class="chatbot-response">Bot: ${data.message}</div>`;
            } else {
                // Display a fallback message in case AI fails to provide a response
                chatbox.innerHTML += `<div class="chatbot-response">Bot: I'm sorry, I couldn't understand that.</div>`;
            }
        } catch (error) {
            console.error("Error:", error);
            chatbox.innerHTML += `<div class="chatbot-response">Bot: Error connecting to AI service. Please check your server.</div>`;
        }

        // Scroll to the bottom of the chatbox for a better user experience
        chatbox.scrollTop = chatbox.scrollHeight;

        // Clear the input box for the next message
        document.getElementById("user-input").value = "";
    } else {
        // If input is empty, prompt user to type something
        const chatbox = document.getElementById("chatbox");
        chatbox.innerHTML += `<div class="chatbot-response">Bot: Please type a question or request.</div>`;
    }
}

// Optional: Allow the user to send messages by pressing Enter (without submitting a form)
document.getElementById("user-input").addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        e.preventDefault(); // Prevent form submission on Enter key
        sendMessage();  // Trigger message sending on Enter key
    }
});
