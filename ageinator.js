let button = document.querySelector("#older");
let nice = document.querySelector("#nice");
let age = document.querySelector("#age");
let img = document.querySelector("#your-pic");
let tty = document.querySelector("#your-details");

let ageValue = 21;
let imgs = {
    "normal": "headshot.png",
    "thirty": "shrimp.png", 
    "old": "clubpenguin.png", 
    "dead": "grave.png",
}
let deathtxt = [
    "fly high", "he's sleeping with the fishes",
    "ion think he's coming back from that one",
    "he errored a bit too hard",
    "bro set his world to hardcore",
    "dang bro let him sleep",
    "he had too many skittles and energy drinks",
    "alexa play despacito",
    "six seven",
    "maybe he uploaded his consciousness to a computer..?",
    "his software has passed maintenance phase"
]
let growtxt = [
    "he grew older",
    "happy birthday! 🎉",
    "well he ain't getting any younger",
    "he's living his time in maintenance",
    "time is passing",
    "he got an upgrade!",
    "new release dropped",
    "hooray!",
    "he wildin"
]
let niceTextIdx = 0;
let nicetxt = [
    "you are very cool",
    "your computers are very nice",
    "sarah appreciates your partnership in the academic rollercoaster",
    "you highk helped sarah get her degree",
    "you have everything you need to succeed in you",
    "sarah has no doubt you will go very far in life",
    "keep working hard and making stuff",
    "keeps the soul alive to make things",
    "and you are super good at making them",
    "happy birthday nate!",
    "ok that's all she has to say here, read the card if you haven't"
]

function changeImg(imgSrc) {
    img.src = `images/${imgs[imgSrc]}`;
    confetti();
}

function getRandomInt(min, max) {
    // from MDN
  const minCeiled = Math.ceil(min);
  const maxFloored = Math.floor(max);
  return Math.floor(Math.random() * (maxFloored - minCeiled) + minCeiled); // The maximum is exclusive and the minimum is inclusive
}

function randomDeathText() {
    return deathtxt[getRandomInt(0, deathtxt.length)];
}

function randomGrowText() {
    return growtxt[getRandomInt(0, growtxt.length)];
}

function niceText(idx) {
    if (idx == nicetxt.length-2) {
        confetti();
    }
    return nicetxt[idx];
}

function getNiceText() {
    if (niceTextIdx < nicetxt.length-1) {
        niceTextIdx++;
    }
    return niceText(niceTextIdx);
}

function print(errText) {
    let print = document.createElement("p");
    print.textContent = errText;
    tty.appendChild(print);
    setTimeout(() => {
        tty.removeChild(print);
    }, 5000);
}

function older() {
    ageValue++;
    age.textContent = `Age: ${ageValue}`;
    if (ageValue == 30) {
        changeImg("thirty");
        print("Achievement: Back Pain");
    } else if (ageValue == 40) {
        changeImg("old");
        print("Achievement: Mid Life Crisis?");
    } else if (ageValue == 50) {
        changeImg("dead");
        print("Achievement: Post-Maintenance");
    } else if (ageValue == 100) {
        confetti();
        print("Achievement: Bro you didn't have to click that much");
    } else if (ageValue > 50) {
        print(randomDeathText());
    } else {
        print(randomGrowText());
    }

}

document.addEventListener("DOMContentLoaded", function() {
    button.addEventListener("click", function() {
        older();
    });
    nice.addEventListener("click", function() {
        print(getNiceText());
    });
});