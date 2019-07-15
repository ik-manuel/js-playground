'use strict';

///////////////////////////////////////////////////////
///// Function Object
//////////////////////////////////////////////////////
// const Person = function(name, yearOfBirth, job) {
//     this.name = name;
//     this.yearOfBirth = yearOfBirth;
//     this.job = job;
// }

// Person.prototype.calAge = function () {
//         console.log(2019 - this.yearOfBirth);
// };

// let manuel = new Person('Manuel', 1995, 'Programmer');
// let crystal = new Person('Crystal', 2000, 'System Analyst');
// manuel.calAge();
// crystal.calAge();


// Object.create
// const personProto = {
//     calAge: function() {
//         console.log(2019 - yearOfBirth);
//     }
// };

// const manuel = Object.create(personProto);
// manuel.name = 'Manuel';
// manuel.yearOfBirth = 1993;
// manuel.job = 'programmer';
// manuel.calAge;

///////////////////////////////////////////////////////
///// Function - Function that takes function as argument
//////////////////////////////////////////////////////

// const arrAge = [1990, 1993, 1978, 2000, 2002, 1980, 2012, 2004, 1997];

// const arraCalc = function(arr, fn) {
//     let arrRes = [];
//     for (let i = 0; i < arr.length; i++) {
//         arrRes.push(fn(arr[i]));
//     }
//     return arrRes;
// }

// let calAge = function(el) {
//     return 2019 - el;
// }

// function fullAge(el) {
//     return el >= 18;
// }

// function maxHeartBeat(el) {
//     if (el >= 18 && el <= 81) {
//         return Math.round(206.9 - (0.67 * el));     
//     } else {
//         return -1;
//     }
    
// }

// let ages = arraCalc(arrAge, calAge);
// let fullAges = arraCalc(ages, fullAge);
// let rate = arraCalc(ages, maxHeartBeat);
// console.log(ages);
// console.log(fullAges);
// console.log(rate);

///////////////////////////////////////////////////////
///// Function - Function that returns a function
//////////////////////////////////////////////////////

// function interviewQuestions(job) {
//     if (job === 'designer') {
//         return function designerQuestion(name) {
//             console.log(name, ', ', 'What do you know about UX design?');
//         }
//     } else if (job === 'teacher') {
//         return function teacherQuestion(name) {
//             console.log('What course the you teach, ', name);
//         }
//     } else {
//         return function(name) {
//             console.log('Hello', name,', what do you do?');
//         }
//     }
// }

// let designer = interviewQuestions('designer');
// let teacher = interviewQuestions('teacher');
// designer('Samuel');
// teacher('Peter');
// interviewQuestions('designer')('Luis');

///////////////////////////////////////////////////////
///// Imediately invoked function expressions (IIFE)
//////////////////////////////////////////////////////

// (function () {
//     let score = Math.random() * 10;
//     console.log(score >= 5);
// })();

///////////////////////////////////////////////////////
///// Closure
//////////////////////////////////////////////////////

// function retirement(retirementAge) {
//     let a = ' years left before retirement';

//     return function(yearOfBirth) {
//         let age = 2019 - yearOfBirth;
//         console.log((retirementAge - age), a);
//     }
// }

// let retirementNG = retirement(65);
// let retirementUS = retirement(66);
// retirementNG(1999);
// retirementUS(1999);
// retirement(65)(1999);


// function interviewQuestions(job) {
//     return function(name) {
//         if (job === 'designer') {
//             console.log(name, ', ', 'What do you know about UX design?');
//         } else if (job === 'teacher') {
//             console.log('What course the you teach, ', name);
//         } else {
//             console.log('Hello', name,', what do you do?');
//         }
//     }
// }

// interviewQuestions('teacher')('Matheew');

///////////////////////////////////////////////////////
///// Function - Bind, call & apply
//////////////////////////////////////////////////////

// let john = {
//     name: 'John',
//     age: 26,
//     job: 'teacher',
//     presentation: function(style, timeOfDay) {
//         if (style === 'formal') {
//             console.log('Good ', timeOfDay,', ladies and gentlemen! I\'m ', this.name, 
//                  ', I\'m a ', this.job, ' and I\'m ', this.age, ' years old.');
//         } else if(style === 'friendly') {
//             console.log('Hey, what\'s up, I\m ', this.name, ', I\'m a '
//                 , this.job, ' and I\'m ', this.age, ' years old, have a nice ', timeOfDay);
//         }
//     }
// }

