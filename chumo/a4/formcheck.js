
function correctDisplay(correct, formId) {
    var targetForm = document.getElementById("form" + String(formId));
    var targetcomment = document.getElementById("comment" + String(formId));
    if (correct) {
        targetForm.style.backgroundColor = "limegreen";
        targetcomment.innerHTML = "<b>Correct!</b>";
    }
    else {
        targetForm.style.backgroundColor = "red";
        targetcomment.innerHTML = "<b>Incorrect!</b>";
    }
}


function checkRadio(id) {
    return document.getElementById("correct" + String(id)).checked;
}

function checkText(id, correctAnswer) {
    var answerText = document.getElementById("text" + String(id));
    return (answerText.value == correctAnswer);
}