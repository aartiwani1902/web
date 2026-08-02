document.addEventListener("DOMContentLoaded", () => {

    initFloatingHearts();
    initMusic();
    initSadButton();
    initCounters();

});

// ======================================
// ENTER BUTTON
// ======================================

const enterBtn = document.getElementById("enterBtn");

if (enterBtn) {

    enterBtn.addEventListener("click", () => {

        document
            .getElementById("reasons")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}

function initFloatingHearts() {

    const container = document.querySelector(".floating-hearts");

    if (!container) return;

    setInterval(() => {

        const heart = document.createElement("span");

        heart.innerHTML = [
            "💖",
            "💕",
            "💗",
            "🌸",
            "✨"
        ][Math.floor(Math.random() * 5)];

        heart.style.left = Math.random() * 100 + "%";

        heart.style.fontSize =
            16 + Math.random() * 20 + "px";

        heart.style.animationDuration =
            6 + Math.random() * 8 + "s";

        container.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 14000);

    }, 500);

}

function initSadButton() {

    const button =
        document.getElementById("sadBtn");

    const message =
        document.getElementById("sadMessage");

    if (!button) return;
    button.addEventListener("click", () => {
        message.style.display = "block";
        confetti({
            particleCount:120,
            spread:90,
            origin:{
                y:0.6
            }
        });
    });

}

function initCounters(){

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const target=+counter.dataset.target;

let count=0;

const speed=target/120;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count);

requestAnimationFrame(update);

}

else{

counter.innerText=target;

}

};

update();

});

}


