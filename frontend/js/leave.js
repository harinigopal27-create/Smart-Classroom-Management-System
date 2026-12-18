
 // ================================
 // Leave Management
 // ================================

const API = "http://localhost:8080/api/leaves";

let leaves = [];
let editId = null;

// ================================
// PAGE LOAD
// ================================

window.onload = function () {
    loadLeaves();
};

// ================================
// DASHBOARD
// ================================

function goDashboard() {
    window.location.href = "dashboard.html";
}

// ================================
// OPEN POPUP
// ================================

function openForm() {

    editId = null;

    clearForm();

    document.getElementById("popupTitle").innerHTML =
        "➕ Apply Leave";

    document.getElementById("popup").style.display = "flex";
}

// ================================
// CLOSE POPUP
// ================================

function closeForm() {
    document.getElementById("popup").style.display = "none";
}

// ================================
// LOAD LEAVES
// ================================

function loadLeaves() {

    fetch(API)

        .then(response => {
            if (!response.ok) {
                throw new Error("Unable to load leave records");
            }
            return response.json();
        })

        .then(data => {

            leaves = data;

            displayLeaves(leaves);

        })

        .catch(error => {
            console.error(error);
            alert("Unable to load leave records.");
        });
}

// ================================
// DISPLAY TABLE
// ================================

function displayLeaves(data) {

    let table = document.getElementById("leaveTable");

    table.innerHTML = "";

    data.forEach(leave => {

        let status = (leave.status || "Pending").trim();

        let statusClass = "";

        if (status.toLowerCase() === "approved") {
            statusClass = "status-approved";
        }

        else if (status.toLowerCase() === "rejected") {
            statusClass = "status-rejected";
        }

        else {
            statusClass = "status-pending";
        }

        let actionButtons = "";

        if (status.toLowerCase() === "pending") {

            actionButtons = `
                <button class="approve-btn"
                onclick="updateLeaveStatus(${leave.id}, 'Approved')">
                ✔ Approve
                </button>

                <button class="reject-btn"
                onclick="updateLeaveStatus(${leave.id}, 'Rejected')">
                ✖ Reject
                </button>
            `;

        }

        table.innerHTML += `

        <tr>

            <td>${leave.id}</td>

            <td>${leave.name}</td>

            <td>${leave.department}</td>

            <td>${leave.leaveType}</td>

            <td>${leave.fromDate}</td>

            <td>${leave.toDate}</td>

            <td>${leave.reason}</td>

            <td>
                <span class="${statusClass}">
                    ${status}
                </span>
            </td>

            <td>

                ${actionButtons}

                <button class="edit-btn"
                onclick="editLeave(${leave.id})">
                ✏ Edit
                </button>

                <button class="delete-btn"
                onclick="deleteLeave(${leave.id})">
                🗑 Delete
                </button>

            </td>

        </tr>

        `;

    });

}

// ================================
// SAVE LEAVE
// ================================

function saveLeave() {

    let existingLeave = editId !== null
        ? leaves.find(item => item.id == editId)
        : null;

    let leave = {

        name: document.getElementById("name").value.trim(),

        department: document.getElementById("department").value.trim(),

        leaveType: document.getElementById("leaveType").value,

        fromDate: document.getElementById("fromDate").value,

        toDate: document.getElementById("toDate").value,

        reason: document.getElementById("reason").value.trim(),

        // Keep existing status while editing.
        // New applications start as Pending.

        status: existingLeave
            ? existingLeave.status
            : "Pending"

    };

    if (

        leave.name === "" ||

        leave.department === "" ||

        leave.fromDate === "" ||

        leave.toDate === "" ||

        leave.reason === ""

    ) {

        alert("Please fill all fields.");

        return;

    }

    if (leave.toDate < leave.fromDate) {

        alert("To Date cannot be earlier than From Date.");

        return;

    }

    // ADD LEAVE

    if (editId === null) {

        fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(leave)

        })

            .then(response => {

                if (!response.ok) {
                    throw new Error("Unable to apply leave");
                }

                return response.json();

            })

            .then(() => {

                alert("Leave applied successfully!");

                closeForm();

                loadLeaves();

            })

            .catch(error => {

                console.error(error);

                alert("Unable to apply leave.");

            });

    }

    // UPDATE LEAVE

    else {

        fetch(API + "/" + editId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(leave)

        })

            .then(response => {

                if (!response.ok) {
                    throw new Error("Unable to update leave");
                }

                return response.json();

            })

            .then(() => {

                alert("Leave updated successfully!");

                closeForm();

                loadLeaves();

            })

            .catch(error => {

                console.error(error);

                alert("Unable to update leave.");

            });

    }

}

