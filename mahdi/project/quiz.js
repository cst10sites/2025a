var quizQuestions = [
  {
    question: "Which team won the most La Liga titles in the 21st century?",
    options: ["Real Madrid", "Barcelona", "Atletico Madrid", "Sevilla"],
    answer: "Real Madrid"
  },
  {
    question: "Who is the all-time top scorer in El Clasico?",
    options: ["Cristiano Ronaldo", "Lionel Messi", "Karim Benzema", "Luis Suárez"],
    answer: "Lionel Messi"
  },
  {
    question: "In which year did Barcelona defeat Real Madrid 5-0 at the Camp Nou?",
    options: ["2010", "2012", "2008", "2014"],
    answer: "2010"
  },
  {
    question: "Which player has played for both Real Madrid and Barcelona?",
    options: ["Luis Suárez", "Javier Saviola", "Samuel Eto'o", "Zlatan Ibrahimović"],
    answer: "Javier Saviola"
  },
  {
    question: "Who is the manager of Real Madrid as of 2025?",
    options: ["Xavi Hernandez", "Pep Guardiola", "Carlo Ancelotti", "Cristiano Ronaldo"],
    answer: "Carlo Ancelotti"
  },
  {
    question: "How many Champions Leagues has Real Madrid won?",
    options: ["12", "13", "9", "15"],
    answer: "15"
  },
  {
    question: "Who won the most UEFA Champions League titles as of 2025?",
    options: ["Real Madrid", "Barcelona", "AC Milan", "Bayern Munich"],
    answer: "Real Madrid"
  },
  {
    question: "Which year did Real Madrid sign Cristiano Ronaldo?",
    options: ["2009", "2008", "2010", "2011"],
    answer: "2009"
  },
  {
    question: "Which player was key for Barcelona during the 2009 treble-winning season?",
    options: ["Andrés Iniesta", "Xavi Hernandez", "Lionel Messi", "Gerard Piqué"],
    answer: "Lionel Messi"
  },
  {
    question: "What is the nickname of Real Madrid?",
    options: ["Los Blancos", "Los Cules", "The Red Devils", "The Gunners"],
    answer: "Los Blancos"
  }
];

var score = 0;

function loadQuiz() {
  var container = document.getElementById('question-container');
  quizQuestions.forEach(function(question, index) {
    var div = document.createElement('div');
    var title = document.createElement('h3');
    title.innerText = question.question;
    div.appendChild(title);

    question.options.forEach(function(option) {
      var label = document.createElement('label');
      var radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'question' + index;
      radio.value = option;
      label.appendChild(radio);
      label.appendChild(document.createTextNode(option));
      div.appendChild(label);
    });

    container.appendChild(div);
  });
}

function submitQuiz() {
  var form = document.getElementById('quizForm');
  var formData = new FormData(form);
  score = 0;

  quizQuestions.forEach(function(question, index) {
    var answer = formData.get('question' + index);
    if (answer === question.answer) {
      score++;
    }
  });

  document.getElementById('quizForm').style.display = 'none';
  var result = document.getElementById('result-container');
  document.getElementById('score').innerText = `You scored ${score} out of ${quizQuestions.length}`;
  result.style.display = 'block';
}

window.onload = loadQuiz;







