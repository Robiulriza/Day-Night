var image = document.getElementById('Nature');

function turnON(){
    if(image.src != "image/Day.jpg"){
        image.src = "image/Day.jpg"
    }
}

function turnOFF(){
    if(image.src != "image/Day.jpg"){
        image.src = "image/Night.jpg"
    }
}