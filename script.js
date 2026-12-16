const getBill = document.getElementById("bill")
const getPeople = document.getElementById("people")
const calcButton = document.getElementById("calculatingButton")
const totalOutputShow = document.getElementById("totalOutput")

const backgroundChanger = document.querySelector("body")
const picOfMoney = document.getElementById("moneyPic")
let total;
const message = document.getElementById("messageNoInput")
const message2 = document.getElementById("byYourself")

const videoOfMe = document.getElementById("vidOfMe")

const getTipsList = document.querySelector("#tip");
console.log (getTipsList.list);

let score = 0;
let i = 0;

/*Calculating the total bill*/
calcButton.addEventListener ("click", function() {
    let currentBill = Number(getBill.value);
    let currentPeople = Number(getPeople.value);
    let currentTipPercent = Number(getTipsList.value);
   
    total = (currentBill + (currentBill*currentTipPercent))/currentPeople;

    noGo();
    stillNoGo ();
    moneyState();
    
    while (i === 6){
        score ++;
        i++;
    }

    playVid();

totalOutputShow.textContent = "Total: $" + total.toFixed(2);
})

function moneyState() {
if (total >= 10) {
    backgroundChanger.classList.add("backgroundTheme");
        backgroundChanger.classList.remove("body");
        picOfMoney.hidden = false;
        totalOutputShow.hidden = false;
        
     }  else {
      backgroundChanger.classList.remove("backgroundTheme");
        picOfMoney.hidden = true;
        totalOutputShow.hidden = false;
        noGo();
        stillNoGo();
     
}
}

function noGo () {
    if (Number.isNaN(total)) {
        totalOutputShow.hidden = true;
        message.hidden = false;
        message2.hidden = true;
        i++;
        return true;
    } else {
        message.hidden = true;
        /*totalOutputShow.hidden = false;*/
        return false;
    }
}

function stillNoGo () {
    if (Number(people.value) === 1) {
        totalOutputShow.hidden = true;
        message2.hidden = false;
        message.hidden = true;
        return true;
    } else {
        message2.hidden = true;
        return false;
    }
} 

function playVid() {

 if (score === 1){
        videoOfMe.hidden = false;
        videoOfMe.play();
        score++;
    } else {
        return false;
    }
}


    videoOfMe.addEventListener("ended", function() {
        videoOfMe.hidden = true;
    });
