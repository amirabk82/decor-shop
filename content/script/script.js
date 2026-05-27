// start mobile menu functionality:
let hamburgerMenu = document.querySelector(".hamburger-menu");
let mobileMenuOverlay = document.querySelector(".mobile-menu-overlay");

hamburgerMenu.addEventListener("click", function(){
    mobileMenuOverlay.style.opacity = 1;
    mobileMenuOverlay.style.visibility = "visible";
    mobileRightMenu.style.right= "0px";
})

let closeMobileMenuBTN = document.querySelector(".mobile-header .right-menu .close-btn");
let mobileRightMenu = document.querySelector(".mobile-header .right-menu");

closeMobileMenuBTN.addEventListener("click", function(){
    mobileRightMenu.style.right= "-500px";
    mobileMenuOverlay.style.visibility = "hidden";
    mobileMenuOverlay.style.opacity = 0;
})
// end mobile menu functionality:



// start slider
let pos = 0;
let gal = document.querySelector(".gal");
let right = document.querySelector(".right");
let left = document.querySelector(".left");


// gal pos with li btns
function galPos(pos){
    gal.style.left= pos +"%";
    

}


// move right slider:
function moveRight(){
    if(pos > -300){
        pos = pos - 100;
        gal.style.left = pos + "%";
    }
    else {
        pos = 0;
        gal.style.left = pos + "%";
    }
    selector(pos/-100);
}

// move left slider:
function moveLeft(){
    if(pos < 0){
        pos = pos + 100;
        gal.style.left = pos + "%";
    }
    selector(pos/-100);

}

// add selected class:
li = document.querySelectorAll("ul.go li");
function selector(i){

    for(s=0; s<=3; s++)li[s].className= "";
    li[i].className = "selected";

    pos= i*-100;
    galPos(pos);
}

// slider timer
function galTimer(){
    moveRight(pos);
    selector(pos/-100);
}

var start;
play();
gal.addEventListener("mouseover", function(){
    pause();
})

function play(){
    start = setInterval("galTimer()", 3000);
}

gal.addEventListener("mouseout", function(){
    play();
    
})

function pause(){
    clearInterval(start);
}

// end slider