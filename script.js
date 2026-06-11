/* =====================================================
   ECOSTATION INTELIGENTE - SCRIPT COMPLETO
===================================================== */



/* =====================================================
   CARDS
===================================================== */


const cardsContainer =
document.getElementById("cards-container");


const sensores=[

{
titulo:"🌡 Temperatura",
texto:"Monitoramento térmico em tempo real."
},

{
titulo:"💨 Qualidade do Ar",
texto:"Controle da umidade ambiental."
},

{
titulo:"🌱 Umidade do Solo",
texto:"Monitoramento da irrigação."
},

{
titulo:"☀️ Luminosidade",
texto:"Medição da intensidade da luz."
}

];



if(cardsContainer){


sensores.forEach(sensor=>{


let card =
document.createElement("article");


card.className="card reveal";


card.innerHTML=`

<h3>${sensor.titulo}</h3>

<p>${sensor.texto}</p>

`;

cardsContainer.appendChild(card);


});

}







/* =====================================================
   SENSORES TEMPO REAL
===================================================== */


const temperatura =
document.getElementById("temperatura");

const umidade =
document.getElementById("umidade");

const solo =
document.getElementById("solo");

const luz =
document.getElementById("luz");



function atualizarSensores(){


let temp =
Math.floor(Math.random()*16)+20;


let air =
Math.floor(Math.random()*60)+30;


let soil =
Math.floor(Math.random()*90)+10;


let light =
Math.floor(Math.random()*100);



if(temperatura)
temperatura.innerHTML=temp;


if(umidade)
umidade.innerHTML=air;


if(solo)
solo.innerHTML=soil;


if(luz)
luz.innerHTML=light;



}


setInterval(
atualizarSensores,
2000
);







/* =====================================================
   CARROSSEL
===================================================== */


const track =
document.getElementById("carousel-track");


const imagens=[

"https://images.unsplash.com/photo-1470770841072-f978cf4d019e",

"https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",

"https://images.unsplash.com/photo-1441974231531-c6227db76b6e"

];



let slide=0;



if(track){


imagens.forEach(img=>{


track.innerHTML+=`

<div class="slide">

<img src="${img}">

</div>

`;

});


}



function moverCarousel(){

if(track)

track.style.transform=
`translateX(-${slide*100}%)`;

}



document.querySelector(".next")
?.addEventListener("click",()=>{


slide++;


if(slide>=imagens.length)

slide=0;


moverCarousel();


});




document.querySelector(".prev")
?.addEventListener("click",()=>{


slide--;


if(slide<0)

slide=imagens.length-1;


moverCarousel();


});








/* =====================================================
   ACCORDION
===================================================== */


document
.querySelectorAll(".accordion-header")
.forEach(btn=>{


btn.onclick=function(){


let box =
this.nextElementSibling;


box.style.maxHeight =

box.style.maxHeight ?

null :

box.scrollHeight+"px";


};


});








/* =====================================================
   ACESSIBILIDADE
===================================================== */


document
.getElementById("contrast-btn")
?.addEventListener("click",()=>{


document.body.classList.toggle(
"high-contrast"
);


});





let tamanho=100;


document
.getElementById("increase-font")
?.addEventListener("click",()=>{


tamanho+=10;


document.body.style.fontSize=
tamanho+"%";


});




document
.getElementById("decrease-font")
?.addEventListener("click",()=>{


tamanho-=10;


document.body.style.fontSize=
tamanho+"%";


});










/* =====================================================
   QUIZ AMBIENTAL
===================================================== */


const perguntas=[


{
q:"Qual sensor mede temperatura?",
a:[
"DHT11",
"LDR",
"GPS"
],
r:"DHT11"
},


{
q:"Qual sensor mede luz?",
a:[
"LDR",
"LCD",
"Motor"
],
r:"LDR"
},


{
q:"Umidade do solo ajuda:",
a:[
"Plantas",
"Carros",
"Computadores"
],
r:"Plantas"
}


];



let quizAtual=0;

let pontosQuiz=0;



const quizPergunta =
document.getElementById("quiz-question");


const quizOpcoes =
document.getElementById("quiz-options");




function iniciarQuiz(){


if(!quizPergunta)return;


let p =
perguntas[quizAtual];


quizPergunta.innerHTML=p.q;


quizOpcoes.innerHTML="";



p.a.forEach(x=>{


let b=document.createElement("button");


b.innerHTML=x;



b.onclick=()=>{


if(x==p.r)

pontosQuiz++;


quizAtual++;


if(quizAtual>=perguntas.length){


quizPergunta.innerHTML=
"🏆 Finalizado";


quizOpcoes.innerHTML=
"Pontos: "+pontosQuiz;


}else{


iniciarQuiz();


}



};



quizOpcoes.appendChild(b);


});


}



iniciarQuiz();









/* =====================================================
   MINI GAME SOL
===================================================== */


const sun =
document.getElementById("sun");


const gameScore =
document.getElementById("score");


let pontosGame=0;



sun?.addEventListener(
"click",
()=>{


pontosGame++;


gameScore.innerHTML=
pontosGame;


sun.style.left=
Math.random()*250+"px";


sun.style.top=
Math.random()*150+"px";


});









/* =====================================================
   ECO CHALLENGE PRO
===================================================== */


const questions=[

{
q:"Sensor de temperatura:",
options:[
"DHT11",
"LDR",
"LED"
],
answer:"DHT11"
},


{
q:"Sensor de luz:",
options:[
"LDR",
"Motor",
"Buzzer"
],
answer:"LDR"
},


{
q:"Arduino é usado para:",
options:[
"Projetos eletrônicos",
"Fotos",
"Vídeos"
],
answer:"Projetos eletrônicos"
}

];



let ecoScore=0;

let life=3;

let currentQuestion;



function novaPergunta(){


currentQuestion =
questions[
Math.floor(
Math.random()*questions.length
)
];



}



console.log(
"EcoStation carregada!"
);