const quizData = [

{
question:"Who is the cutest person?",
answers:[
"Me 😎",
"You ❤️",
"Both of us 🥹",
"Our Teddy 🧸"
],
correct:1
},

{
question:"Our friendship deserves...",
answers:[
"100 Stars ⭐",
"Infinite Hearts ❤️",
"A Movie 🎬",
"A Holiday ✈️"
],
correct:1
},

{
question:"What should we always do together?",
answers:[
"Masti 🤪",
"Eat Food 🍕",
"Laugh 😂",
"Everything ❤️"
],
correct:3
},

{
question:"What is our strongest bond?",
answers:[
"Trust 🤝",
"Memories 📸",
"Love ❤️",
"Everything Above 💖"
],
correct:3
},
{
question:"🎶 Which is our favorite song?",
answers:[
"Ae dil mushkil",
"Aashiq Tera",
"Khamoshiyan",
"Pal pal dil ke pass"
],
correct:1
},

{
question:"🌸 What's my favorite thing about you?",
answers:[
"Your smile 😊",
"Your drama ❤️",
"Your anger 😡",
"Everything 💖"
],
correct:3
},

{
question:"📸 Which memory is my favorite?",
answers:[
"Our first selfie 🤳",
"Our funny moments 😂",
"Our nonsense talks 🫂",
"Every memory ❤️"
],
correct:3
},

{
question:"💌 What are you to me?",
answers:[
"My Best Friend ❤️",
"My Family 🫂",
"My Safe Place 🌸",
"All of the Above 💖"
],
correct:3
},

{
question:"Will you always be my best friend?",
answers:[
"Yes ❤️",
"No 🥹",
"Forever ❤️",
"Always & Forever ❤️"
],
correct:3
}
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const answerButtons = document.querySelectorAll(".answer-btn");
const nextButton = document.getElementById("nextQuestion");
const result = document.getElementById("quizResult");

loadQuestion();

function loadQuestion(){

if(currentQuestion>=quizData.length){

showResult();

return;

}

const current=quizData[currentQuestion];

question.innerHTML=current.question;

answerButtons.forEach((button,index)=>{

button.innerHTML=current.answers[index];

button.disabled=false;

button.style.background="";

button.style.color="";

});

nextButton.style.display="none";

}

answerButtons.forEach((button,index)=>{

button.addEventListener("click",()=>{

const correct=
quizData[currentQuestion].correct;

answerButtons.forEach(btn=>btn.disabled=true);

if(index===correct){

button.style.background="#4CAF50";

button.style.color="white";

score++;

}

else{

button.style.background="#ff4f8b";

button.style.color="white";

answerButtons[correct].style.background="#4CAF50";

answerButtons[correct].style.color="white";

}

nextButton.style.display="inline-block";

});

});

nextButton.addEventListener("click",()=>{

currentQuestion++;

loadQuestion();

});

function showResult(){

question.style.display="none";

document.getElementById("answers").style.display="none";

nextButton.style.display="none";

result.innerHTML=`

<h2>🎉 Quiz Completed!</h2>

<br>

<h1>${score}/${quizData.length}</h1>

<p>

No matter what the score is...

You'll always be my

<b>Jigar ka Tukdaa❤️</b>

</p>

`;
confetti({
particleCount:250,
spread:120,
origin:{y:.6}
});

}


const openLetterBtn = document.getElementById("openLetter");
const letterContent = document.getElementById("letterContent");

if(openLetterBtn){
openLetterBtn.addEventListener("click",()=>{
letterContent.style.display="block";
letterContent.scrollIntoView({
behavior:"smooth",
block:"center"
});

confetti({
particleCount:180,
spread:100,
origin:{y:0.6}
});

});

}


const giftBtn = document.getElementById("giftBtn");
const giftMessage = document.getElementById("giftMessage");

if(giftBtn){

giftBtn.addEventListener("click",()=>{

giftMessage.style.display="block";

giftMessage.scrollIntoView({

behavior:"smooth"

});

confetti({

particleCount:350,

spread:160,

origin:{y:0.6}

});


setTimeout(()=>{

confetti({

particleCount:150,

angle:60,

spread:70,

origin:{x:0}

});

confetti({

particleCount:150,

angle:120,

spread:70,

origin:{x:1}

});

},500);

});

}

const spinBtn = document.getElementById("spinBtn");
const wheel = document.getElementById("wheelCircle");
const wheelResult = document.getElementById("wheelResult");

const rewards=[

"🤗 Unlimited Hugs",

"🍫 Chocolate Treat",

"🎬 Movie Date",

"🍗 KFC Treat ",

"⭐ One Thing that You Want",

"🌸 One Surprise Gift",

"❤️ Forever Best Friends",

"📸 Selfie Session"

];

let currentRotation=0;

if(spinBtn){

spinBtn.addEventListener("click",()=>{

const randomDegree=
3600+Math.floor(Math.random()*360);

currentRotation+=randomDegree;

wheel.style.transform=
`rotate(${currentRotation}deg)`;

spinBtn.disabled=true;

setTimeout(()=>{

const reward=
rewards[
Math.floor(
Math.random()*rewards.length
)
];

wheelResult.innerHTML=

`🎉 You Won:<br><br><b>${reward}</b>`;

spinBtn.disabled=false;

confetti({

particleCount:220,

spread:100

});

},4200);

});

}
// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealElements = document.querySelectorAll(
"section,.reason-card,.timeline-card,.wish,.stat-card"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";
entry.target.style.transform="translateY(0)";

}

});

},{
threshold:0.15
});

revealElements.forEach(element=>{

element.style.opacity="0";
element.style.transform="translateY(70px)";
element.style.transition="all .8s ease";

observer.observe(element);

});

// ======================================
// ACTIVE NAVBAR LINK
// ======================================

const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const top=section.offsetTop-120;

if(window.scrollY>=top){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});

// // ======================================
// // CURSOR SPARKLES
// // ======================================

// document.addEventListener("mousemove",(e)=>{

// const sparkle=document.createElement("div");

// sparkle.innerHTML="✨";

// sparkle.style.position="fixed";

// sparkle.style.left=e.clientX+"px";

// sparkle.style.top=e.clientY+"px";

// sparkle.style.pointerEvents="none";

// sparkle.style.fontSize="14px";

