// Cкопіюй код з минулого уроку
document.addEventListener('DOMContentLoaded', () => {

    // 1. БАЗА ДАНИХ (Масив об'єктів)
    const questions = [
    {
        question: "Чому дорівнює похідна функції f(x) = x³?",
        answers: ["x²", "3x²", "3x³", "x⁴ / 4"],
        correct: 1
    },
    {
        question: "Який результат обчислення невизначеного інтеграла ∫ cos(x) dx?",
        answers: ["-sin(x) + C", "cos(x) + C", "sin(x) + C", "-cos(x) + C"],
        correct: 2
    },
    {
        question: "Чому дорівнює перша чудова границя lim (sin(x) / x) при x → 0?",
        answers: ["0", "∞", "1", "e"],
        correct: 2
    },
    {
        question: "Який визначник має одинична матриця розміру 2×2?",
        answers: ["0", "1", "2", "-1"],
        correct: 1
    },
    {
        question: "Який порядок диференціального рівняння y'' + 4y' - 5y = 0?",
        answers: ["Перший", "Другий", "Третій", "Нульовий"],
        correct: 1
    },
    {
        question: "Чому дорівнює скалярний добуток векторів a = (2, 3) і b = (4, -1)?",
        answers: ["5", "11", "8", "-3"],
        correct: 0
    },
    {
        question: "Який ряд називається гармонічним?",
        answers: [
            "∑ (1 / n²)",
            "∑ (1 / n)",
            "∑ (1 / 2ⁿ)",
            "∑ (-1)ⁿ / n"
        ],
        correct: 1
    }
    ];
    
    const quest = document.querySelector('#question-text')
    const answ = document.querySelector('#answers-container')
    
    const st = document.querySelector('#start-screen')
    const qs = document.querySelector('#quiz-screen')
    const rs = document.querySelector('#result-screen')
    
    const st_btn = document.querySelector('#start-btn')
    const rs_btn = document.querySelector('#restart-btn')
    
    const tm = document.querySelector('#timer')
    
    let questionindex = 0
    let score = 0
    
    let interval = 0
    
    function startTimer(){
        let timeLeft = 15
        setInterval(tm.innerHTML=`Час: ${timeLeft}`)
    }
    
    function startGame(){
        st.classList.add('hide')
        score = 0
        questionindex = 0
        showQuestion(questions[questionindex])
        qs.classList.remove('hide')
    }
    
    st_btn.addEventListener('click', (event) =>{
        startGame()
    });
    
    rs_btn.addEventListener('click', (event) =>{
        startGame()
        rs.classList.add('hide')
    });
    
    function showQuestion(question){
        answ.innerHTML = ''
        quest.textContent = question.question;
        for (let i = 0; i < question.answers.length; i++) {
            const button = document.createElement('button');
            button.addEventListener('click', (event) => {
                checkAnswer(button,i)
    
            });

            button.textContent = question.answers[i];
            button.classList.add('answer-btn');

            answ.appendChild(button);
        }
    }
    showQuestion(questions[questionindex])
    
    function nextQuestion(){
        questionindex++;

        if (questionindex < questions.length) {
            showQuestion(questions[questionindex]);
        } else {
            showResult()
        }
        
    }
    function checkAnswer(button, answerIndex) {
        if (answerIndex === questions[questionindex].correct) {
            score++;
            console.log('Yup');
            button.classList.add('correct')
        } else {
            console.log('n');
            button.classList.add('wrong')
        }
        button.disabled = true
        
        setTimeout(nextQuestion(), 1000)
    
        
    }
    
    function showResult(){
        qs.classList.add('hide')
        rs.classList.remove('hide')
        
        let accuracy = (score / questions.length) * 100
        Math.round(accuracy)
        const rst = document.querySelector('#result-text')
        rst.innerHTML = `Твій результат: ${score} з ${questions.length} ${accuracy}%)`
    }
    
    
    
    
});