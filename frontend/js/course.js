let courses = [];

let editId = null;


// Load courses when page opens

window.onload = function () {

    loadCourses();

};



// Dashboard

function goDashboard() {

    window.location.href = "dashboard.html";

}



// Open popup

function openForm() {

    document.getElementById("popup").style.display = "flex";

    document.getElementById("popupTitle").innerText =
        "➕ Add Course";

    editId = null;

    clearForm();

}



// Close popup

function closeForm() {

    document.getElementById("popup").style.display = "none";

}




// Save Course

function saveCourse() {


    let course = {


        courseCode:
            document.getElementById("code").value.trim(),


        courseName:
            document.getElementById("courseName").value.trim(),


        department:
            document.getElementById("department").value.trim(),


        faculty:
            document.getElementById("faculty").value.trim(),


        duration:
            document.getElementById("duration").value.trim(),


        credits:
            document.getElementById("credits").value.trim()


    };



    if (
        course.courseCode === "" ||
        course.courseName === "" ||
        course.department === "" ||
        course.faculty === "" ||
        course.duration === "" ||
        course.credits === ""
    ) {

        alert("Please fill all fields");

        return;

    }




    // ADD COURSE

    if (editId === null) {


        fetch("http://localhost:8080/api/courses",
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(course)

            })


            .then(response => response.json())


            .then(data => {


                console.log(data);


                closeForm();

                clearForm();

                loadCourses();


            })


            .catch(error => {

                console.log(error);

                alert("Course not saved");

            });



    }



    // UPDATE COURSE

    else {



        fetch(
            "http://localhost:8080/api/courses/" + editId,
            {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(course)

            })


            .then(response => response.json())


            .then(data => {


                console.log(data);


                closeForm();

                clearForm();

                loadCourses();


            });



    }



}








// Load Courses From Database

function loadCourses() {


    fetch("http://localhost:8080/api/courses")


        .then(response => response.json())


        .then(data => {


            courses = data;


            let table =
                document.getElementById("courseTable");


            table.innerHTML = "";



            courses.forEach(course => {


                table.innerHTML += `

                <tr>

                <td>${course.id}</td>

                <td>${course.courseCode}</td>

                <td>${course.courseName}</td>

                <td>${course.department}</td>

                <td>${course.faculty}</td>

                <td>${course.duration}</td>

                <td>${course.credits}</td>


                <td>


                <button class="edit-btn"
                onclick="editCourse(${course.id})">

                ✏ Edit

                </button>



                <button class="delete-btn"
                onclick="deleteCourse(${course.id})">

                🗑 Delete

                </button>


                </td>


                </tr>

                `;


            });



        })


        .catch(error => {

            console.log(error);

        });


}








// Edit Course

function editCourse(id) {


    let course =
        courses.find(c => c.id == id);



    editId = course.id;



    document.getElementById("code").value =
        course.courseCode;



    document.getElementById("courseName").value =
        course.courseName;



    document.getElementById("department").value =
        course.department;



    document.getElementById("faculty").value =
        course.faculty;



    document.getElementById("duration").value =
        course.duration;



    document.getElementById("credits").value =
        course.credits;



    document.getElementById("popupTitle").innerText =
        "✏ Edit Course";



    document.getElementById("popup").style.display =
        "flex";


}








// Delete Course

function deleteCourse(id) {


    if (confirm("Are you sure you want to delete this course?")) {


        fetch(
            "http://localhost:8080/api/courses/" + id,
            {

                method: "DELETE"

            })


            .then(() => {


                loadCourses();


            });


    }


}








// Search Course

function searchCourse() {


    let value =
        document.getElementById("search")
            .value
            .toLowerCase();



    let rows =
        document.querySelectorAll("#courseTable tr");



    rows.forEach(row => {


        row.style.display =


            row.innerText
                .toLowerCase()
                .includes(value)


                ? ""


                : "none";



    });



}







// Clear Form

function clearForm() {


    document.getElementById("code").value = "";


    document.getElementById("courseName").value = "";


    document.getElementById("department").value = "";


    document.getElementById("faculty").value = "";


    document.getElementById("duration").value = "";


    document.getElementById("credits").value = "";


}