// sparkle.style.zIndex="9999";

// sparkle.style.transition="all 1s linear";

// document.body.appendChild(sparkle);

// setTimeout(()=>{

// sparkle.style.transform="translateY(-40px)";
// sparkle.style.opacity="0";

// },10);

// setTimeout(()=>{

// sparkle.remove();

// },1000);

// });

// ======================================
// FRIENDSHIP QUOTES
// ======================================

const friendshipQuotes=[

"❤️ Thank you for always being there.",

"🌸 Friends like you are rare.",

"🫂 You're my safe place.",

"😊 Your smile makes everything better.",

"💖 Every memory with you is precious.",

"✨ Forever grateful for our friendship.",

"🌈 Life is brighter because of you.",

"🥹 You'll always be my favorite person.",

"🥹 Without you my life is boringg"

];

const quoteBox=document.createElement("div");

quoteBox.id="quoteBox";

quoteBox.style.position="fixed";
quoteBox.style.bottom="25px";
quoteBox.style.right="25px";
quoteBox.style.padding="15px 22px";
quoteBox.style.background="rgba(255,255,255,.9)";
quoteBox.style.borderRadius="15px";
quoteBox.style.boxShadow="0 10px 25px rgba(0,0,0,.15)";
quoteBox.style.color="#ff4f8b";
quoteBox.style.fontWeight="700";
quoteBox.style.zIndex="999";
quoteBox.style.maxWidth="260px";

document.body.appendChild(quoteBox);

function changeQuote(){

const random=

friendshipQuotes[
Math.floor(Math.random()*friendshipQuotes.length)
];

quoteBox.innerHTML=random;

}

changeQuote();

setInterval(changeQuote,7000);
// ======================================
// MEMORY IMAGE POPUP
// ======================================

const memoryImages = document.querySelectorAll(".timeline-card img");

memoryImages.forEach((image)=>{

image.style.cursor="pointer";

image.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.style.position="fixed";
overlay.style.top="0";
overlay.style.left="0";
overlay.style.width="100%";
overlay.style.height="100%";
overlay.style.background="rgba(0,0,0,.85)";
overlay.style.display="flex";
overlay.style.justifyContent="center";
overlay.style.alignItems="center";
overlay.style.zIndex="99999";

const popup=document.createElement("img");

popup.src=image.src;

popup.style.maxWidth="90%";
popup.style.maxHeight="90%";
popup.style.borderRadius="20px";
popup.style.boxShadow="0 20px 40px rgba(255,255,255,.2)";

overlay.appendChild(popup);

overlay.addEventListener("click",()=>{

overlay.remove();

});

document.body.appendChild(overlay);

});

});

// ======================================
// HERO TYPING EFFECT
// ======================================

const heroTitle=document.querySelector(".hero-content h2");

if(heroTitle){

const text=heroTitle.innerText;

heroTitle.innerHTML="";

let i=0;

function typing(){

if(i<text.length){

heroTitle.innerHTML+=text.charAt(i);

i++;

setTimeout(typing,70);

}

}

typing();

}

// ======================================
// SMOOTH NAVIGATION
// ======================================

document.querySelectorAll('nav a').forEach(link=>{

link.addEventListener("click",(e)=>{

e.preventDefault();

const target=document.querySelector(link.getAttribute("href"));

if(target){

target.scrollIntoView({

behavior:"smooth"

});

}

});

});

// ======================================
// DOUBLE CLICK EASTER EGG ❤️
// ======================================

document.body.addEventListener("dblclick",()=>{

confetti({

particleCount:500,

spread:180,

origin:{y:0.5}

});

const message=document.createElement("div");

message.innerHTML="💖 Forever Best Friends 💖";

message.style.position="fixed";
message.style.top="50%";
message.style.left="50%";
message.style.transform="translate(-50%,-50%)";
message.style.padding="25px 40px";
message.style.background="#ffffff";
message.style.color="#ff4f8b";
message.style.fontSize="30px";
message.style.fontWeight="700";
message.style.borderRadius="20px";
message.style.boxShadow="0 20px 40px rgba(0,0,0,.25)";
message.style.zIndex="999999";

document.body.appendChild(message);

setTimeout(()=>{

message.remove();

},2500);

});

