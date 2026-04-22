// stopwatch.js
var nClicks = 0;
var startTime = new Date();

function startStopwatch() {
	// 1st click:
	// 1a) time starts at zero
	// 1b) button label changes from Start to Lap
	// 2) time shows up in id="lapDisplay"
	// 3) update nClicks

	// subsequent clicks:
	// 1) time shows up in id="lapDisplay"
	// 2) update nClicks

	if (nClicks == 0) {
		startTime = new Date(); // reset startTime
		document.getElementById("startButtonDisplay").innerHTML = "Lap";
		// Start -> Lap
	}

	var currentTime = new Date();
	var elapsedTime = (currentTime - startTime) / 1000;

	document.getElementById("lapDisplay").innerHTML = 
		document.getElementById("lapDisplay").innerHTML + "<br>" +
		"Lap " + nClicks +   " - " + elapsedTime;
	nClicks = nClicks + 1;

} // end of startStopwatch()


/* NEW PART: UPDATE STOPWATCH AUTOMATICALLY */

setInterval(updateTime, 100);
// run updateTime() every 0.1 seconds (100 ms)
// setInterval will run upon load

function updateTime() {
	if (nClicks > 0) {
		var currentTime = new Date();
		var elapsedTime = (currentTime - startTime) / 1000;
		document.getElementById("timeDisplay").innerHTML = elapsedTime;
	}
}
// stopwatch.js
var nClicks = 0;
var startTime = new Date();

function startStopwatch() {
	// 1st click:
	// 1a) time starts at zero
	// 1b) button label changes from Start to Lap
	// 2) time shows up in id="lapDisplay"
	// 3) update nClicks

	// subsequent clicks:
	// 1) time shows up in id="lapDisplay"
	// 2) update nClicks

	if (nClicks == 0) {
		startTime = new Date(); // reset startTime
		document.getElementById("startButtonDisplay").innerHTML = "Lap";
		// Start -> Lap
	}

	var currentTime = new Date();
	var elapsedTime = (currentTime - startTime) / 1000;

	document.getElementById("lapDisplay").innerHTML = 
		document.getElementById("lapDisplay").innerHTML + "<br>" +
		"Lap " + nClicks +   " - " + elapsedTime;
	nClicks = nClicks + 1;

} // end of startStopwatch()


/* NEW PART: UPDATE STOPWATCH AUTOMATICALLY */

setInterval(updateTime, 100);
// run updateTime() every 0.1 seconds (100 ms)
// setInterval will run upon load

function updateTime() {
	if (nClicks > 0) {
		var currentTime = new Date();
		var elapsedTime = (currentTime - startTime) / 1000;
		document.getElementById("timeDisplay").innerHTML = elapsedTime;
	}
}
