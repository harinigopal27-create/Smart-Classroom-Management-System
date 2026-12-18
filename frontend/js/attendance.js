let attendances = [];

let editId = null;

// Load Attendance
window.onload = function () {

    loadAttendance();

};

// Dashboard
function goDashboard() {

    window.location.href = "dashboard.html";

}

// Open Form
function openForm() {

    document.getElementById("popup").style.display = "flex";

    document.getElementById("popupTitle").innerText =
        "📅 Mark Attendance";

    editId = null;

    clearForm();

}

// Close Form
function closeForm() {

    document.getElementById("popup").style.display = "none";

}

// Save Attendance
function saveAttendance() {

    let attendance = {

        studentName:
            document.getElementById("studentName").value.trim(),

        rollNo:
            document.getElementById("rollNo").value.trim(),

        department:
            document.getElementById("department").value.trim(),

        attendanceDate:
            document.getElementById("date").value,

        status:
            document.getElementById("status").value

    };

    if (
        attendance.studentName === "" ||
        attendance.rollNo === "" ||
        attendance.department === "" ||
        attendance.attendanceDate === "" ||
        attendance.status === ""
    ) {

        alert("Please fill all fields.");

        return;

    }

    // ADD

    if (editId == null) {

        fetch("http://localhost:8080/api/attendance", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(attendance)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadAttendance();

        });

    }

    // UPDATE

    else {

        fetch("http://localhost:8080/api/attendance/" + editId, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(attendance)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadAttendance();

        });

    }

}

// Load Attendance

function loadAttendance() {

    fetch("http://localhost:8080/api/attendance")

    .then(res => res.json())

    .then(data => {

        attendances = data;

        displayAttendance(attendances);

    });

}

// Display Table

function displayAttendance(list) {

    let table =
        document.getElementById("attendanceTable");

    table.innerHTML = "";

    list.forEach(attendance => {

        table.innerHTML += `

        <tr>

            <td>${attendance.id}</td>

            <td>${attendance.studentName}</td>

            <td>${attendance.rollNo}</td>

            <td>${attendance.department}</td>

            <td>${attendance.attendanceDate}</td>

            <td>${attendance.status}</td>

            <td>

                <button class="edit-btn"
                onclick="editAttendance(${attendance.id})">

                ✏ Edit

                </button>

                <button class="delete-btn"
                onclick="deleteAttendance(${attendance.id})">

                🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Edit

function editAttendance(id) {

    let attendance =
        attendances.find(a => a.id == id);

    editId = attendance.id;

    document.getElementById("studentName").value =
        attendance.studentName;

    document.getElementById("rollNo").value =
        attendance.rollNo;

    document.getElementById("department").value =
        attendance.department;

    document.getElementById("date").value =
        attendance.attendanceDate;

    document.getElementById("status").value =
        attendance.status;

    document.getElementById("popupTitle").innerText =
        "✏ Edit Attendance";

    document.getElementById("popup").style.display =
        "flex";

}

// Delete

function deleteAttendance(id) {

    if (confirm("Delete this attendance?")) {

        fetch("http://localhost:8080/api/attendance/" + id, {

            method: "DELETE"

        })

        .then(() => {

            loadAttendance();

        });

    }

}
// Search Student

function searchAttendance() {

    let value =
        document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = attendances.filter(attendance =>

        attendance.studentName.toLowerCase().includes(value) ||

        attendance.rollNo.toLowerCase().includes(value) ||

        attendance.department.toLowerCase().includes(value) ||

        attendance.status.toLowerCase().includes(value) ||

        attendance.attendanceDate.toLowerCase().includes(value)

    );

    displayAttendance(filtered);

}



// Search Department

function searchDepartment() {

    let dept =
        document.getElementById("deptSearch")
        .value
        .trim()
        .toLowerCase();

    if (dept === "" || dept === "all") {

        displayAttendance(attendances);

        return;

    }

    let filtered = attendances.filter(attendance =>

        attendance.department.toLowerCase() === dept

    );

    displayAttendance(filtered);

}



// Present

function showPresent() {

    let filtered = attendances.filter(attendance =>

        attendance.status === "Present"

    );

    displayAttendance(filtered);

}



// Absent

function showAbsent() {

    let filtered = attendances.filter(attendance =>

        attendance.status === "Absent"

    );

    displayAttendance(filtered);

}



// OD

function showOD() {

    let filtered = attendances.filter(attendance =>

        attendance.status === "OD"

    );

    displayAttendance(filtered);

}



// Clear Form

function clearForm() {

    document.getElementById("studentName").value = "";

    document.getElementById("rollNo").value = "";

    document.getElementById("department").value = "";

    document.getElementById("date").value = "";

    document.getElementById("status").value = "Present";

}