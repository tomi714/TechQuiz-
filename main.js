function WelcomeMessage() {
  var user_name = prompt("Enter your name for restration to quiz competition");
  document.getElementById("welcomeMessage").innerHTML =
    "Hello, " +
    user_name +
    ", Welcome to our Quiz Competition you have been successfully registered.";
}

function correctAns() {
  alert("Well done! Your answer is correct.");
}
function wrongAns() {
  alert("oh! your ans is wrong");
}
