 let idimg = document.getElementById("trainingclassimage")
 let idh2 = document.getElementById("trainingclassh2")
 let idp = document.getElementById("trainingclassp")

function firstTrainingClass() {
    //  trainingClassimg src
    console.log(idimg.src);
    console.log(idh2.innerHTML);
    console.log(idp.innerHTML);

}

function secondTrainingClass() {
    idimg.src= "/img/training-image-02.jpg"
    idh2.innerHTML= "Second Training Class";
    idp.innerHTML= "Integer dapibus, est vel dapibus mattis, sem mauris luctus leo, ac pulvinar quam tortor a velit. Praesent ultrices erat ante, in ultricies augue ultricies faucibus. Nam tellus nibh, ullamcorper at mattis non, rhoncus sed massa. Cras quis pulvinar eros. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.";
}


function thirdTrainingClass() {
    idimg.src= "img/training-image-03.jpg";
    idh2.innerHTML= "Third Training Class";
    idp.innerHTML=  "Fusce laoreet malesuada rhoncus. Donec ultricies diam tortor, id auctor neque posuere sit amet. Aliquam pharetra, augue vel cursus porta, nisi tortor vulputate sapien, id scelerisque felis magna id felis. Proin neque metus, pellentesque pharetra semper vel, accumsan a neque.";

}


function fourthTrainingClass() {
    idimg.src= "img/training-image-04.jpg";
    idh2.innerHTML= "Fourth Training Class";
    idp.innerHTML=  "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Aenean ultrices elementum odio ac tempus. Etiam eleifend orci lectus, eget venenatis ipsum commodo et.";

}



 

