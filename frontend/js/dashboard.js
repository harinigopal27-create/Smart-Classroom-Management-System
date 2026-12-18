
// Open Module Pages

function openPage(page){

    window.location.href = page;

}






// Logout Function

function logout(){


    let confirmLogout = confirm(
        "Are you sure you want to logout?"
    );


    if(confirmLogout){


        localStorage.removeItem("user");


        window.location.href="login.html";


    }


}







// Load User Name

window.onload=function(){


    let user = localStorage.getItem("user");



    if(user){


        document.getElementById("user").innerHTML=user;


    }

    else{


        document.getElementById("user").innerHTML="Admin";


    }



};







// Update Dashboard Counts Automatically


function updateDashboard(){



let students =

JSON.parse(

localStorage.getItem("students")

) || [];




let attendance =

JSON.parse(

localStorage.getItem("attendanceList")

) || [];





let assignments =

JSON.parse(

localStorage.getItem("assignments")

) || [];





let studentCount = 

document.getElementById("studentCount");





if(studentCount){


studentCount.innerHTML = students.length;


}




}





window.addEventListener(

"load",

updateDashboard

);