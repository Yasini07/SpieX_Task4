const name = "Yasini";
let messageCount = 0;

function showMessage() {

    messageCount++;

    console.log("Button clicked!");

    document.getElementById("message").innerHTML =
        "Hello " + name + "! Welcome to my profile.";

    console.log("Number of clicks: " + messageCount);
}