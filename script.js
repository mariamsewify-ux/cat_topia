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

const viewGallery=document.getElementById("viewGallery");
const galleryModel=document.getElementById("galleryModel");
const largeImage=document.getElementById("lareImage");
const closeGallery=document.getElementById("closeGallery");
const prevGallery=document.getElementById("prevGallery");
const nextGallery=document.getElementById("nextGallery");
const galleryImages=document.querySelectorAll(".gallery-images img");

let currentImage=0;
let images=[];

galleryImages.forEach(function(image){
images.push(image.src);
});

if(viewGallery&&galleryModel&&largeImage){
viewGallery.addEventListener("click",function(event){
event.preventDefault();
currentImage=0;
largeImage.src=images[currentImage];
galleryModel.style.display="flex";
});
}

if(nextGallery&&largeImage){
nextGallery.addEventListener("click",function(){
currentImage++;
if(currentImage>=images.length)currentImage=0;
largeImage.src=images[currentImage];
});
}

if(prevGallery&&largeImage){
prevGallery.addEventListener("click",function(){
currentImage--;
if(currentImage<0)currentImage=images.length-1;
largeImage.src=images[currentImage];
});
}

if(closeGallery&&galleryModel){
closeGallery.addEventListener("click",function(){
galleryModel.style.display="none";
});
}
const productCards=document.querySelectorAll(".product-card");
const categories=document.querySelectorAll(".category");

productCards.forEach(function(card){
const heart=card.querySelector(".heart-btn");
const button=card.querySelector(".product-btn");

heart.addEventListener("click",function(){
heart.classList.toggle("active");
heart.textContent=heart.classList.contains("active")?"♥":"♡";
});

button.addEventListener("click",function(event){
event.preventDefault();

const productName=card.querySelector("h3").textContent;
const price=card.querySelector(".price").textContent;

alert(productName+" has been added to your cart 🛒🐱\nPrice: "+price);
});
});

categories.forEach(function(category){
category.addEventListener("click",function(){

const selectedCategory=category.querySelector("h3").textContent.toUpperCase();

productCards.forEach(function(card){

const productCategory=card.querySelector(".product-category").textContent;

if(selectedCategory==="TOYS"){
card.style.display="none";
}else if(productCategory===selectedCategory){
card.style.display="block";
}else{
card.style.display="none";
}

});
});
});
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