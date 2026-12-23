
const API_URL = "http://localhost:8080/api/maintenance";

let maintenanceRequests = [];
let currentFilter = "All";

const form = document.getElementById("maintenanceForm");
const table = document.getElementById("maintenanceTable");
const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const requestModal = document.getElementById("requestModal");

const currentRole = localStorage.getItem("role") || "";


// OPEN POPUP

function openForm() {
    form.reset();
    requestModal.style.display = "flex";
}


// CLOSE POPUP

function closeForm() {
    requestModal.style.display = "none";
}


// CLOSE POPUP WHEN CLICKING OUTSIDE

requestModal.addEventListener("click", function(event) {
    if (event.target === requestModal) {
        closeForm();
    }
});


// LOAD REQUESTS

async function loadRequests() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load requests");
        }

        maintenanceRequests = await response.json();

        updateSummary();
        displayRequests();

    } catch (error) {
        console.error(error);

        table.innerHTML = `
            <tr>
                <td colspan="10">
                    Unable to load maintenance requests.
                    Please check the backend.
                </td>
            </tr>
        `;
    }
}


// UPDATE SUMMARY CARDS

function updateSummary() {

    document.getElementById("totalCount").textContent =
        maintenanceRequests.length;

    document.getElementById("pendingCount").textContent =
        maintenanceRequests.filter(
            request => request.status === "Pending"
        ).length;

    document.getElementById("progressCount").textContent =
        maintenanceRequests.filter(
            request => request.status === "In Progress"
        ).length;

    document.getElementById("completedCount").textContent =
        maintenanceRequests.filter(
            request => request.status === "Completed"
        ).length;
}


// DISPLAY REQUESTS

function displayRequests() {

    const searchText = searchInput.value.trim().toLowerCase();
    const selectedDepartment = departmentFilter.value;

    const filteredRequests = maintenanceRequests.filter(request => {

        const matchesStatus =
            currentFilter === "All" ||
            request.status === currentFilter;

        const matchesDepartment =
            selectedDepartment === "" ||
            request.department === selectedDepartment;

        const searchableText = `
            ${request.requesterName}
            ${request.department}
            ${request.classroom}
            ${request.issueType}
            ${request.description}
            ${request.role}
        `.toLowerCase();

        const matchesSearch =
            searchableText.includes(searchText);

        return matchesStatus && matchesDepartment && matchesSearch;
    });


    if (filteredRequests.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="10">No maintenance requests found.</td>
            </tr>
        `;

        return;
    }


    table.innerHTML = filteredRequests.map(request => {

        const statusClass =
            request.status === "Completed" ? "completed" :
            request.status === "In Progress" ? "progress" :
            "pending";


        let actionControls = `
            <span class="status ${statusClass}">
                ${escapeHTML(request.status)}
            </span>
        `;


        // ADMIN CONTROLS

        if (currentRole === "Admin") {

            actionControls = `
                <select onchange="updateStatus(${request.id}, this.value)">

                    <option value="Pending"
                    ${request.status === "Pending" ? "selected" : ""}>
                        Pending
                    </option>

                    <option value="In Progress"
                    ${request.status === "In Progress" ? "selected" : ""}>
                        In Progress
                    </option>

                    <option value="Completed"
                    ${request.status === "Completed" ? "selected" : ""}>
                        Completed
                    </option>

                </select>

                <br><br>

                <button class="delete-btn"
                onclick="deleteRequest(${request.id})">
                    Delete
                </button>
            `;
        }


        return `
            <tr>

                <td>${request.id}</td>

                <td>${escapeHTML(request.requesterName)}</td>

                <td>${escapeHTML(request.role)}</td>

                <td>${escapeHTML(request.department)}</td>

                <td>${escapeHTML(request.classroom)}</td>

                <td>${escapeHTML(request.issueType)}</td>

                <td>${escapeHTML(request.description)}</td>

                <td>${escapeHTML(request.submittedDate || "")}</td>

                <td>
                    <span class="status ${statusClass}">
                        ${escapeHTML(request.status)}
                    </span>
                </td>

                <td>${actionControls}</td>

            </tr>
        `;

    }).join("");

}


// STATUS FILTER

function filterStatus(status, button) {

    currentFilter = status;

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayRequests();
}


// RESET SEARCH AND FILTERS

function resetFilters() {

    searchInput.value = "";
    departmentFilter.value = "";

    currentFilter = "All";

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    document.querySelector(".filter-btn").classList.add("active");

    displayRequests();
}


// SUBMIT MAINTENANCE REQUEST

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const requestData = {

        requesterName:
            document.getElementById("requesterName").value.trim(),

        role:
            document.getElementById("role").value,

        department:
            document.getElementById("department").value,

        classroom:
            document.getElementById("classroom").value.trim(),

        issueType:
            document.getElementById("issueType").value,

        description:
            document.getElementById("description").value.trim(),

        status: "Pending"
    };


    if (Object.values(requestData).some(value => !value)) {
        alert("Please fill in all fields.");
        return;
    }


    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(requestData)

        });


        if (!response.ok) {
            throw new Error("Request submission failed");
        }


        alert("Maintenance request submitted successfully!");

        closeForm();

        await loadRequests();

    } catch (error) {

        console.error(error);

        alert("Unable to submit request. Please check the backend.");

    }

});


// UPDATE STATUS - ADMIN

async function updateStatus(id, newStatus) {

    if (currentRole !== "Admin") {
        alert("Only Admin can update request status.");
        return;
    }

    const request = maintenanceRequests.find(
        request => request.id === id
    );

    if (!request) return;


    const updatedRequest = {
        ...request,
        status: newStatus
    };


    try {

        const response = await fetch(`${API_URL}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedRequest)

        });


        if (!response.ok) {
            throw new Error("Status update failed");
        }


        alert("Request status updated successfully!");

        await loadRequests();

    } catch (error) {

        console.error(error);

        alert("Unable to update request status.");

    }

}


// DELETE REQUEST - ADMIN

async function deleteRequest(id) {

    if (currentRole !== "Admin") {
        alert("Only Admin can delete requests.");
        return;
    }


    if (!confirm("Are you sure you want to delete this request?")) {
        return;
    }


    try {

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });


        if (!response.ok) {
            throw new Error("Delete failed");
        }


        alert("Request deleted successfully!");

        await loadRequests();

    } catch (error) {

        console.error(error);

        alert("Unable to delete request.");

    }

}


// SEARCH

searchInput.addEventListener("input", displayRequests);

departmentFilter.addEventListener("change", displayRequests);


// HTML SECURITY

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

}


// INITIAL LOAD

loadRequests();
