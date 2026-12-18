let results = [];
let editId = null;

// Load Results
window.onload = function () {
    loadResults();
};

// Dashboard
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Open Popup
function openForm() {

    editId = null;

    clearForm();

    document.getElementById("popupTitle").innerHTML =
        "➕ Add Result";

    document.getElementById("popup").style.display = "flex";

}

// Close Popup
function closeForm() {

    document.getElementById("popup").style.display = "none";

}

// Load Results
function loadResults() {

    fetch("http://localhost:8080/api/results")

        .then(res => res.json())

        .then(data => {

            results = data;

            displayResults(results);

        });

}

// Display Table
function displayResults(list) {

    let table = document.getElementById("resultTable");

    table.innerHTML = "";

    list.forEach(result => {

        table.innerHTML += `

        <tr>

            <td>${result.id}</td>

            <td>${result.studentName}</td>

            <td>${result.department}</td>

            <td>${result.course}</td>

            <td>${result.examName}</td>

            <td>${result.marks}</td>

            <td>${result.grade}</td>

            <td>${result.status}</td>

            <td>

                <button class="edit-btn"
                    onclick="editResult(${result.id})">

                    ✏ Edit

                </button>

                <button class="delete-btn"
                    onclick="deleteResult(${result.id})">

                    🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Save Result
function saveResult() {

    let result = {

        studentName:
            document.getElementById("studentName").value.trim(),

        department:
            document.getElementById("department").value.trim(),

        course:
            document.getElementById("course").value.trim(),

        examName:
            document.getElementById("exam").value.trim(),

        marks:
            parseInt(document.getElementById("marks").value)

    };

    if (

        result.studentName === "" ||

        result.department === "" ||

        result.course === "" ||

        result.examName === "" ||

        isNaN(result.marks)

    ) {

        alert("Please fill all fields.");

        return;

    }

    // ADD

    if (editId == null) {

        fetch("http://localhost:8080/api/results", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(result)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadResults();

        });

    }

    // UPDATE

    else {

        fetch("http://localhost:8080/api/results/" + editId, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(result)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadResults();

        });

    }

}

// Edit Result
function editResult(id) {

    let result = results.find(r => r.id == id);

    editId = result.id;

    document.getElementById("studentName").value =
        result.studentName;

    document.getElementById("department").value =
        result.department;

    document.getElementById("course").value =
        result.course;

    document.getElementById("exam").value =
        result.examName;

    document.getElementById("marks").value =
        result.marks;

    document.getElementById("popupTitle").innerHTML =
        "✏ Edit Result";

    document.getElementById("popup").style.display =
        "flex";

}

// Delete Result
function deleteResult(id) {

    if (confirm("Delete this result?")) {

        fetch("http://localhost:8080/api/results/" + id, {

            method: "DELETE"

        })

        .then(() => {

            loadResults();

        });

    }

}
// =======================================
// SEARCH STUDENT
// =======================================

function searchResult() {

    let value = document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = results.filter(result =>

        result.studentName.toLowerCase().includes(value) ||

        result.department.toLowerCase().includes(value) ||

        result.course.toLowerCase().includes(value) ||

        result.examName.toLowerCase().includes(value) ||

        result.grade.toLowerCase().includes(value) ||

        result.status.toLowerCase().includes(value) ||

        result.marks.toString().includes(value)

    );

    displayResults(filtered);

}



// =======================================
// SEARCH DEPARTMENT
// =======================================

function searchDepartment() {

    let dept = document.getElementById("deptSearch")
        .value
        .trim()
        .toLowerCase();

    if (dept === "" || dept === "all") {

        displayResults(results);

        return;

    }

    let filtered = results.filter(result =>

        result.department.toLowerCase() === dept

    );

    displayResults(filtered);

}



// =======================================
// SHOW PASS STUDENTS
// =======================================

function showPassStudents() {

    let filtered = results.filter(result =>

        result.status.toLowerCase() === "pass"

    );

    displayResults(filtered);

}



// =======================================
// SHOW FAIL STUDENTS
// =======================================

function showFailStudents() {

    let filtered = results.filter(result =>

        result.status.toLowerCase() === "fail"

    );

    displayResults(filtered);

}



// =======================================
// SHOW ALL RESULTS
// =======================================

function showAllResults() {

    displayResults(results);

}



// =======================================
// CLEAR FORM
// =======================================

function clearForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("department").value = "";

    document.getElementById("course").value = "";

    document.getElementById("exam").value = "";

    document.getElementById("marks").value = "";

}