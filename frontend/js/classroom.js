let classrooms = [];
let editId = null;

// Load
window.onload = function () {
    loadClassrooms();
};

// Dashboard
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Open Form
function openForm() {

    editId = null;

    clearForm();

    document.getElementById("popupTitle").innerHTML =
        "➕ Add Classroom";

    document.getElementById("popup").style.display = "flex";

}

// Close Form
function closeForm() {

    document.getElementById("popup").style.display = "none";

}

// Load Data
function loadClassrooms() {

    fetch("http://localhost:8080/api/classrooms")

        .then(res => res.json())

        .then(data => {

            classrooms = data;

            displayClassrooms(classrooms);

        });

}

// Display Table
function displayClassrooms(list) {

    let table = document.getElementById("classroomTable");

    table.innerHTML = "";

    list.forEach(room => {

        table.innerHTML += `

        <tr>

            <td>${room.id}</td>

            <td>${room.roomNo}</td>

            <td>${room.block}</td>

            <td>${room.floor}</td>

            <td>${room.department}</td>

            <td>${room.capacity}</td>

            <td>${room.type}</td>

            <td>${room.status}</td>

            <td>

                <button class="edit-btn"
                onclick="editClassroom(${room.id})">

                ✏ Edit

                </button>

                <button class="delete-btn"
                onclick="deleteClassroom(${room.id})">

                🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Save
function saveClassroom() {

    let classroom = {

        roomNo: document.getElementById("room").value.trim(),

        block: document.getElementById("block").value.trim(),

        floor: document.getElementById("floor").value.trim(),

        department: document.getElementById("department").value.trim(),

        capacity: parseInt(document.getElementById("capacity").value),

        type: document.getElementById("type").value.trim(),

        status: document.getElementById("status").value

    };

    if (

        classroom.roomNo === "" ||

        classroom.block === "" ||

        classroom.floor === "" ||

        classroom.department === "" ||

        classroom.type === "" ||

        isNaN(classroom.capacity)

    ) {

        alert("Please fill all fields.");

        return;

    }

    // ADD

    if (editId == null) {

        fetch("http://localhost:8080/api/classrooms", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(classroom)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadClassrooms();

        });

    }

    // UPDATE

    else {

        fetch("http://localhost:8080/api/classrooms/" + editId, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(classroom)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadClassrooms();

        });

    }

}

// Edit
function editClassroom(id) {

    let room = classrooms.find(c => c.id == id);

    editId = room.id;

    document.getElementById("room").value =
        room.roomNo;

    document.getElementById("block").value =
        room.block;

    document.getElementById("floor").value =
        room.floor;

    document.getElementById("department").value =
        room.department;

    document.getElementById("capacity").value =
        room.capacity;

    document.getElementById("type").value =
        room.type;

    document.getElementById("status").value =
        room.status;

    document.getElementById("popupTitle").innerHTML =
        "✏ Edit Classroom";

    document.getElementById("popup").style.display =
        "flex";

}

// Delete
function deleteClassroom(id) {

    if (confirm("Delete this classroom?")) {

        fetch("http://localhost:8080/api/classrooms/" + id, {

            method: "DELETE"

        })

        .then(() => {

            loadClassrooms();

        });

    }

}
// =====================================
// SEARCH CLASSROOM
// =====================================

function searchClassroom() {

    let value = document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = classrooms.filter(room =>

        room.roomNo.toLowerCase().includes(value) ||

        room.block.toLowerCase().includes(value) ||

        room.floor.toLowerCase().includes(value) ||

        room.department.toLowerCase().includes(value) ||

        room.type.toLowerCase().includes(value) ||

        room.status.toLowerCase().includes(value) ||

        room.capacity.toString().includes(value)

    );

    displayClassrooms(filtered);

}



// =====================================
// SEARCH DEPARTMENT
// =====================================

function searchDepartment() {

    let dept = document.getElementById("deptSearch")
        .value
        .trim()
        .toLowerCase();

    if (dept === "" || dept === "all") {

        displayClassrooms(classrooms);

        return;

    }

    let filtered = classrooms.filter(room =>

        room.department.toLowerCase() === dept

    );

    displayClassrooms(filtered);

}



// =====================================
// AVAILABLE
// =====================================

function showAvailable() {

    let filtered = classrooms.filter(room =>

        room.status.toLowerCase() === "available"

    );

    displayClassrooms(filtered);

}



// =====================================
// OCCUPIED
// =====================================

function showOccupied() {

    let filtered = classrooms.filter(room =>

        room.status.toLowerCase() === "occupied"

    );

    displayClassrooms(filtered);

}



// =====================================
// SHOW ALL
// =====================================

function showAll() {

    displayClassrooms(classrooms);

}



// =====================================
// CLEAR FORM
// =====================================

function clearForm() {

    document.getElementById("room").value = "";

    document.getElementById("block").value = "";

    document.getElementById("floor").value = "";

    document.getElementById("department").value = "";

    document.getElementById("capacity").value = "";

    document.getElementById("type").value = "";

    document.getElementById("status").selectedIndex = 0;

}