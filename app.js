const quizData = [
  {
    question: "What does HTML stand for?",
    a: "HyperText Markup Language",
    b: "HighText Machine Language",
    c: "Hyper Transfer Markup Language",
    d: "None of these",
    correct: "a"
  },
  {
    question: "Which language is used for styling web pages?",
    a: "HTML",
    b: "JQuery",
    c: "CSS",
    d: "XML",
    correct: "c"
  },
  {
    question: "Which is not a JavaScript data type?",
    a: "Number",
    b: "String",
    c: "Boolean",
    d: "Float",
    correct: "d"
  },
  {
    question: "Which HTML tag is used to define an internal style sheet?",
    a: "<script>",
    b: "<style>",
    c: "<css>",
    d: "<link>",
    correct: "b"
  },
  {
    question: "Which company developed JavaScript?",
    a: "Netscape",
    b: "Microsoft",
    c: "Google",
    d: "Oracle",
    correct: "a"
  },
  {
    question: "Which symbol is used for comments in CSS?",
    a: "//",
    b: "/* */",
    c: "#",
    d: "<!-- -->",
    correct: "b"
  },
  {
    question: "Which HTML attribute is used to define inline styles?",
    a: "class",
    b: "style",
    c: "font",
    d: "styles",
    correct: "b"
  },
  {
    question: "Which CSS property controls text size?",
    a: "font-style",
    b: "text-size",
    c: "font-size",
    d: "text-style",
    correct: "c"
  },
  {
    question: "Which HTML tag is used to display images?",
    a: "<img>",
    b: "<image>",
    c: "<src>",
    d: "<pic>",
    correct: "a"
  },
  {
    question: "Which HTML element is used for the largest heading?",
    a: "<h6>",
    b: "<heading>",
    c: "<h1>",
    d: "<head>",
    correct: "c"
  },
  {
    question: "Which CSS property is used to change text color?",
    a: "font-color",
    b: "text-color",
    c: "color",
    d: "background-color",
    correct: "c"
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    a: "<a>",
    b: "<link>",
    c: "<href>",
    d: "<hyper>",
    correct: "a"
  },
  {
    question: "Which JavaScript keyword is used to declare a variable?",
    a: "var",
    b: "let",
    c: "const",
    d: "All of the above",
    correct: "d"
  },
  {
    question: "Which CSS property is used to set background color?",
    a: "color",
    b: "background-color",
    c: "bgcolor",
    d: "background",
    correct: "b"
  },
  {
    question: "Which HTML tag is used to define a table?",
    a: "<table>",
    b: "<tab>",
    c: "<tr>",
    d: "<td>",
    correct: "a"
  },
  {
    question: "Which JavaScript method is used to write into an alert box?",
    a: "alert()",
    b: "prompt()",
    c: "confirm()",
    d: "msg()",
    correct: "a"
  },
  {
    question: "Which CSS property is used to make text bold?",
    a: "font-weight",
    b: "bold",
    c: "text-style",
    d: "font-bold",
    correct: "a"
  },
  {
    question: "Which HTML tag is used to define a list item?",
    a: "<li>",
    b: "<list>",
    c: "<ul>",
    d: "<ol>",
    correct: "a"
  },
  {
    question: "Which JavaScript operator is used to assign a value?",
    a: "=",
    b: "==",
    c: "===",
    d: "=>",
    correct: "a"
  },
  {
    question: "Which CSS property is used to set margins?",
    a: "padding",
    b: "margin",
    c: "space",
    d: "border",
    correct: "b"
  }
];


const quiz = document.getElementById("quiz");
const questionEl = document.getElementById("question");
const answerEls = document.querySelectorAll(".answer");
const a_text = document.getElementById("a_text");
const b_text = document.getElementById("b_text");
const c_text = document.getElementById("c_text");
const d_text = document.getElementById("d_text");
const submitBtn = document.getElementById("submit");

let currentQuiz = 0;
let score = 0;

loadQuiz();

function loadQuiz() {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEl.innerText = currentQuizData.question;
  a_text.innerText = currentQuizData.a;
  b_text.innerText = currentQuizData.b;
  c_text.innerText = currentQuizData.c;
  d_text.innerText = currentQuizData.d;
}

function getSelected() {
  let answer;
  answerEls.forEach((el) => {
    if (el.checked) {
      answer = el.id;
    }
  });
  return answer;
}

function deselectAnswers() {
  answerEls.forEach((el) => el.checked = false);
}

submitBtn.addEventListener("click", () => {
  const answer = getSelected();
  if (answer) {
    if (answer === quizData[currentQuiz].correct) {
      score++;
    }
    currentQuiz++;
    if (currentQuiz < quizData.length) {
      loadQuiz();
    } else {
      quiz.innerHTML = `<h2>Your score: ${score}/${quizData.length}</h2><button onclick="location.reload()">Retry</button>`;
    }
  }
});