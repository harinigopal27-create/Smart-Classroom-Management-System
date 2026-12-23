
let students = [];
let attendances = [];
let results = [];
let exams = [];

let performanceData = [];
let activeFilter = "All";

let departmentChart = null;
let performanceChart = null;

// Load Analytics
window.onload = function () {
    loadAnalytics();
};

// Dashboard
function goDashboard() {
    window.location.href = "dashboard.html";
}

// Load All Data
async function loadAnalytics() {

    try {

        const [studentResponse, attendanceResponse, resultResponse, examResponse] =
            await Promise.all([
                fetch("http://localhost:8080/api/students"),
                fetch("http://localhost:8080/api/attendance"),
                fetch("http://localhost:8080/api/results"),
                fetch("http://localhost:8080/api/exams")
            ]);

        if (
            !studentResponse.ok ||
            !attendanceResponse.ok ||
            !resultResponse.ok ||
            !examResponse.ok
        ) {
            throw new Error("Unable to load analytics data.");
        }

        students = await studentResponse.json();
        attendances = await attendanceResponse.json();
        results = await resultResponse.json();
        exams = await examResponse.json();

        calculatePerformance();

        updateSummary();

        displayStudents();

        createCharts();

    } catch (error) {

        console.error("Analytics Error:", error);

        alert("Unable to load analytics. Please check whether the backend is running.");

    }

}

// Normalize Text
function normalize(value) {

    return String(value || "").trim().toLowerCase();

}

// Escape HTML
function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}

// Find Exam Maximum Marks
function getExamTotalMarks(examName) {

    let exam = exams.find(item =>
        normalize(item.examName) === normalize(examName)
    );

    if (!exam || Number(exam.totalMarks) <= 0) {
        return null;
    }

    return Number(exam.totalMarks);

}

// Calculate Student Attendance
function calculateAttendance(student) {

    let studentAttendance = attendances.filter(item => {

        const rollMatch =
            student.rollNo &&
            item.rollNo &&
            normalize(student.rollNo) === normalize(item.rollNo);

        const nameMatch =
            normalize(student.name) === normalize(item.studentName);

        const departmentMatch =
            normalize(student.department) === normalize(item.department);

        return rollMatch || (nameMatch && departmentMatch);

    });

    let present = 0;
    let absent = 0;

    studentAttendance.forEach(item => {

        let status = normalize(item.status);

        if (status === "present") {
            present++;
        }

        else if (status === "absent") {
            absent++;
        }

        // OD is excluded from the percentage.

    });

    let total = present + absent;

    if (total === 0) {
        return null;
    }

    return (present / total) * 100;

}

// Calculate Student Marks
function calculateMarks(student) {

    let studentResults = results.filter(item =>

        normalize(item.studentName) === normalize(student.name) &&
        normalize(item.department) === normalize(student.department)

    );

    let percentages = [];

    studentResults.forEach(result => {

        let totalMarks = getExamTotalMarks(result.examName);

        let marks = Number(result.marks);

        if (
            totalMarks !== null &&
            Number.isFinite(marks) &&
            marks >= 0
        ) {

            percentages.push(
                Math.min((marks / totalMarks) * 100, 100)
            );

        }

    });

    if (percentages.length === 0) {
        return null;
    }

    let total = percentages.reduce((sum, value) => sum + value, 0);

    return total / percentages.length;

}

// Get Grade
function getGrade(marks) {

    if (marks === null) return "N/A";

    if (marks >= 90) return "A+";
    if (marks >= 80) return "A";
    if (marks >= 70) return "B";
    if (marks >= 60) return "C";
    if (marks >= 50) return "D";

    return "F";

}

// Get Performance Category
function getPerformance(marks) {

    if (marks === null) return "Not Available";

    if (marks >= 85) return "Excellent";
    if (marks >= 70) return "Good";
    if (marks >= 50) return "Average";

    return "Needs Improvement";

}

// Calculate All Students
function calculatePerformance() {

    performanceData = students.map(student => {

        let averageMarks = calculateMarks(student);

        let attendance = calculateAttendance(student);

        return {

            id: student.id,

            rollNo: student.rollNo || "N/A",

            name: student.name || "Unknown",

            department: student.department || "N/A",

            averageMarks: averageMarks,

            attendance: attendance,

            grade: getGrade(averageMarks),

            performance: getPerformance(averageMarks)

        };

    });

}

// Update Summary Cards
function updateSummary() {

    document.getElementById("totalStudents").innerText =
        students.length;

    let validMarks = performanceData.filter(item =>
        item.averageMarks !== null
    );

    let averageMarks = validMarks.length
        ? validMarks.reduce((sum, item) => sum + item.averageMarks, 0) / validMarks.length
        : null;

    document.getElementById("averageMarks").innerText =
        averageMarks === null ? "N/A" : averageMarks.toFixed(1) + "%";

    let validAttendance = performanceData.filter(item =>
        item.attendance !== null
    );

    let averageAttendance = validAttendance.length
        ? validAttendance.reduce((sum, item) => sum + item.attendance, 0) / validAttendance.length
        : null;

    document.getElementById("averageAttendance").innerText =
        averageAttendance === null ? "N/A" : averageAttendance.toFixed(1) + "%";

    let excellentCount = performanceData.filter(item =>
        item.performance === "Excellent"
    ).length;

    document.getElementById("excellentStudents").innerText =
        excellentCount;

}

