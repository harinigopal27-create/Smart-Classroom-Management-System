function login(){

    let role=document.getElementById("role").value;
    let username=document.getElementById("username").value;
    let password=document.getElementById("password").value;


    if(role==="Select Your Role" || username==="" || password===""){

        document.getElementById("message").innerHTML=
        "⚠️ Please fill all details";

    }

    else{

        localStorage.setItem("username",username);
        localStorage.setItem("role",role);


        document.getElementById("message").innerHTML=
        "✅ Login Successful";


        setTimeout(()=>{

            window.location.href="dashboard.html";

        },1000);

    }

}