// // const fname = 'tijani' ;
// // const lname = 'alhassan' ;
// // let name = fname + " " + lname
// // document.write (name)
// let name = 'tijani' , carName = 'ferrari' , model = 2015 ;
// console.log (name, carName,model)

// BigInt
// let bigNumber = 12345678901234567891234567890n;
// let anotherBig = BigInt(99999999999999999999999999999999999)
// console.log(bigNumber);
// console.log(anotherBig)

// boolean
// let age = 20;
// let votingAge = 18;

// let canVote = false;
// if (age >= votingAge){
//     canVote = true
// }
// console.log('Age', age)
// console.log("Can Vote:", canVote)

// Array
// let fruits = ["apple", "banana", "mango", "orange", "lemon"];
// alert(fruits[3])

// Typeof
// let name = "John Doe";
// let age = 25;
// let isStudent = true;
// let scores = [90,85,88];

// console.log (typeof name);
// console.log(typeof age);
// console.log(typeof isStudent);
// console.log(typeof scores);

// Math Rounding Methods
// let num1 = 4.7;
// let num2 = 4.3;
// let num3 = 4.7;


// console.log("math.round(num1):", Math.round(num1));  // 5 (rounds to nearest)
// console.log("math.round(num1):", Math.round(num2));  // 4

// console.log("Math.ceil(num2):", Math.ceil(num2));  // 5 (rounds UP)
// console.log("Math.ceil(num3):", Math.ceil(num3));  // -4

// console.log("Math.floor(num1:)", Math.floor(num1)); // 4 (rounds DOWN)
// console.log("Math.floor(num3:)", Math.floor(num3));  // -5

// console.log("Math.trunc(num1):", Math.trunc(num1));  // 4 (removes decimail)
// console.log("Math.trunc(num3):", Math.trunc(num3));  // -4

// sign
// let a = 10
// let b = 3

// let addition = a + b
// console.log("addition:", addition) ;

// let subtraction = a - b 
// console.log("sustraction:", subtraction) ;

// let division = a/b
// console.log("division:", division) ;

// let modulus = a % b
// console.log("modulus:", modulus) ;

// let exponentiation = a ** b
// console.log("exponentiation:", exponentiation) ;

// let x = 5 ;
// x++;
// console.log("increment:", x) ;

// x--;
// console.log("decrement:", x) ;

// let scores = 20
// score += 10
// console.log("add & assign:", score) ;

// let balance = 100 ;
// balance -= 20 ;
// console.log("subtract & assign:", balance) ;

// Math.pow

// let base = 5;
// let exponent = 3;

// let result = Math.pow(base,exponent);
// console.log("power:", result);

// math.sqrt
// console.log("Square Root of 16:", Math.sqrt(16)) ;
// console.log("Square Root of 25:", Math.sqrt(25)) ;

// math.abs
// console.log("Absolute Value of 10:", Math.abs(10)) ;
// console.log("Absolute Value of -5:", Math.abs(-5)) ;

// math.min and math.max

// let score1 = 85;
// let score2 = 92;
// let score3 = 78;

// let heighestScore = Math.max(score1, score2, score3);
// let lowestscore = Math.min(score1, score2, score3);
// window.alert( "HighestScore:" + heighestScore);
// document.write("LowestScore:" + lowestscore);
// math.random

// let dieRoll = Math.floor(Math.random()* 6) + 1;
// let randomPercent = Math.random() * 100;
// let randomBoolea = Math.random() < 0.5;
// window.alert("Die Roll:" + dieRoll);
// document.write("Random Percent:" + randomPercent.toFixed(2) + "%<br>");
// document.write("Random Boolean:" + randomBoolean + "<br>");

// Math.log
// document.write("logarithm of 1:", Math.log(1) + "<br>")
// document.write("logarithm of 10:", Math.log(10) + "<br>")
// document.write("logarithm of 100:" ,Math.log(100) + "<br>")

// let text1 = "hello";
// let text2 = "world";
// let text3 = text1.concat("hello",text2),
// function SubmitName() {
//     let firstname = document.getElementById('firstname').value;
//     let lastname = document.getElementById('lastname').value;
//     let msg = "Your name is" + firstname +", " +lastname;
//     document.getElementById('result').innerText = msg;
// }

function calculateGrade() {
    let score = parseInt(document.getElementById("score").value);
    let extraCredit = document.getElementById("extraCredit").value === "true";

    let grade = "";
    let comment = "";
    let honors = false;

// check for valid score
if(isNaN(score) || score < 0 || score > 100){
    document.getElementById("result").innerText = "Please enter a valid score between 0 - 100.";
    return;
}

// Calculate grade using if-else
    if (score>=90){
        grade= "A";
        comment= "Excellent work!";
    }else if (score >= 80){
        grade = "B";
        comment = "Great job!";
    } else if(score >=70){
        grade = "C";
        comment = "Good effort!";
    } else if(score >= 60){
        grade = "D";
        comment = "Needs improvement.";
    } else{
        grade = "F";
        comment = "Failed.";
    }
    // HONNOR eligibility using logical operators

honors = (grade == "A" || grade === "B") && extraCredit

// using ternary operator for result display
let honorMessage = honors ? "Congratulations! You are eligible for honnor.": "keep working hard!";

// Exta: Using switch for feedback based on grade
let extraFeedback;
switch (grade){
    case "A":
        extraFeedback ="You should apply for scholarships!" ;
        break;
         case "B":
        extraFeedback ="Try pushing for an A next time!" ;
        break;
         case "C":
        extraFeedback ="You are doing ok, but there's room for improvement!" ;
        break;
         case "D":
        extraFeedback ="Don't give up, try again!" ;
        break;
        default:
            extraFeedback = "don't read again go and learn handwork!"
}
    // Display the result
    document.getElementById("result").innerHTML = `
    score: ${score} <br>
    grade: ${grade} <br>
    comment: ${comment} <br>
    ${honorMessage} <br>
    ${extraFeedback}  `
    // document.getElementById("result").innerText = `Grade: ${grade}\nComment: ${comment}`;
}