// Display Students
function displayStudents() {

    let searchValue = normalize(
        document.getElementById("searchInput").value
    );

    let department = normalize(
        document.getElementById("departmentFilter").value
    );

    let filtered = performanceData.filter(student => {

        let matchesSearch =
            normalize(student.name).includes(searchValue) ||
            normalize(student.rollNo).includes(searchValue) ||
            normalize(student.department).includes(searchValue);

        let matchesDepartment =
            department === "" ||
            department === "all" ||
            normalize(student.department) === department;

        let matchesPerformance =
            activeFilter === "All" ||
            student.performance === activeFilter;

        return matchesSearch && matchesDepartment && matchesPerformance;

    });

    let table = document.getElementById("performanceTable");

    table.innerHTML = "";

    if (filtered.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;padding:20px;">
                    No student records found.
                </td>
            </tr>
        `;

        return;

    }

    filtered.forEach(student => {

        let marks = student.averageMarks === null
            ? "N/A"
            : student.averageMarks.toFixed(1) + "%";

        let attendance = student.attendance === null
            ? "N/A"
            : student.attendance.toFixed(1) + "%";

        let performanceClass = "";

        if (student.performance === "Excellent") {
            performanceClass = "excellent";
        }

        else if (student.performance === "Good") {
            performanceClass = "good";
        }

        else if (student.performance === "Average") {
            performanceClass = "average";
        }

        else if (student.performance === "Needs Improvement") {
            performanceClass = "needs-improvement";
        }

        table.innerHTML += `
            <tr>
                <td>${escapeHTML(student.rollNo)}</td>
                <td>${escapeHTML(student.name)}</td>
                <td>${escapeHTML(student.department)}</td>
                <td>${marks}</td>
                <td>${attendance}</td>
                <td>${escapeHTML(student.grade)}</td>
                <td>
                    <span class="${performanceClass}">
                        ${escapeHTML(student.performance)}
                    </span>
                </td>
            </tr>
        `;

    });

}

// Performance Filters
function filterPerformance(type, button) {

    activeFilter = type;

    document.querySelectorAll(".filter-btn").forEach(item => {
        item.classList.remove("active");
    });

    if (button) {
        button.classList.add("active");
    }

    displayStudents();

}

// Reset Filters
function resetFilters() {

    document.getElementById("searchInput").value = "";

    document.getElementById("departmentFilter").value = "All";

    activeFilter = "All";

    document.querySelectorAll(".filter-btn").forEach(item => {
        item.classList.remove("active");
    });

    let allButton = Array.from(
        document.querySelectorAll(".filter-btn")
    ).find(item => item.textContent.trim() === "All");

    if (allButton) {
        allButton.classList.add("active");
    }

    displayStudents();

}

// Create Charts
function createCharts() {

    if (typeof Chart === "undefined") {
        console.error("Chart.js is not loaded.");
        return;
    }

    createDepartmentChart();

    createPerformanceChart();

}

// Department Chart
function createDepartmentChart() {

    // Always display all six departments
    let departments = [
        "CSE",
        "AIML",
        "IT",
        "ECE",
        "EEE",
        "MECH"
    ];

    let labels = departments;

    let values = departments.map(department => {

        let departmentStudents = performanceData.filter(student =>

            normalize(student.department) === normalize(department) &&
            student.averageMarks !== null

        );

        if (departmentStudents.length === 0) {
            return 0;
        }

        let total = departmentStudents.reduce(
            (sum, student) => sum + student.averageMarks,
            0
        );

        return Number(
            (total / departmentStudents.length).toFixed(1)
        );

    });

    let canvas = document.getElementById("departmentChart");

    if (!canvas) return;

    if (departmentChart) {
        departmentChart.destroy();
    }

    departmentChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [{

                label: "Average Marks (%)",

                data: values,

                backgroundColor: [
                    "#6366f1",
                    "#8b5cf6",
                    "#06b6d4",
                    "#ec4899",
                    "#f59e0b",
                    "#10b981"
                ],

                borderRadius: 8

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            scales: {

                y: {
                    beginAtZero: true,
                    max: 100
                }

            },

            plugins: {
                legend: {
                    display: false
                }
            }

        }

    });

}

// Performance Distribution Chart
function createPerformanceChart() {

    let categories = [
        "Excellent",
        "Good",
        "Average",
        "Needs Improvement"
    ];

    let values = categories.map(category =>

        performanceData.filter(student =>
            student.performance === category
        ).length

    );

    let canvas = document.getElementById("performanceChart");

    if (!canvas) return;

    if (performanceChart) {
        performanceChart.destroy();
    }

    performanceChart = new Chart(canvas, {

        type: "doughnut",

        data: {

            labels: categories,

            datasets: [{

                data: values,

                backgroundColor: [
                    "#10b981",
                    "#3b82f6",
                    "#f59e0b",
                    "#ef4444"
                ],

                borderWidth: 2

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    position: "bottom"
                }

            }

        }

    });

}
