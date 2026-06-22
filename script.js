// =========================
// SCROLL REVEAL
// =========================


const revealElements = document.querySelectorAll(".reveal");



function revealOnScroll(){


revealElements.forEach(element=>{


const position =
element.getBoundingClientRect().top;



if(position < window.innerHeight - 100){


element.classList.add("active");


}



});


}



window.addEventListener(
"scroll",
revealOnScroll
);



window.addEventListener(
"load",
revealOnScroll
);









// =========================
// LEARNING BAR ANIMATION
// =========================


const dashboard =
document.querySelector(".learning-box");



let loaded = false;



window.addEventListener("scroll",()=>{



if(!dashboard) return;



const top =
dashboard.getBoundingClientRect().top;



if(top < window.innerHeight && !loaded){



document.querySelectorAll(".fill")
.forEach(bar=>{


let finalWidth =
getComputedStyle(bar).width;



bar.style.width="0";



setTimeout(()=>{


bar.style.width = finalWidth;



},300);



});



loaded=true;



}



});











// =========================
// EASTER EGG
// TYPE: ZAARA
// =========================



let typed="";



document.addEventListener(
"keydown",
(event)=>{


typed += event.key.toLowerCase();



if(typed.includes("zaara")){


const popup =
document.getElementById("secret-box");



if(popup){


popup.style.display="flex";


}



typed="";


}



});









// =========================
// CLOSE EASTER EGG
// =========================



const closeButton =
document.getElementById("close-secret");



if(closeButton){



closeButton.addEventListener(
"click",
()=>{


document.getElementById("secret-box")
.style.display="none";


});



}









// =========================
// MOBILE MENU
// =========================


const menu =
document.querySelector(".menu");



const nav =
document.querySelector(".nav-links");



if(menu){


menu.addEventListener(
"click",
()=>{


nav.classList.toggle("show");


});


}








// =========================
// NAVBAR CLOSE ON CLICK
// =========================


document.querySelectorAll(".nav-links a")
.forEach(link=>{


link.addEventListener(
"click",
()=>{


if(nav){

nav.classList.remove("show");

}


});


});









// =========================
// BUTTON HOVER LIGHT
// =========================


const buttons =
document.querySelectorAll(
".btn-primary,.btn-secondary"
);



buttons.forEach(button=>{


button.addEventListener(
"mousemove",
(e)=>{


const box =
button.getBoundingClientRect();



const x =
e.clientX - box.left;



const y =
e.clientY - box.top;



button.style.background =

`
radial-gradient(
circle at ${x}px ${y}px,
#ec4899,
#8b5cf6
)

`;



});





button.addEventListener(
"mouseleave",
()=>{


button.style.background="";


});



});