let notifications = [];
let editId = null;

// Load Data
window.onload = function () {

    loadNotifications();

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
        "➕ Add Notification";

    document.getElementById("popup").style.display = "flex";

}

// Close Form
function closeForm() {

    document.getElementById("popup").style.display = "none";

}

// Load Notifications
function loadNotifications() {

    fetch("http://localhost:8080/api/notifications")

        .then(res => res.json())

        .then(data => {

            notifications = data;

            displayNotifications(notifications);

            showTodayNotification();

        });

}

// Display Table
function displayNotifications(list) {

    let table =
        document.getElementById("notificationTable");

    table.innerHTML = "";

    list.forEach(notification => {

        table.innerHTML += `

<tr>

<td>${notification.id}</td>

<td>${notification.title}</td>

<td>${notification.message}</td>

<td>${notification.department}</td>

<td>${notification.notificationDate}</td>

<td>${notification.priority}</td>

<td>

<button class="edit-btn"

onclick="editNotification(${notification.id})">

✏ Edit

</button>

<button class="delete-btn"

onclick="deleteNotification(${notification.id})">

🗑 Delete

</button>

</td>

</tr>

`;

    });

}

// Save Notification
function saveNotification() {

    let notification = {

        title:

        document.getElementById("title").value.trim(),

        message:

        document.getElementById("message").value.trim(),

        department:

        document.getElementById("department").value.trim(),

        notificationDate:

        document.getElementById("date").value,

        priority:

        document.getElementById("priority").value

    };

    if (

        notification.title == "" ||

        notification.message == "" ||

        notification.department == "" ||

        notification.notificationDate == ""

    ) {

        alert("Please fill all fields.");

        return;

    }

    // ADD

    if (editId == null) {

        fetch("http://localhost:8080/api/notifications", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(notification)

        })

            .then(res => res.json())

            .then(() => {

                closeForm();

                clearForm();

                loadNotifications();

            });

    }

    // UPDATE

    else {

        fetch("http://localhost:8080/api/notifications/" + editId, {

            method: "PUT",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(notification)

        })

            .then(res => res.json())

            .then(() => {

                closeForm();

                clearForm();

                loadNotifications();

            });

    }

}

// Edit
function editNotification(id) {

    let n = notifications.find(x => x.id == id);

    editId = n.id;

    document.getElementById("title").value =
        n.title;

    document.getElementById("message").value =
        n.message;

    document.getElementById("department").value =
        n.department;

    document.getElementById("date").value =
        n.notificationDate;

    document.getElementById("priority").value =
        n.priority;

    document.getElementById("popupTitle").innerHTML =
        "✏ Edit Notification";

    document.getElementById("popup").style.display =
        "flex";

}

// Delete
function deleteNotification(id) {

    if (confirm("Delete this notification?")) {

        fetch("http://localhost:8080/api/notifications/" + id, {

            method: "DELETE"

        })

            .then(() => {

                loadNotifications();

            });

    }

}
// ========================================
// SEARCH NOTIFICATION
// ========================================

function searchNotification() {

    let value = document.getElementById("search")
        .value
        .toLowerCase();

    let filtered = notifications.filter(notification =>

        notification.title.toLowerCase().includes(value) ||

        notification.message.toLowerCase().includes(value) ||

        notification.department.toLowerCase().includes(value) ||

        notification.priority.toLowerCase().includes(value)

    );

    displayNotifications(filtered);

}



// ========================================
// SEARCH DEPARTMENT
// ========================================

function searchDepartment() {

    let dept = document.getElementById("deptSearch")
        .value
        .trim()
        .toLowerCase();

    if (dept === "" || dept === "all") {

        displayNotifications(notifications);

        return;

    }

    let filtered = notifications.filter(notification =>

        notification.department.toLowerCase() === dept

    );

    displayNotifications(filtered);

}



// ========================================
// SHOW IMPORTANT (HIGH PRIORITY)
// ========================================

function showImportant() {

    let filtered = notifications.filter(notification =>

        notification.priority.toLowerCase() === "high"

    );

    displayNotifications(filtered);

}



// ========================================
// SHOW ALL
// ========================================

function showAll() {

    displayNotifications(notifications);

}



// ========================================
// TODAY'S NOTIFICATION POPUP
// ========================================

function showTodayNotification() {

    let today = new Date().toISOString().split("T")[0];

    let todayNotification = notifications.find(notification =>

        notification.notificationDate === today

    );

    if (todayNotification) {

        document.getElementById("alertMessage").innerHTML =
            "<strong>" + todayNotification.title + "</strong><br><br>" +
            todayNotification.message;

        document.getElementById("alertPopup").style.display = "flex";

    }

}



// ========================================
// CLOSE ALERT POPUP
// ========================================

function closeAlert() {

    document.getElementById("alertPopup").style.display = "none";

}



// ========================================
// CLEAR FORM
// ========================================

function clearForm() {

    document.getElementById("title").value = "";

    document.getElementById("message").value = "";

    document.getElementById("department").value = "";

    document.getElementById("date").value = "";

    document.getElementById("priority").selectedIndex = 0;

}