let teachers = [];

let editId = null;



// Load teachers

window.onload = function(){

    loadTeachers();

};




// Dashboard

function goDashboard(){

    window.location.href="dashboard.html";

}





// Open popup

function openForm(){


    document.getElementById("popup").style.display="flex";


    document.getElementById("popupTitle").innerText =
    "➕ Add Teacher";


    editId=null;


    clearForm();


}





// Close popup

function closeForm(){

    document.getElementById("popup").style.display="none";

}








// Save Teacher

function saveTeacher(){



    let teacher={



        name:
        document.getElementById("name").value,
        



        age:
        document.getElementById("age").value,



        phone:
        document.getElementById("phone").value,



        email:
        document.getElementById("email").value,



        subject:
        document.getElementById("subject").value,
        
        department:
        document.getElementById("department").value,



        qualification:
        document.getElementById("qualification").value,



        experience:
        document.getElementById("experience").value


    };





    if(editId==null){


        // ADD

        fetch(
        "http://localhost:8080/api/teachers",
        {


            method:"POST",


            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify(teacher)


        })


        .then(res=>res.json())


        .then(()=>{


            closeForm();

            clearForm();

            loadTeachers();


        });



    }



    else{


        // UPDATE


        fetch(

        "http://localhost:8080/api/teachers/"+editId,

        {


            method:"PUT",


            headers:{

                "Content-Type":"application/json"

            },


            body:JSON.stringify(teacher)


        })


        .then(res=>res.json())


        .then(()=>{


            closeForm();

            clearForm();

            loadTeachers();


        });



    }



}









// Load Teachers From PostgreSQL


function loadTeachers(){



    fetch("http://localhost:8080/api/teachers")



    .then(res=>res.json())



    .then(data=>{



        teachers=data;



        let table =
        document.getElementById("teacherTable");



        table.innerHTML="";





        teachers.forEach((teacher)=>{



            table.innerHTML += `



            <tr>



            <td>${teacher.id}</td>



            <td>${teacher.name}</td>



            <td>${teacher.age}</td>



            <td>${teacher.phone}</td>



            <td>${teacher.email}</td>



            <td>${teacher.subject}</td>

            <td>${teacher.department}</td> 



            <td>${teacher.qualification}</td>



            <td>${teacher.experience}</td>





            <td>



            <button class="edit-btn"

            onclick="editTeacher(${teacher.id})">

            ✏ Edit

            </button>





            <button class="delete-btn"

            onclick="deleteTeacher(${teacher.id})">

            🗑 Delete

            </button>



            </td>



            </tr>



            `;



        });



    });



}









// Edit Teacher


function editTeacher(id){



    let teacher =
    teachers.find(t=>t.id==id);



    editId=teacher.id;




    document.getElementById("name").value =
    teacher.name;



    document.getElementById("age").value =
    teacher.age;



    document.getElementById("phone").value =
    teacher.phone;



    document.getElementById("email").value =
    teacher.email;



    document.getElementById("subject").value =
    teacher.subject;

    document.getElementById("department").value = 
    teacher.department;

    document.getElementById("qualification").value =
    teacher.qualification;



    document.getElementById("experience").value =
    teacher.experience;




    document.getElementById("popupTitle").innerText =
    "✏ Edit Teacher";



    document.getElementById("popup").style.display="flex";


}








// Delete Teacher


function deleteTeacher(id){



    if(confirm("Delete this teacher?")){


        fetch(

        "http://localhost:8080/api/teachers/"+id,

        {


            method:"DELETE"


        })


        .then(()=>{


            loadTeachers();


        });



    }



}








// Search Teacher


function searchTeacher() {

    let value = document.getElementById("search").value.toLowerCase();

    let rows = document.querySelectorAll("#teacherTable tr");

    rows.forEach(row => {

        let text = row.innerText.toLowerCase();

        row.style.display = text.includes(value) ? "" : "none";

    });
}








// Clear Form


function clearForm(){



document.getElementById("name").value="";


document.getElementById("age").value="";


document.getElementById("phone").value="";


document.getElementById("email").value="";


document.getElementById("subject").value="";
document.getElementById("department").value = "";

document.getElementById("qualification").value="";


document.getElementById("experience").value="";


}