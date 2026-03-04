// let age = prompt("Enter you Age, Please!");

// if (age >= 18) {
//     console.log("You are adult");
// } else if (age >= 13 && age <= 17) {
//     console.log("You are in Adolescence Period");
// } else {
//     console.log("You are a Child");
// }

// let sum = 0;
// for(let i = 1; i <=100; i--){
//     sum = sum + i;
//     console.log("Sum =",sum);
// }

// let student = {
//     name: "Shrista Magranti",
//     Gender:"Female",
//     Gpa:3.88,
//     isPass:true
// };

// for(let key in student){\
//     console.log("Key :", key , "Value :",student[key]);
// }

// for(let num = 0; num <= 100; num++){
//     if( num%2 === 0 ){
//         console.log("Num :", num);
//     }else{
//         console.log("ODD NUM");
//     }
// }

// let realN = 34;
// let num = prompt("Enter a Number");
// if( realN === num ){
//     console.log("You Entered Correct Number!");
// }

// let winNum = "9679";   
// let num = prompt("Enter a 4 digit number");

// while (winNum !== num) {
//     num = prompt("You entered wrong number, try again");
// }

// console.log("You won the game");

// let str = "Samir";
// console.log("Length :",str.length );

// let marks = [10,50,90,40,60];

// let sum = 0;

// for(let val of marks){
//     sum += val;
// }

// let avg = sum / 5;
// console.log(`AVG marks of the student is ${avg}`);
// console.log(sum);

// let MP = [250,645,300,900,500];

// let idx = 0;
// for(let val of MP){
//     console.log(`The value of items ${idx} : ${val}`);
//     let offer = val / 10;
//     MP[idx] = MP[idx] - offer;
//     console.log(`Value after Offer = ${MP[idx]}`);
//     idx++;
// }

// let arr = ["Bloomberg","Microsoft","Uber","Google","IBM","Net"];
// // company = arr.shift();

// //  console.log(company);
// //  console.log(arr);

// //  arr.splice(2,1,"Ola");
// //  console.log(arr);

// arr.push("Amazon");
// console.log(arr);

// let N = 10403;   // number to factor
// let a = 2;    // random number less than N

// let remainder = 1; // start with a^0 mod N
// let r;             // to store the period

// // loop to find period r
// for (let i = 1; i <= N; i++) {
//     remainder = (remainder * a) % N; // compute a^i mod N step by step
//     if (remainder === 1) {           // if remainder is 1 → period found
//         r = i;                        // store period
//         break;                        // exit loop
//     }
// }

// console.log("Period r = " + r);      // print the period

// sum of two numbers

// function sum(x,y){
//     console.log(x+y);
// }


// sum(10,500);


// function countvowles (str){
//     let count = 0;
//     for(const char of str){
//         if(
//             char === "a" || char === "e" || char === "i" || char === "o" || char === "u" 
//                )
//                count++;
//     }
//     console.log(count);
// }

// countvowles("Samir");


// const vowles =(str) => {
//     let count = 0;
//     let foundVowels = [];

//     for(const char of str){
//         if(
//             char === "a" || char === "e" || char === "i" ||
//             char === "o" || char === "u" ||
//             char === "A" || char === "E" || char === "I" ||
//             char === "O" || char === "U"
//         )
//             {
//                 count++;
//                 foundVowels.push(char);
//             }
//     }

//     console.log("Vowel count:", count);
//     console.log("Vowels present:", foundVowels.join(", "));
// }

// vowles("Samir Andhikari");

// let newBtn = document.createElement("Button");
// newBtn.innerText = "Click For Further Info!";
// newBtn.style.color = "White";
// newBtn.style.backgroundColor = "Red";
// let div = document.querySelector("#div").before(newBtn);

// let Para = document.querySelector("p")
// Para.getAttribute("class");
// Para.setAttribute("class", "newHI")

// let btn = document.querySelector("button");

// btn.addEventListener("click", () => {
//     let age = prompt("What is your age?");
//     age = Number(age);

//     if (age <= 0 || age >= 150) {
//         console.log("Sorry, I think you mistyped 😅");
//     } else if (age < 18) {
//         console.log("You are in Teen Age 👦🧒");
//     } else if (age >= 18 && age < 60) {
//         console.log("You are in Adulthood and Working Age 💼🔥");
//     } else if (age >= 60 && age < 100                                                                                                           ) {
//         console.log("You are in Old Age and Retried👴👵");
//     } else if(age >= 100){
//         console.log("You made Century in age, now you are not able to move like before. 🧓🎉");
//     }

//     console.log("Thank you for choosing US! 🙏");
// });


// let btn = document.createElement("Button");
// btn.textContent = "Click Me!"; 
// document.body.append(btn);

// btn.addEventListener ("click", () => {
//     console.log("Handler 1, activated");
// });

// btn.addEventListener ("click", () => {
//     console.log("Handler 2, activated");
// });

// const handler3 = () =>{
//     console.log("Handler 3, activated ");
// } 
// btn.addEventListener("click",handler3);

// btn.addEventListener ("click", () => {
//     console.log("Handler 4, activated");
// }); 

// btn.removeEventListener("click",handler3);

// let btn = document.querySelector("#dark");
// btn.addEventListener("click", () => {
//      document.body.style.backgroundColor = "black";
// });

// btn.addEventListener("dblclick", () => {
//     document.body.style.backgroundColor = "#3B3B3B"
// })

let btn = document.querySelector("#dark");
let currmode = "dark";

btn.addEventListener ("click", () =>{
    if (currmode === "dark"){
    document.body.style.backgroundColor = "Black";
    currmode = "light";
} else{
    document.body.style.backgroundColor = "White";
    currmode = "dark";
}}) 


// const student = {
//     fullname : "Samir Adhikari",
//     marks : "100",
//     printmark: function () {
//         console.log("The mark is ", this.marks);
//     }
// }

class BMW {
    constructor(Brand, Horsepower, Torque) {
        console.log("HALO!");  
        this.BrandName = Brand;
        this.HPpower = Horsepower;
        this.NMTorque = Torque;
    }
}


let M4Comp = new BMW("M4 Competition", "503 hp", "650 Nm");
let M8Comp = new BMW("M8 Competition", "591 hp", "750 Nm");

console.log(M4Comp);
console.log(M8Comp);

// const URL = "https://official-joke-api.appspot.com/random_joke";

// const getJokes = async () => {
//     console.log("Getting Data.......");
//     let response = await fetch(URL);
//     let data = await response.json();
//     console.log(data.setup);
//     console.log(data.punchline);
// }

// getJokes();

// function fetchData(value, next) {
//     setTimeout(() => {
//         console.log("Data is", value);
//         if (next) {
//             next();
//         }
//     }, 2000);
// }

// fetchData(1, () => {
//     fetchData(2);
// });