// let ruth = {
//     name: 'Ruth',
//     age: 27,
//     job: 'presenter'
// }

// john.presentation('formal', 'morning');
// john.presentation('friendly', 'morning');

// // Call
// john.presentation.call(ruth, 'formal', 'afternoon');
// // Bind
// let johnFriendly = john.presentation.bind(john, 'formal');
// johnFriendly('night');

// const years = [1990, 1993, 1978, 2000, 2002, 1980, 2012, 2004, 1997];

// const arraCalc = function(arr, fn) {
//     let arrRes = [];
//     for (let i = 0; i < arr.length; i++) {
//         arrRes.push(fn(arr[i]));
//     }
//     return arrRes;
// }

// let calAge = function(el) {
//     return 2019 - el;
// }

// function fullAge(limit, el) {
//     return el >= limit;
// }

// let ages = arraCalc(years, calAge);
// let fullAgeJapan = arraCalc(ages, fullAge.bind(this, 20));

// console.log(ages);
// console.log(fullAgeJapan);


///////////////////////////////////////////////////////
///// Coding Challege
//////////////////////////////////////////////////////

///////////////////////////////////////////////////////
///// My solution
//////////////////////////////////////////////////////

// const Question = function (question, answers, correct) {
//     this.question = question;
//     this.answers = answers;
//     this.correct = correct;
//     this.showQuestion = function() {
//         for(let i = 0; i < answers.length; i++) {
//             console.log(i + '.', answers[i]);
//         }
//     }

// };

// let q1 = new Question("What is Javascript?",
//      ['A city in LA', 'A programming language'],
//      1);

// let q2 = new Question("What is API?",
//      ['Action prototype instance', 'As product instruction', 'Application programming interface'],
//      2);

// let q3 = new Question("Array is an object?",
//      ['true', 'false'],
//      0);

// // Questions array
// let questions = [q1, q2, q3];

// function askQuestion() {
//     let correctCount = 0;
//     let total = questions.length;

//     while(true) {
//         let ran = Math.floor(Math.random() * questions.length);

//         console.log(questions[ran].question);
//         questions[ran].showQuestion();
//         console.log("Correct score:", correctCount + '/' + total);

//         let response = prompt("Answer the question, Enter 'quit' to end game");

//         if (response == 'quit') {
//             console.log("Game ended");
//             break;
//         } 

//         if (response == questions[ran].correct) {
//             correctCount += 1;
//             console.log("Correct Answer");
//             // Remove answer question from the array
//             questions.splice(ran, 1);
//         } else {
//             console.log("Wrong answer");
//         }

//         console.log("------------------------------");

//     }
// }

// askQuestion();

///////////////////////////////////////////////////////
///// Jonas (course instructor)'s solution
//////////////////////////////////////////////////////

(function(){
    const Question = function (question, answers, correct) {
        this.question = question;
        this.answers = answers;
        this.correct = correct;
        this.showQuestion = function() {
            for(let i = 0; i < answers.length; i++) {
                console.log(i + '.', answers[i]);
            }
        }
    };

    Question.prototype.displayQuestion = function () {
        console.log(this.question);

        for(let i = 0; i < this.answers.length; i++) {
            console.log(i + '.', this.answers[i]);
        }
    }

    Question.prototype.checkAnswer = function (ans, callback) {
        let sc;
        if (ans === this.correct) {
            console.log("Correct answer!");
            sc = callback(true);
        } else {
            console.log("Wrong answer, try again!");
            sc = callback(false);
        }

        this.displayScore(sc);
    }

    Question.prototype.displayScore = function (score) {
        console.log("Your current score: " + score);
        console.log("-----------------------------------");
    }

    let q1 = new Question("What is Javascript?",
        ['A city in LA', 'A programming language'],
        1);

    let q2 = new Question("What is API?",
        ['Action prototype instance', 'As product instruction', 'Application programming interface'],
        2);

    let q3 = new Question("Array is an object?",
        ['true', 'false'],
        0);

    let questions = [q1, q2, q3];

    function score() {
        let sc = 0;
        return function(correct) {
            if (correct) {
                sc++;
            }
            return sc;
        };
    }

    let keepScore = score();

    function nextQuestion() {
        let n = Math.floor(Math.random() * questions.length);

        questions[n].displayQuestion();

        let answer = prompt("Please select the right answer");

        if (answer !== 'exit') {
            questions[n].checkAnswer(parseInt(answer), keepScore);
            nextQuestion();
        }
    }
    nextQuestion();
})();