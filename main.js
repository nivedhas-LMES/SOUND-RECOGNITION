// Dog counter

var dog = 0;

// Cat counter

var cat = 0;


// START button

function startClassification() {

// Turn ON microphone

navigator.mediaDevices.getUserMedia({

audio: true

});

// Load AI model

classifier = ml5.soundClassifier(

'https://teachablemachine.withgoogle.com/models/u02fOYRBx/model.json',

modelReady

);

}


// AI is ready

function modelReady() {

classifier.classify(gotResults);

}


// AI gives answer

function gotResults(error, results) {

if (error) {

console.log(error);

}

else {

// Show detected sound

document.getElementById("result_label").innerHTML =

"I can hear - " + results[0].label;


// Get image

img = document.getElementById("animal_image");


// Barking

if (results[0].label == "Barking") {

img.src = "bark.gif";

dog++;

}


// Meowing

else if (results[0].label == "Meowing") {

img.src = "meow.gif";

cat++;

}


// Unknown sound

else {

img.src = "listen.gif";

}


// Show count

document.getElementById("result_count").innerHTML =

"Dog : " + dog +

" | Cat : " + cat;

}

}