
const API_URL = "http://localhost:8080/api/feedback";

document.addEventListener("DOMContentLoaded", () => {
    loadFeedback();

    document.getElementById("feedbackSubmitForm")
        .addEventListener("submit", submitFeedback);
});

// OPEN FORM
function openForm() {
    document.getElementById("feedbackForm").style.display = "block";
}

// CLOSE FORM
function closeForm() {
    document.getElementById("feedbackForm").style.display = "none";
    document.getElementById("feedbackSubmitForm").reset();
}

// DASHBOARD
function goDashboard() {
    window.location.href = "dashboard.html";
}

// SUBMIT FEEDBACK
async function submitFeedback(event) {
    event.preventDefault();

    const feedback = {
        studentName: document.getElementById("studentName").value.trim(),
        department: document.getElementById("department").value,
        category: document.getElementById("category").value,
        rating: Number(document.getElementById("rating").value),
        comments: document.getElementById("comments").value.trim(),
        submissionDate: new Date().toISOString().split("T")[0],
        status: "Pending"
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(feedback)
        });

        if (!response.ok) {
            throw new Error("Unable to submit feedback");
        }

        alert("Feedback submitted successfully!");

        document.getElementById("feedbackSubmitForm").reset();
        closeForm();

        loadFeedback();

    } catch (error) {
        console.error(error);
        alert("Unable to submit feedback. Check whether the backend is running.");
    }
}

// LOAD FEEDBACK
async function loadFeedback() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load feedback");
        }

        const feedbackList = await response.json();

        updateSummary(feedbackList);
        displayFeedback(feedbackList);

    } catch (error) {
        console.error(error);

        document.getElementById("feedbackTable").innerHTML =
            `<tr><td colspan="9">Unable to load feedback. Please check the backend.</td></tr>`;
    }
}

// SUMMARY CARDS
function updateSummary(list) {
    document.getElementById("totalCount").textContent = list.length;

    document.getElementById("pendingCount").textContent =
        list.filter(item => item.status === "Pending").length;

    document.getElementById("reviewedCount").textContent =
        list.filter(item => item.status === "Reviewed").length;

    document.getElementById("resolvedCount").textContent =
        list.filter(item => item.status === "Resolved").length;
}

// DISPLAY FEEDBACK
function displayFeedback(list) {
    const table = document.getElementById("feedbackTable");

    const search = document.getElementById("search").value.toLowerCase();
    const department = document.getElementById("deptFilter").value;
    const category = document.getElementById("categoryFilter").value;
    const rating = document.getElementById("ratingFilter").value;

    const filtered = list.filter(item => {
        const matchesSearch =
            (item.studentName || "").toLowerCase().includes(search) ||
            (item.comments || "").toLowerCase().includes(search);

        return matchesSearch &&
            (!department || item.department === department) &&
            (!category || item.category === category) &&
            (!rating || String(item.rating) === rating);
    });

    if (filtered.length === 0) {
        table.innerHTML =
            `<tr><td colspan="9">No feedback records found.</td></tr>`;
        return;
    }

    table.innerHTML = filtered.map(item => {
        const status = item.status || "Pending";
        const statusClass = status.toLowerCase();

        return `
            <tr>
                <td>${item.id}</td>
                <td>${escapeHTML(item.studentName)}</td>
                <td>${escapeHTML(item.department)}</td>
                <td>${escapeHTML(item.category)}</td>
                <td>${"⭐".repeat(Math.max(0, Math.min(5, Number(item.rating) || 0)))}</td>
                <td>${escapeHTML(item.comments)}</td>
                <td>${escapeHTML(item.submissionDate || "-")}</td>
                <td>
                    <span class="status ${statusClass}">
                        ${escapeHTML(status)}
                    </span>
                </td>
                <td>
                    <select onchange="updateStatus(${item.id}, this.value)">
                        <option value="">Update Status</option>
                        <option value="Pending" ${status === "Pending" ? "selected" : ""}>Pending</option>
                        <option value="Reviewed" ${status === "Reviewed" ? "selected" : ""}>Reviewed</option>
                        <option value="Resolved" ${status === "Resolved" ? "selected" : ""}>Resolved</option>
                    </select>
                </td>
            </tr>
        `;
    }).join("");
}

// UPDATE STATUS
async function updateStatus(id, status) {
    if (!status) return;

    try {
        const getResponse = await fetch(`${API_URL}/${id}`);

        if (!getResponse.ok) {
            throw new Error("Feedback record not found");
        }

        const feedback = await getResponse.json();
        feedback.status = status;

        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(feedback)
        });

        if (!response.ok) {
            throw new Error("Unable to update status");
        }

        alert("Feedback status updated successfully!");
        loadFeedback();

    } catch (error) {
        console.error(error);
        alert("Unable to update feedback status.");
        loadFeedback();
    }
}

// ESCAPE HTML TO SAFELY DISPLAY USER INPUT
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}
