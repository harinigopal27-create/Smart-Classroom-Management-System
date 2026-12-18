let students = [];
let editId = null;


// Load students when page opens
window.onload = function(){

    loadStudents();

};



// Dashboard

function goDashboard(){

    window.location.href="dashboard.html";

}



// Open Form

function openForm(){

    document.getElementById("popup").style.display="flex";

    document.getElementById("popupTitle").innerText =
    "➕ Add Student";


    editId=null;

    clearForm();

}



// Close Form

function closeForm(){

    document.getElementById("popup").style.display="none";

}





// Save Student

function saveStudent(){



    let student={


        name:document.getElementById("name").value,


        rollNo:document.getElementById("rollNo").value,


        age:document.getElementById("age").value,


        year:document.getElementById("year").value,


        department:document.getElementById("department").value,


        phone:document.getElementById("phone").value,


        email:document.getElementById("email").value


    };





    if(editId==null){


        // POST

        fetch("http://localhost:8080/api/students",
        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(student)

        })

        .then(res=>res.json())

        .then(()=>{


            closeForm();

            clearForm();

            loadStudents();


        });



    }

    else{


        // PUT UPDATE


        fetch(
        "http://localhost:8080/api/students/"+editId,
        {


            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },


            body:JSON.stringify(student)


        })


        .then(res=>res.json())


        .then(()=>{


            closeForm();

            clearForm();

            loadStudents();


        });



    }



}







// Load Students From Database

function loadStudents(){


    fetch("http://localhost:8080/api/students")


    .then(res=>res.json())


    .then(data=>{


        students=data;


        let table=document.getElementById("studentTable");


        table.innerHTML="";



        students.forEach((student,index)=>{


            table.innerHTML += `


            <tr>


            <td>${student.id}</td>

            <td>${student.name}</td>

            <td>${student.rollNo}</td>

            <td>${student.age}</td>

            <td>${student.year}</td>

            <td>${student.department}</td>

            <td>${student.phone}</td>

            <td>${student.email}</td>



            <td>


            <button class="edit-btn"
            onclick="editStudent(${student.id})">

            ✏ Edit

            </button>



            <button class="delete-btn"
            onclick="deleteStudent(${student.id})">

            🗑 Delete

            </button>


            </td>



            </tr>


            `;


        });


    });


}








// Edit Student

function editStudent(id){


    let student =
    students.find(s=>s.id==id);



    editId=student.id;



    document.getElementById("name").value=
    student.name;


    document.getElementById("rollNo").value=
    student.rollNo;


    document.getElementById("age").value=
    student.age;


    document.getElementById("year").value=
    student.year;


    document.getElementById("department").value=
    student.department;


    document.getElementById("phone").value=
    student.phone;


    document.getElementById("email").value=
    student.email;



    document.getElementById("popupTitle").innerText=
    "✏ Edit Student";


    document.getElementById("popup").style.display="flex";


}








// Delete Student

function deleteStudent(id){


    if(confirm("Delete this student?")){


        fetch(
        "http://localhost:8080/api/students/"+id,
        {


            method:"DELETE"


        })

        .then(()=>{


            loadStudents();


        });


    }


}







// Search Student

function searchStudent(){


    let value=document
    .getElementById("search")
    .value
    .toLowerCase();



    let rows=document.querySelectorAll("#studentTable tr");


    rows.forEach(row=>{


        row.style.display =

        row.innerText.toLowerCase()
        .includes(value)

        ? ""

        : "none";


    });


}







// Search Department

function searchDepartment(){


    let value = document
    .getElementById("deptSearch")
    .value
    .toLowerCase()
    .trim();



    let rows = document.querySelectorAll("#studentTable tr");



    rows.forEach(row=>{


        let department = row.children[5]
        .innerText
        .toLowerCase();



        // Show all departments

        if(value === "all" || value === ""){


            row.style.display = "";


        }


        // Search specific department

        else if(department.includes(value)){


            row.style.display = "";


        }


        else{


            row.style.display = "none";


        }



    });


}








// Clear Form

function clearForm(){


document.getElementById("name").value="";

document.getElementById("rollNo").value="";

document.getElementById("age").value="";

document.getElementById("year").value="";

document.getElementById("department").value="";

document.getElementById("phone").value="";

document.getElementById("email").value="";


}