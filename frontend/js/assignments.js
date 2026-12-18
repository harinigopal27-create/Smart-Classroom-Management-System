
let assignments = [];
let editId = null;

// Load Data
window.onload = function () {
    loadAssignments();
};

// Dashboard
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Open Form
function openForm() {

    editId = null;

    clearForm();

    document.querySelector(".popup h2").innerText =
        "📚 Add Assignment";

    document.getElementById("popup").style.display = "flex";
}

// Close Form
function closeForm() {

    document.getElementById("popup").style.display = "none";
}

// Load Assignments
function loadAssignments() {

    fetch("http://localhost:8080/api/assignments")

        .then(response => response.json())

        .then(data => {

            assignments = data;

            displayAssignments(assignments);

        });

}

// Display Table
function displayAssignments(list) {

    let table = document.getElementById("assignmentTable");

    table.innerHTML = "";

    list.forEach(item => {

        table.innerHTML += `

        <tr>

            <td>${item.id}</td>

            <td>${item.studentName}</td>

            <td>${item.department}</td>

            <td>${item.assignment1}</td>

            <td>${item.status1}</td>

            <td>${item.assignment2}</td>

            <td>${item.status2}</td>

            <td>${item.assignment3}</td>

            <td>${item.status3}</td>

            <td>

                <button class="edit-btn"
                onclick="editAssignment(${item.id})">

                ✏ Edit

                </button>

                <button class="delete-btn"
                onclick="deleteAssignment(${item.id})">

                🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Save Assignment
function saveAssignment() {

    let assignment = {

        studentName:
            document.getElementById("studentName").value.trim(),

        department:
            document.getElementById("department").value.trim(),

        assignment1:
            document.getElementById("assignment1").value.trim(),

        status1:
            document.getElementById("status1").value,

        assignment2:
            document.getElementById("assignment2").value.trim(),

        status2:
            document.getElementById("status2").value,

        assignment3:
            document.getElementById("assignment3").value.trim(),

        status3:
            document.getElementById("status3").value

    };

    if (

        assignment.studentName == "" ||

        assignment.department == "" ||

        assignment.assignment1 == "" ||

        assignment.assignment2 == "" ||

        assignment.assignment3 == ""

    ) {

        alert("Please fill all fields.");

        return;

    }

    // ADD
    if (editId == null) {

        fetch("http://localhost:8080/api/assignments", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(assignment)

        })

            .then(res => res.json())

            .then(() => {

                closeForm();

                loadAssignments();

            });

    }

    // UPDATE
    else {

        fetch("http://localhost:8080/api/assignments/" + editId, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(assignment)

        })

            .then(res => res.json())

            .then(() => {

                closeForm();

                loadAssignments();

            });

    }

}

// Edit
function editAssignment(id) {

    let item = assignments.find(a => a.id == id);

    editId = item.id;

    document.getElementById("studentName").value =
        item.studentName;

    document.getElementById("department").value =
        item.department;

    document.getElementById("assignment1").value =
        item.assignment1;

    document.getElementById("status1").value =
        item.status1;

    document.getElementById("assignment2").value =
        item.assignment2;

    document.getElementById("status2").value =
        item.status2;

    document.getElementById("assignment3").value =
        item.assignment3;

    document.getElementById("status3").value =
        item.status3;

    document.querySelector(".popup h2").innerText =
        "✏ Edit Assignment";

    document.getElementById("popup").style.display = "flex";

}

// Delete
function deleteAssignment(id) {

    if (confirm("Delete this assignment?")) {

        fetch("http://localhost:8080/api/assignments/" + id, {

            method: "DELETE"

        })

            .then(() => {

                loadAssignments();

            });

    }

}


// ==============================
// SEARCH STUDENT
// ==============================

function searchAssignment() {

    let value = document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = assignments.filter(item =>

        item.studentName.toLowerCase().includes(value) ||

        item.department.toLowerCase().includes(value) ||

        item.assignment1.toLowerCase().includes(value) ||

        item.assignment2.toLowerCase().includes(value) ||

        item.assignment3.toLowerCase().includes(value)

    );

    displayAssignments(filtered);

}


// ==============================
// SEARCH DEPARTMENT
// ==============================

function filterDepartment() {

    let dept = document.getElementById("departmentFilter")
        .value
        .trim()
        .toLowerCase();

    if (dept === "" || dept === "all") {

        displayAssignments(assignments);

        return;

    }

    let filtered = assignments.filter(item =>

        item.department.toLowerCase() === dept

    );

    displayAssignments(filtered);

}


// ==============================
// COMPLETED FILTER
// ==============================

function showCompleted(number) {

    let filtered = assignments.filter(item => {

        let status = "";

        if (number === 1) {

            status = item.status1;

        }

        else if (number === 2) {

            status = item.status2;

        }

        else if (number === 3) {

            status = item.status3;

        }

        // Exact status comparison
        return status.trim().toLowerCase() === "✔ completed" ||
               status.trim().toLowerCase() === "completed";

    });

    displayAssignments(filtered);

}


// ==============================
// NOT COMPLETED FILTER
// ==============================

function showNotCompleted(number) {

    let filtered = assignments.filter(item => {

        let status = "";

        if (number === 1) {

            status = item.status1;

        }

        else if (number === 2) {

            status = item.status2;

        }

        else if (number === 3) {

            status = item.status3;

        }

        // Exact status comparison
        return status.trim().toLowerCase() === "❌ not completed" ||
               status.trim().toLowerCase() === "not completed";

    });

    displayAssignments(filtered);

}


// ==============================
// CLEAR FORM
// ==============================

function clearForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("department").value = "";

    document.getElementById("assignment1").value = "";

    document.getElementById("assignment2").value = "";

    document.getElementById("assignment3").value = "";

    document.getElementById("status1").selectedIndex = 0;

    document.getElementById("status2").selectedIndex = 0;

    document.getElementById("status3").selectedIndex = 0;

}
