
const statusText = document.getElementById("networkStatus");
const heading = document.querySelector("h1");
const message = document.getElementById("message");
const loadingText = document.getElementById("loadingText");
const button = document.querySelector("button");

function updateConnection() {

    if (navigator.onLine) {

        document.body.classList.add("online");

        statusText.textContent = "CONNECTED";

        heading.textContent = "Connection Restored!";

        message.textContent = "The battle is over! 🎉";

        loadingText.textContent = "You're back online!";

        button.textContent = "Connected ✓";

    } else {

        document.body.classList.remove("online");

        statusText.textContent = "DISCONNECTED";

        heading.textContent = "Oops! You're Offline";

        message.textContent = "Internet Battle in Progress!";

        loadingText.textContent = "Trying to reconnect...";

        button.textContent = "Try Again ↻";
    }
}

function checkConnection() {
    updateConnection();
}

// Check connection when page opens
updateConnection();

// Detect internet connection changes
window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
