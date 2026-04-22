var scoreDisplay = document.getElementById("score");
var cpsDisplay = document.getElementById("persecond");
var cookie = document.getElementById("cookie");
var resetButton = document.getElementById("reset");


var totalClicks = 0;
var totalTime = 0;
var startTime = 0;
var isFirstClick = false;


cookie.onclick = handleClick;
resetButton.onclick = resetGame;


function handleClick() {
totalClicks += 1;
scoreDisplay.innerHTML = totalClicks;


if (!isFirstClick) {
isFirstClick = true;
startTime = new Date();
}
}


function updateCPS() {

if (isFirstClick) {
totalTime = (new Date() - startTime) / 1000;


if (totalTime > 0) {
var cps = (totalClicks / totalTime).toFixed(3);
cpsDisplay.innerHTML = cps;
}
}
}


function resetGame() {
totalClicks = 0;
totalTime = 0;
isFirstClick = false;
startTime = 0;

scoreDisplay.innerHTML = totalClicks;
cpsDisplay.innerHTML = "0.000";
}


setInterval(updateCPS, 200);