// ================================
// EDIT LEAVE
// ================================

function editLeave(id) {

    let leave = leaves.find(item => item.id == id);

    if (!leave) {
        alert("Leave record not found.");
        return;
    }

    editId = id;

    document.getElementById("name").value =
        leave.name;

    document.getElementById("department").value =
        leave.department;

    document.getElementById("leaveType").value =
        leave.leaveType;

    document.getElementById("fromDate").value =
        leave.fromDate;

    document.getElementById("toDate").value =
        leave.toDate;

    document.getElementById("reason").value =
        leave.reason;

    document.getElementById("popupTitle").innerHTML =
        "✏ Edit Leave";

    document.getElementById("popup").style.display =
        "flex";

}

// ================================
// APPROVE / REJECT LEAVE
// ================================

function updateLeaveStatus(id, newStatus) {

    let leave = leaves.find(item => item.id == id);

    if (!leave) {
        alert("Leave record not found.");
        return;
    }

    if (leave.status !== "Pending") {
        alert("This leave request has already been processed.");
        return;
    }

    if (!confirm("Are you sure you want to " +
        newStatus.toLowerCase() + " this leave?")) {
        return;
    }

    let updatedLeave = {

        name: leave.name,

        department: leave.department,

        leaveType: leave.leaveType,

        fromDate: leave.fromDate,

        toDate: leave.toDate,

        reason: leave.reason,

        status: newStatus

    };

    fetch(API + "/" + id, {

        method: "PUT",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(updatedLeave)

    })

        .then(response => {

            if (!response.ok) {
                throw new Error("Unable to update leave status");
            }

            return response.json();

        })

        .then(() => {

            alert("Leave " + newStatus + " successfully!");

            loadLeaves();

        })

        .catch(error => {

            console.error(error);

            alert("Unable to update leave status.");

        });

}

// ================================
// DELETE LEAVE
// ================================

function deleteLeave(id) {

    if (confirm("Delete this leave record?")) {

        fetch(API + "/" + id, {

            method: "DELETE"

        })

            .then(response => {

                if (!response.ok) {
                    throw new Error("Unable to delete leave");
                }

                loadLeaves();

            })

            .catch(error => {

                console.error(error);

                alert("Unable to delete leave.");

            });

    }

}

// ======================================
// SEARCH LEAVE
// ======================================

function searchLeave() {

    let keyword = document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = leaves.filter(leave =>

        leave.name.toLowerCase().includes(keyword) ||

        leave.department.toLowerCase().includes(keyword) ||

        leave.leaveType.toLowerCase().includes(keyword) ||

        leave.reason.toLowerCase().includes(keyword)

    );

    displayLeaves(filtered);

}

// ======================================
// SEARCH DEPARTMENT
// ======================================

function searchDepartment() {

    let dept = document.getElementById("deptSearch")
        .value
        .trim()
        .toLowerCase();

    if (dept === "" || dept === "all") {

        displayLeaves(leaves);

        return;

    }

    let filtered = leaves.filter(leave =>

        leave.department.toLowerCase() === dept

    );

    displayLeaves(filtered);

}

// ======================================
// SHOW PENDING
// ======================================

function showPending() {

    let filtered = leaves.filter(leave =>

        leave.status &&
        leave.status.trim().toLowerCase() === "pending"

    );

    displayLeaves(filtered);

}

// ======================================
// SHOW ALL
// ======================================

function showAll() {

    displayLeaves(leaves);

}

// ======================================
// CLEAR FORM
// ======================================

function clearForm() {

    document.getElementById("name").value = "";

    document.getElementById("department").value = "";

    document.getElementById("leaveType").selectedIndex = 0;

    document.getElementById("fromDate").value = "";

    document.getElementById("toDate").value = "";

    document.getElementById("reason").value = "";

}
