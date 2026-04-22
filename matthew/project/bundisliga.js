  function checkAnswers() {
        let score = 0;
        var totalQuestions = 7;
        var answers = {
            question1: "Bayern Munich",
            question2: "Borussia Dortmund",
            question3: "Bayern Munich",
            question4: "Bayern Munich",
            question5: "2013",
            question6: "Borussia Dortmund",
            question7: "Bayern Munich"
        };

        // Loop through each question
        for (let i = 1; i <= totalQuestions; i++) {
            var questionName = `question${i}`;
            var selectedOption = document.querySelector(`input[name="${questionName}"]:checked`);

            if (selectedOption && selectedOption.value === answers[questionName]) {
                score++;
            }
        }

        var result = document.getElementById('result');
        result.innerHTML = `You scored ${score} out of ${totalQuestions}.`;

    }
