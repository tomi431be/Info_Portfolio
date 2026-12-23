let currentQuestion = 0;
let score = 0;

const game = document.getElementById("game");
const progress = document.getElementById("progress");
const scoreDisplay = document.getElementById("score");
const progressFill = document.getElementById("progress-fill");

function showQuestion() {

    const q = questions[currentQuestion];

    progress.textContent =
        "Question " + (currentQuestion + 1) +
        " / " + questions.length;

    scoreDisplay.textContent = "Score : " + score;

    progressFill.style.width =
        ((currentQuestion + 1) / questions.length * 100) + "%";

    game.innerHTML = `
        <h2>${q.question}</h2>

        <div class="answers" id="answers"></div>

        <p id="feedback"></p>

        <div id="next-container"></div>
    `;

    const answersDiv = document.getElementById("answers");

    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersDiv.appendChild(button);

    });

}

function checkAnswer(selected) {

    const q = questions[currentQuestion];

    const buttons =
        document.querySelectorAll("#answers button");

    const feedback =
        document.getElementById("feedback");

    buttons.forEach(button => {
        button.disabled = true;
    });

    buttons[q.correct].classList.add("correct");

    if (selected === q.correct) {

        score++;

        buttons[selected].classList.add("correct");

        feedback.innerHTML =
            "✅ <strong>Bonne réponse !</strong><br>" +
            q.explanation;

    } else {

        buttons[selected].classList.add("wrong");

        feedback.innerHTML =
            "❌ <strong>Mauvaise réponse !</strong><br>" +
            "Bonne réponse : " +
            q.answers[q.correct] +
            "<br>" + q.explanation;

    }

    scoreDisplay.textContent = "Score : " + score;

    const nextButton = document.createElement("button");

    nextButton.classList.add("next");

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Voir les résultats";
    } else {
        nextButton.textContent = "Question suivante →";
    }

    nextButton.addEventListener("click", () => {

        currentQuestion++;

        if (currentQuestion < questions.length) {
            showQuestion();
        } else {
            showResult();
        }

    });

    document.getElementById("next-container")
        .appendChild(nextButton);

}

function showResult() {

    const percentage =
        Math.round(score / questions.length * 100);

    let message = "";

    if (percentage === 100) {
        message = "🏆 Incroyable ! Tu connais parfaitement le quiz !";
    } else if (percentage >= 75) {
        message = "🎉 Très bon travail !";
    } else if (percentage >= 50) {
        message = "👍 Bien joué, continue comme ça !";
    } else {
        message = "📚 Continue à apprendre !";
    }

    progress.textContent = "Quiz terminé";
    scoreDisplay.textContent = "Score : " + score;
    progressFill.style.width = "100%";

    game.innerHTML = `
        <div class="result">

            <h2>Résultat final</h2>

            <div class="final-score">
                ${score} / ${questions.length}
            </div>

            <p>Pourcentage : ${percentage}%</p>

            <p>${message}</p>

            <button class="next" id="restart">
                🔄 Recommencer
            </button>

        </div>
    `;

    document.getElementById("restart")
        .addEventListener("click", restartQuiz);

}

function restartQuiz() {

    currentQuestion = 0;
    score = 0;

    showQuestion();

}

showQuestion();
