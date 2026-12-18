let timetables = [];

let editId = null;

// Load Timetable
window.onload = function () {
    loadTimetable();
};

// Dashboard
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Open Form
function openForm() {

    document.getElementById("popup").style.display = "flex";

    document.getElementById("popupTitle").innerText =
        "➕ Add Timetable";

    editId = null;

    clearForm();

}

// Close Form
function closeForm() {

    document.getElementById("popup").style.display = "none";

}

// Save Timetable
function saveTimetable() {

    let timetable = {

        day: document.getElementById("day").value.trim(),

        subject: document.getElementById("subject").value.trim(),

        faculty: document.getElementById("faculty").value.trim(),

        room: document.getElementById("room").value.trim(),

        time: document.getElementById("time").value

    };

    if (
        timetable.day === "" ||
        timetable.subject === "" ||
        timetable.faculty === "" ||
        timetable.room === "" ||
        timetable.time === ""
    ) {

        alert("Please fill all fields.");

        return;

    }

    // ADD

    if (editId == null) {

        fetch("http://localhost:8080/api/timetable", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(timetable)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadTimetable();

        });

    }

    // UPDATE

    else {

        fetch("http://localhost:8080/api/timetable/" + editId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(timetable)

        })

        .then(res => res.json())

        .then(() => {

            closeForm();

            clearForm();

            loadTimetable();

        });

    }

}

// Load Timetable
function loadTimetable() {

    fetch("http://localhost:8080/api/timetable")

    .then(res => res.json())

    .then(data => {

        timetables = data;

        let table = document.getElementById("timetableTable");

        table.innerHTML = "";

        timetables.forEach(timetable => {

            table.innerHTML += `

            <tr>

                <td>${timetable.id}</td>

                <td>${timetable.day}</td>

                <td>${timetable.subject}</td>

                <td>${timetable.faculty}</td>

                <td>${timetable.room}</td>

                <td>${timetable.time}</td>

                <td>

                    <button class="edit-btn"
                    onclick="editTimetable(${timetable.id})">

                    ✏ Edit

                    </button>

                    <button class="delete-btn"
                    onclick="deleteTimetable(${timetable.id})">

                    🗑 Delete

                    </button>

                </td>

            </tr>

            `;

        });

    });

}

// Edit
function editTimetable(id) {

    let timetable = timetables.find(t => t.id == id);

    editId = timetable.id;

    document.getElementById("day").value =
        timetable.day;

    document.getElementById("subject").value =
        timetable.subject;

    document.getElementById("faculty").value =
        timetable.faculty;

    document.getElementById("room").value =
        timetable.room;

    document.getElementById("time").value =
        timetable.time;

    document.getElementById("popupTitle").innerText =
        "✏ Edit Timetable";

    document.getElementById("popup").style.display =
        "flex";

}

// Delete
function deleteTimetable(id) {

    if (confirm("Delete this timetable?")) {

        fetch("http://localhost:8080/api/timetable/" + id, {

            method: "DELETE"

        })

        .then(() => {

            loadTimetable();

        });

    }

}

// Search
function searchTimetable() {

    let value = document
        .getElementById("search")
        .value
        .toLowerCase();

    let rows = document.querySelectorAll("#timetableTable tr");

    rows.forEach(row => {

        row.style.display =
            row.innerText.toLowerCase().includes(value)
                ? ""
                : "none";

    });

}

// Clear Form
function clearForm() {

    document.getElementById("day").value = "";

    document.getElementById("subject").value = "";

    document.getElementById("faculty").value = "";

    document.getElementById("room").value = "";

    document.getElementById("time").value = "";

}