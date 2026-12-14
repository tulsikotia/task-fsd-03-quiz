const questions = [
      {
        question: "Which tag is a heading tag?",
        options: ["H1", "P", "DIV"],
        answer: 0
      },
      {
        question: "which language styles a pages?",
        options: ["CSS", "SQL", "C++"],
        answer: 0
      },
      {
        question: "How many days are in a week?",
        options: ["9", "5", "7"],
        answer: 2
      }
    ];

    let currentIndex = 0;
    let score = 0;
    let answered = false; // guards against counting a question twice

    const progressEl = document.getElementById("progress");
    const questionEl = document.getElementById("question");
    const answersEl = document.getElementById("answers");
    const feedbackEl = document.getElementById("feedback");
    const nextBtn = document.getElementById("next-btn");
    const quizEl = document.getElementById("quiz");
    const resultEl = document.getElementById("result");
    const scoreEl = document.getElementById("score");

    // REQUIRED CHECK 2: show one question and its answer buttons.
    function showQuestion() {
      answered = false;
      const q = questions[currentIndex];

      progressEl.textContent = "Question " + (currentIndex + 1) + " of " + questions.length;
      questionEl.textContent = q.question;
      feedbackEl.textContent = "";
      feedbackEl.className = "";
      nextBtn.classList.add("hidden");
      answersEl.innerHTML = "";

      q.options.forEach(function (text, i) {
        const btn = document.createElement("button");
        btn.className = "answer-btn";
        btn.textContent = text;
        btn.addEventListener("click", function () { selectAnswer(i); });
        answersEl.appendChild(btn);
      });
    }

    // REQUIRED CHECK 3: count each question once, show correct/incorrect.
    function selectAnswer(chosen) {
      if (answered) return; // ignore any further clicks on this question
      answered = true;

      const q = questions[currentIndex];
      const buttons = answersEl.querySelectorAll(".answer-btn");

      buttons.forEach(function (b) { b.disabled = true; });
      buttons[q.answer].classList.add("correct");

      if (chosen === q.answer) {
        score++;
        feedbackEl.textContent = "Correct!";
        feedbackEl.className = "good";
      } else {
        buttons[chosen].classList.add("wrong");
        feedbackEl.textContent = "Incorrect. The right answer is: " + q.options[q.answer];
        feedbackEl.className = "bad";
      }

      nextBtn.textContent = currentIndex === questions.length - 1 ? "See score" : "Next";
      nextBtn.classList.remove("hidden");
    }

    nextBtn.addEventListener("click", function () {
      currentIndex++;
      if (currentIndex < questions.length) {
        showQuestion();
      } else {
        showResult();
      }
    });

    // REQUIRED CHECK 4: show the score out of three after the final answer.
    function showResult() {
      quizEl.classList.add("hidden");
      resultEl.classList.remove("hidden");
      scoreEl.textContent = score + " / " + questions.length;
    }

    showQuestion();