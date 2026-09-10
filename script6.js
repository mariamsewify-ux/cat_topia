const searchBtn=document.getElementById("searchBtn");
const searchInput=document.getElementById("searchInput");

if(searchBtn&&searchInput){
searchBtn.addEventListener("click",function(){
if(searchInput.style.display==="none"||searchInput.style.display===""){
searchInput.style.display="block";
searchInput.focus();
}else{
searchInput.style.display="none";
}
});

searchInput.addEventListener("keydown",async function(event){
if(event.key!=="Enter")return;
const searchValue=searchInput.value.trim().toLowerCase();
if(searchValue===""){
alert("Please type something to search 🐾");
return;
}

const pages=[
{name:"Breeds",file:"breeds.html",keywords:["breed","breeds","persian","siamese","british","british shorthair","maine","maine coon","bengal","ragdoll"]},
{name:"Care",file:"care.html",keywords:["care","feeding","food","hydration","water","grooming","exercise","vet","vet care","safe environment"]},
{name:"Gallery",file:"gallery.html",keywords:["gallery","cat gallery","photos","pictures","images","cats"]},
{name:"Quiz",file:"quiz.html",keywords:["quiz","cat quiz","questions","score","test","knowledge"]},
{name:"Shop",file:"shop.html",keywords:["shop","products","product","cat tower","backpack","litter","litter box","feeder","automatic feeder","grooming brush","paw balm","toothpaste","dry food","harness","leash","collar","shampoo","hygiene"]},
{name:"Home",file:"index.html",keywords:["home","catopia","life is better with cats"]}
];

let foundPage=null;

for(let i=0;i<pages.length;i++){
const page=pages[i];
for(let j=0;j<page.keywords.length;j++){
if(page.keywords[j]===searchValue){
foundPage=page;
break;
}
}
if(foundPage)break;
}

if(!foundPage){
for(let i=0;i<pages.length;i++){
const page=pages[i];
for(let j=0;j<page.keywords.length;j++){
if(searchValue.includes(page.keywords[j])||page.keywords[j].includes(searchValue)){
foundPage=page;
break;
}
}
if(foundPage)break;
}
}

if(foundPage){
window.location.href=foundPage.file;
return;
}

const files=["index.html","breeds.html","care.html","gallery.html","quiz.html","shop.html"];

for(let i=0;i<files.length;i++){
try{
const response=await fetch(files[i]);
const html=await response.text();
const parser=new DOMParser();
const doc=parser.parseFromString(html,"text/html");
const text=doc.body.innerText.toLowerCase();
if(text.includes(searchValue)){
window.location.href=files[i];
return;
}
}catch(error){
console.log("Could not search "+files[i]);
}
}

alert("Sorry, we couldn't find anything 🐱\nTry another word.");
});
}
const questions = [
{
question: "How many hours do cats usually sleep per day?",
answers: ["2–4 hours", "5–7 hours", "12–16 hours", "20–22 hours"],
correct: 2
},
{
question: "What do cats use their whiskers for?",
answers: ["Only for decoration", "To help sense their surroundings", "To hear sounds", "To clean their fur"],
correct: 1
},
{
question: "Which sense is especially strong in cats?",
answers: ["Taste", "Smell", "Touch", "Hearing"],
correct: 3
},
{
question: "What is a baby cat called?",
answers: ["Puppy", "Kitten", "Cub", "Calf"],
correct: 1
},
{
question: "Why do cats purr?",
answers: ["They only purr when hungry", "They can purr when relaxed or communicating", "They purr only when sleeping", "They purr to scare other animals"],
correct: 1
}
];
let currentQuestion = 0;
let score = 0;
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const progressBar = document.getElementById("progressBar");
const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const resultText = document.getElementById("resultText");
const resultMessage = document.getElementById("resultMessage");
const restartBtn = document.getElementById("restartBtn");
function showQuestion() {
const current = questions[currentQuestion];
questionNumber.textContent = `🐾 Question ${currentQuestion + 1} of ${questions.length}`;
scoreElement.textContent = `Score: ${score} ☆`;
questionElement.textContent = current.question;
answersElement.innerHTML = "";
nextBtn.disabled = true;
const progress = ((currentQuestion + 1) / questions.length) * 100;
progressBar.style.width = `${progress}%`;
current.answers.forEach((answer, index) => {
const button = document.createElement("button");
button.classList.add("answer-btn");
button.textContent = answer;
button.addEventListener("click", function() {
selectAnswer(button, index);
});
answersElement.appendChild(button);
});
}
function selectAnswer(selectedButton, selectedIndex) {
const current = questions[currentQuestion];
const allButtons = document.querySelectorAll(".answer-btn");
allButtons.forEach(button => {
button.disabled = true;
button.style.cursor = "not-allowed";
});
if (selectedIndex === current.correct) {
selectedButton.classList.add("correct");
score++;
scoreElement.textContent = `Score: ${score} ☆`;
} else {
selectedButton.classList.add("wrong");
allButtons[current.correct].classList.add("correct");
}
nextBtn.disabled = false;
}
nextBtn.addEventListener("click", function() {
currentQuestion++;
if (currentQuestion < questions.length) {
showQuestion();
} else {
showResult();
}
});
function showResult() {
quizBox.style.display = "none";
resultBox.style.display = "block";
resultText.textContent = `You scored ${score} out of ${questions.length}!`;
if (score === questions.length) {
resultMessage.textContent = "🐱 Purr-fect! You really know your cats! 💗";
} else if (score >= 3) {
resultMessage.textContent = "🐾 Great job! You know cats pretty well!";
} else {
resultMessage.textContent = "😺 Good try! Maybe it's time to learn more about cats!";
}
}
restartBtn.addEventListener("click", function() {
currentQuestion = 0;
score = 0;
resultBox.style.display = "none";
quizBox.style.display = "block";
showQuestion();
});
showQuestion();
const contactForm=document.querySelector(".contact-form");

if(contactForm){
contactForm.addEventListener("submit",function(event){
event.preventDefault();
const name=document.getElementById("name").value.trim();
const email=document.getElementById("email").value.trim();
const message=document.getElementById("message").value.trim();

if(name===""||email===""||message===""){
alert("Please fill in all fields 🐾");
return;
}

if(!email.includes("@")){
alert("Please enter a valid email address 📧");
return;
}

alert("Thank you, "+name+"! Your message has been sent successfully 🐱💗");
contactForm.reset();
});
}