// ======================================
// RANDOM HEART BURST
// ======================================

setInterval(()=>{

confetti({

particleCount:20,

spread:35,

startVelocity:15,

origin:{
x:Math.random(),
y:Math.random()*0.5
},

colors:[
"#ff4f8b",
"#ff80b5",
"#ffc2d1",
"#ffffff"
]

});

},18000);


const heroHeading = document.querySelector(".hero-content h1");

if(heroHeading){

    const hour = new Date().getHours();

    let greeting = "";

    if(hour < 12){

        greeting = "🌞 Good Morning";

    }else if(hour < 17){

        greeting = "☀️ Good Afternoon";

    }else{

        greeting = "🌙 Good Evening";

    }

    const greetingElement = document.createElement("h3");

    greetingElement.innerHTML =
        `${greeting}, Chintu ❤️`;

    greetingElement.style.color = "#ff4f8b";
    greetingElement.style.marginBottom = "15px";
    greetingElement.style.fontSize = "26px";

    heroHeading.parentNode.insertBefore(
        greetingElement,
        heroHeading
    );

}

// ---------- Page Title Animation ----------

const originalTitle = document.title;

window.addEventListener("blur",()=>{

    document.title =
    "🥺 Come Back Chintu ❤️";

});

window.addEventListener("focus",()=>{

    document.title =
    originalTitle;

});

// ---------- Countdown ----------
// Change this date whenever needed

const friendshipDate = new Date("August 2, 2026 00:00:00").getTime();

const countdown = document.createElement("div");

countdown.id = "countdown";

countdown.style.position = "fixed";
countdown.style.left = "20px";
countdown.style.bottom = "20px";
countdown.style.background = "#ffffff";
countdown.style.padding = "15px";
countdown.style.borderRadius = "15px";
countdown.style.boxShadow = "0 10px 25px rgba(0,0,0,.15)";
countdown.style.color = "#ff4f8b";
countdown.style.fontWeight = "600";
countdown.style.zIndex = "999";

document.body.appendChild(countdown);

function updateCountdown(){

    const now = new Date().getTime();

    const distance =
    friendshipDate - now;

    if(distance <= 0){

        countdown.innerHTML =
        "🎉 Happy Friendship Day ❤️";

        return;
    }

    const hours =
    Math.floor(
    (distance%(1000*60*60*24))
    /(1000*60*60));

    const minutes =
    Math.floor(
    (distance%(1000*60*60))
    /(1000*60));

    countdown.innerHTML =
    `⏳ ${hours}h ${minutes}m`;

}

updateCountdown();

setInterval(updateCountdown,60000);

// ---------- Welcome Toast ----------

setTimeout(()=>{

const toast=document.createElement("div");

toast.innerHTML=
"💖 Welcome to Chintu Universe 💖";

toast.style.position="fixed";
toast.style.top="25px";
toast.style.right="25px";
toast.style.padding="18px 28px";
toast.style.background="#ff4f8b";
toast.style.color="white";
toast.style.borderRadius="15px";
toast.style.boxShadow="0 15px 35px rgba(0,0,0,.25)";
toast.style.zIndex="999999";
toast.style.fontWeight="600";

document.body.appendChild(toast);

setTimeout(()=>{

toast.style.opacity="0";
toast.style.transition=".5s";

setTimeout(()=>{

toast.remove();

},500);

},3500);

},1500);


console.log("%c❤️ Happy Friendship Day ❤️",
"font-size:28px;color:#ff4f8b;font-weight:bold;");

console.log("%cThis website was made with lots of love 💖",
"font-size:16px;color:#ff7eb3;");

