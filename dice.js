var x=Math.random();
    x=x*6;
    x=Math.floor(x)+1;

var y=Math.random();
    y=y*6;
    y=Math.floor(y)+1;

function randomImage(x,y) {
    if(x===1){
        document.querySelectorAll("img")[0].setAttribute("src","images/dice1.png");
    }
    else if(x===2){
        document.querySelectorAll("img")[0].setAttribute("src","images/dice2.png");
    }
    else if(x===3){
        document.querySelectorAll("img")[0].setAttribute("src","images/dice3.png");
    }
    else if(x===4){
        document.querySelectorAll("img")[0].setAttribute("src","images/dice4.png");
    }
    else if(x===5){
        document.querySelectorAll("img")[0].setAttribute("src","images/dice5.png");
    }
    else{
        document.querySelectorAll("img")[0].setAttribute("src","images/dice6.png");
    }

    if(y===1){
        document.querySelectorAll("img")[1].setAttribute("src","images/dice1.png");
        
    }
    else if(y===2){
        document.querySelectorAll("img")[1].setAttribute("src","images/dice2.png");
    }
    else if(y===3){
        document.querySelectorAll("img")[1].setAttribute("src","images/dice3.png");
    }
    else if(y===4){
        document.querySelectorAll("img")[1].setAttribute("src","images/dice4.png");
    }
    else if(y===5){
        document.querySelectorAll("img")[1].setAttribute("src","images/dice5.png");
    }
    else{
        document.querySelectorAll("img")[1].setAttribute("src","images/dice6.png");
    }
};
if(x>y){
    document.querySelector("h1").innerHTML="🎉 player1 wins";
}
else if(x<y){
    document.querySelector("h1").innerHTML="🎉 player2 wins";
}
else{
    document.querySelector("h1").innerHTML="Draw";
}
randomImage(x,y);