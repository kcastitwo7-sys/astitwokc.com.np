const menu = document.getElementById("menu");
const nav = document.getElementById("navbar");

menu.onclick = () => {
nav.classList.toggle("active");
};

const words = [
"IT Student",
"Graphic Designer",
"Freelancer",
"Athletic person"
];

let word = 0;
let letter = 0;
let current = "";
let typing = document.getElementById("typing");

function type(){

if(letter < words[word].length){

current += words[word].charAt(letter);

typing.textContent = current;

letter++;

setTimeout(type,120);

}

else{

setTimeout(erase,1200);

}

}

function erase(){

if(letter>0){

current=current.slice(0,-1);

typing.textContent=current;

letter--;

setTimeout(erase,70);

}

else{

word++;

if(word>=words.length){

word=0;

}

setTimeout(type,300);

}

}

type();