// ===================================
// SETTINGS MANAGEMENT JAVASCRIPT
// ===================================



// PAGE LOAD

window.onload = function(){


loadSettings();


};









// GO DASHBOARD


function goDashboard(){


window.location.href="dashboard.html";


}









// SAVE SETTINGS


function saveSettings(){



let settings = {


adminName:

document.getElementById("adminName").value,



email:

document.getElementById("email").value,



phone:

document.getElementById("phone").value,



password:

document.getElementById("password").value,



theme:

document.getElementById("theme").value,



notification:

document.getElementById("notification").checked



};







// STORE DATA


localStorage.setItem(

"settings",

JSON.stringify(settings)

);







applyTheme(settings.theme);





document.getElementById("message").innerHTML =

"✅ Settings Saved Successfully";






setTimeout(()=>{


document.getElementById("message").innerHTML="";


},3000);



}









// LOAD SETTINGS


function loadSettings(){



let settings =

JSON.parse(

localStorage.getItem("settings")

);





if(settings){



document.getElementById("adminName").value =

settings.adminName;



document.getElementById("email").value =

settings.email;



document.getElementById("phone").value =

settings.phone;



document.getElementById("password").value =

settings.password;



document.getElementById("theme").value =

settings.theme;



document.getElementById("notification").checked =

settings.notification;



applyTheme(settings.theme);



}



}









// THEME CHANGE


function applyTheme(theme){



if(theme=="dark"){



document.body.style.background =

"linear-gradient(135deg,#111827,#374151)";


}




else if(theme=="green"){



document.body.style.background =

"linear-gradient(135deg,#065f46,#10b981)";


}





else{



document.body.style.background =

"linear-gradient(135deg,#2563eb,#7c3aed,#ec4899)";


}



}