let exams = [];
let editId = null;

// Load Exams
window.onload = function () {
    loadExams();
};

// Dashboard
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Open Form
function openForm() {

    editId = null;

    clearForm();

    document.getElementById("popupTitle").innerText =
        "➕ Add Exam";

    document.getElementById("popup").style.display = "flex";

}

// Close Form
function closeForm() {

    document.getElementById("popup").style.display = "none";

}

// Load Exams
function loadExams() {

    fetch("http://localhost:8080/api/exams")

    .then(res => res.json())

    .then(data => {

        exams = data;

        displayExams(exams);

    });

}

// Display Exams
function displayExams(list) {

    let table = document.getElementById("examTable");

    table.innerHTML = "";

    list.forEach(exam => {

        table.innerHTML += `

        <tr>

            <td>${exam.id}</td>

            <td>${exam.examName}</td>

            <td>${exam.course}</td>

            <td>${exam.examDate}</td>

            <td>${exam.examTime}</td>

            <td>${exam.room}</td>

            <td>${exam.totalMarks}</td>

            <td>

                <button class="edit-btn"
                onclick="editExam(${exam.id})">

                ✏ Edit

                </button>

                <button class="delete-btn"
                onclick="deleteExam(${exam.id})">

                🗑 Delete

                </button>

            </td>

        </tr>

        `;

    });

}

// Save Exam
function saveExam() {

    let exam = {

        examName:
            document.getElementById("examName").value.trim(),

        course:
            document.getElementById("course").value.trim(),

        examDate:
            document.getElementById("date").value,

        examTime:
            document.getElementById("time").value.trim(),

        room:
            document.getElementById("room").value.trim(),

        totalMarks:
            parseInt(document.getElementById("marks").value)

    };

    if (
        exam.examName === "" ||
        exam.course === "" ||
        exam.examDate === "" ||
        exam.examTime === "" ||
        exam.room === "" ||
        isNaN(exam.totalMarks)
    ) {

        alert("Please fill all fields.");

        return;

    }

    if (editId == null) {

        fetch("http://localhost:8080/api/exams", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(exam)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadExams();

        });

    }

    else {

        fetch("http://localhost:8080/api/exams/" + editId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(exam)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadExams();

        });

    }

}

// Edit
function editExam(id) {

    let exam = exams.find(e => e.id == id);

    editId = exam.id;

    document.getElementById("examName").value =
        exam.examName;

    document.getElementById("course").value =
        exam.course;

    document.getElementById("date").value =
        exam.examDate;

    document.getElementById("time").value =
        exam.examTime;

    document.getElementById("room").value =
        exam.room;

    document.getElementById("marks").value =
        exam.totalMarks;

    document.getElementById("popupTitle").innerText =
        "✏ Edit Exam";

    document.getElementById("popup").style.display =
        "flex";

}

// Delete
function deleteExam(id) {

    if (confirm("Delete this exam?")) {

        fetch("http://localhost:8080/api/exams/" + id, {

            method: "DELETE"

        })

        .then(() => {

            loadExams();

        });

    }

}
// ===============================
// SEARCH EXAM
// ===============================

function searchExam() {

    let value = document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = exams.filter(exam =>

        exam.examName.toLowerCase().includes(value) ||

        exam.course.toLowerCase().includes(value) ||

        exam.room.toLowerCase().includes(value) ||

        exam.examDate.toLowerCase().includes(value) ||

        exam.examTime.toLowerCase().includes(value) ||

        exam.totalMarks.toString().includes(value)

    );

    displayExams(filtered);

}



// ===============================
// CLEAR FORM
// ===============================

function clearForm() {

    document.getElementById("examName").value = "";

    document.getElementById("course").value = "";

    document.getElementById("date").value = "";

    document.getElementById("time").value = "";

    document.getElementById("room").value = "";

    document.getElementById("marks").value = "";

}