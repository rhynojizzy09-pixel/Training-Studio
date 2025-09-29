let mondayMTraning = document.getElementById("mondayMTraning")
let mondayETraning = document.getElementById("mondayETraning")

let tuesdayMTraning = document.getElementById('tuesdayMTraning')
let tuesdayETraning = document.getElementById('tuesdayETraning')


let wednesdayMTraning = document.getElementById('wednesdayMTraning')
let wednesdayETraning = document.getElementById('wednesdayETraning')

let thursdayMTraning = document.getElementById('thursdayMTraning')
let thursdayETraning = document.getElementById('thursdayETraning')

let fridayMTraning= document.getElementById('fridayMTraning')
let fridayETraning = document.getElementById('fridayETraning')

function mondayTraning() {
    mondayMTraning.innerHTML="10:00AM - 11:30AM";
    mondayETraning.innerHTML="";

    tuesdayMTraning.innerHTML="";
    tuesdayETraning.innerHTML="" ;

    wednesdayMTraning.innerHTML="";
    wednesdayETraning.innerHTML="2:00PM - 3:30PM";
    

    thursdayMTraning.innerHTML="";
    thursdayETraning.innerHTML="";

    fridayMTraning.innerHTML="";
    fridayETraning.innerHTML="";


    
    
}

function tuesdayTraning() {
   mondayMTraning.innerHTML=""
   mondayETraning.innerHTML="2:00PM - 3:30PM"

   tuesdayMTraning.innerHTML="";
    tuesdayETraning.innerHTML="" ;

    wednesdayMTraning.innerHTML="10:00AM - 11:30AM";
    wednesdayETraning.innerHTML="";

    
    thursdayMTraning.innerHTML="";
    thursdayETraning.innerHTML="";

    fridayMTraning.innerHTML="";
    fridayETraning.innerHTML="";




}
   

  function wednesdayTraning() {
     mondayMTraning.innerHTML=""
     mondayETraning.innerHTML=""

    tuesdayMTraning.innerHTML="";
    tuesdayETraning.innerHTML="" ;

    wednesdayMTraning.innerHTML="";
    wednesdayETraning.innerHTML="";

    
    thursdayMTraning.innerHTML="10:00AM - 11:30AM";
    thursdayETraning.innerHTML="";

    fridayMTraning.innerHTML="";
    fridayETraning.innerHTML="2:00PM - 3:30PM";
 

  }

  function thursdayTraning() {
     mondayMTraning.innerHTML=""
     mondayETraning.innerHTML=""

    tuesdayMTraning.innerHTML="";
    tuesdayETraning.innerHTML="2:00PM - 3:30PM" ;

    wednesdayMTraning.innerHTML="";
    wednesdayETraning.innerHTML="";

    
    thursdayMTraning.innerHTML="";
    thursdayETraning.innerHTML="";

    fridayMTraning.innerHTML="10:00AM - 11:30AM";
    fridayETraning.innerHTML="";
 
   

  }

  function fridayTraning() {
     mondayMTraning.innerHTML=""
     mondayETraning.innerHTML=""

    tuesdayMTraning.innerHTML="10:00AM - 11:30AM";
    tuesdayETraning.innerHTML="" ;

    wednesdayMTraning.innerHTML="";
    wednesdayETraning.innerHTML="";

    
    thursdayMTraning.innerHTML="";
    thursdayETraning.innerHTML="2:00PM - 3:30PM";

    fridayMTraning.innerHTML="";
    fridayETraning.innerHTML="";
 
   


  }
