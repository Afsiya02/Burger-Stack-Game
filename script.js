const stack = document.getElementById("stack");
const scoreText = document.getElementById("score");

let score = 0;
let speed = 3;
let direction = 1;
let moving = null;
let layers = [];

const GAME_WIDTH = 420;

const ingredients = [

{emoji:"🍞",size:90},
{emoji:"🥬",size:70},
{emoji:"🧀",size:75},
{emoji:"🥩",size:85},
{emoji:"🍅",size:80},
{emoji:"🧅",size:70},
{emoji:"🥓",size:75},
{emoji:"🍞",size:90}

];

let level = 0;

/* BASE */

function createBase(){

const base = document.createElement("div");

base.className = "ingredient";

base.innerHTML = ingredients[0].emoji;

base.style.fontSize =
ingredients[0].size + "px";

base.style.width =
ingredients[0].size + "px";

base.style.height =
ingredients[0].size + "px";

const x =
(GAME_WIDTH - ingredients[0].size)/2;

base.style.left = x + "px";
base.style.bottom = "0px";

stack.appendChild(base);

layers.push({
x:x,
width:ingredients[0].size
});

level = 1;

createMoving();
}

/* MOVING INGREDIENT */

function createMoving(){

if(level >= ingredients.length){

winGame();
return;
}

const item = ingredients[level];

const div =
document.createElement("div");

div.className =
"ingredient moving";

div.innerHTML =
item.emoji;

div.style.fontSize =
item.size + "px";

div.style.width =
item.size + "px";

div.style.height =
item.size + "px";

div.style.left = "0px";

stack.appendChild(div);

moving = {
el:div,
x:0,
width:item.size
};

}

/* ANIMATION */

function animate(){

if(moving){

moving.x += speed * direction;

if(moving.x <= 0){

direction = 1;
}

if(
moving.x + moving.width >= GAME_WIDTH
){

direction = -1;
}

moving.el.style.left =
moving.x + "px";
}

requestAnimationFrame(
animate
);

}

/* DROP */

function drop(){

if(!moving) return;

const last =
layers[layers.length-1];

const center1 =
moving.x + moving.width/2;

const center2 =
last.x + last.width/2;

const diff =
Math.abs(center1-center2);

/* MISS */

if(diff > 70){

gameOver();
return;
}

/* PLACE */

const x =
(last.x + moving.x)/2;

moving.el.style.left =
x + "px";

moving.el.style.bottom =
(layers.length * 55)
+ "px";

moving.el.classList.remove(
"moving"
);

layers.push({
x:x,
width:moving.width
});

score += 10;

scoreText.innerText =
score;

if(score % 30 === 0){

speed += 0.5;
}

level++;

moving = null;

setTimeout(
createMoving,
250
);

}

/* WIN */

function winGame(){

document.getElementById(
"result"
).innerHTML =
"🍔 Perfect Burger!<br>Score: "
+ score;

document.getElementById(
"gameover"
).style.display =
"flex";
}

/* GAME OVER */

function gameOver(){

document.getElementById(
"result"
).innerHTML =
"💀 Burger Fell!<br>Score: "
+ score;

document.getElementById(
"gameover"
).style.display =
"flex";
}

/* CONTROLS */

document.addEventListener(
"click",
drop
);

document.addEventListener(
"touchstart",
drop,
{passive:true}
);

/* START */

createBase();

animate();
