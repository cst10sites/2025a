var nClicks = 0;
var startTime = new Date().getTime();

function updateCPS() {
if (nClicks == 0) { 
startTime = new Date().getTime();
nClicks += 1;

} else {
var currentTime = new Date().getTime();
var timeElapsed = (currentTime - startTime) / 1000;
var cps = nClicks / timeElapsed;
document.getElementById("cpsDisplay").innerHTML = "CPS: " + cps;
document.getElementById("cookies").innerHTML = "Clicks: " + nClicks;
document.getElementById("timeElapsed").innerHTML = "Time: " + timeElapsed
nClicks += 1;
}

setInterval(updateTime, 100);

function updateTime() {
	if (nClicks > 0) {
		var currentTime = new Date();
		var timeElapsed = (currentTime - startTime) / 1000;
		document.getElementById("timeElapsed").innerHTML = timeElapsed;
	}
}

}
function reset() {
location.reload();
}

