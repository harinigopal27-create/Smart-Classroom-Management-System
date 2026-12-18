// =====================================
// REPORT MANAGEMENT SYSTEM
// =====================================

const API = "http://localhost:8080/api";

let students = [];
let teachers = [];
let attendance = [];
let assignments = [];
let exams = [];
let results = [];
let classrooms = [];
let notifications = [];
let leaves = [];
let courses = [];

let chart = null;
let selectedDepartment = "";

// =====================================
// PAGE LOAD
// =====================================

window.onload = function(){

    document.getElementById("reportView").style.display="none";

    loadReports();

};

// =====================================
// LOAD REPORT DATA
// =====================================

async function loadReports(){

    try{

        students =
        await fetch(API+"/students").then(r=>r.json());

        teachers =
        await fetch(API+"/teachers").then(r=>r.json());

        attendance =
        await fetch(API+"/attendance").then(r=>r.json());

        assignments =
        await fetch(API+"/assignments").then(r=>r.json());

        exams =
        await fetch(API+"/exams").then(r=>r.json());

        results =
        await fetch(API+"/results").then(r=>r.json());

        classrooms =
        await fetch(API+"/classrooms").then(r=>r.json());

        notifications =
        await fetch(API+"/notifications").then(r=>r.json());

        leaves =
        await fetch(API+"/leaves").then(r=>r.json());

        courses =
        await fetch(API+"/courses").then(r=>r.json());

        loadCards();

        loadSummary();

    }

    catch(error){

        console.log(error);

        alert("Unable to load Reports.");

    }

}
// =====================================
// LOAD DASHBOARD CARDS
// =====================================

function loadCards(){

    document.getElementById("studentCount").innerHTML =
    students.length;

    document.getElementById("teacherCount").innerHTML =
    teachers.length;

    document.getElementById("attendanceCount").innerHTML =
    attendance.length;

    document.getElementById("assignmentCount").innerHTML =
    assignments.length;

    document.getElementById("examCount").innerHTML =
    exams.length;

    document.getElementById("resultCount").innerHTML =
    results.length;

    document.getElementById("leaveCount").innerHTML =
    leaves.length;

    document.getElementById("classroomCount").innerHTML =
    classrooms.length;

    document.getElementById("notificationCount").innerHTML =
    notifications.length;

    document.getElementById("courseCount").innerHTML =
    courses.length;

}
// =====================================
// LOAD SUMMARY TABLE
// =====================================

function loadSummary(){

    const table =
    document.getElementById("summaryTable");

    table.innerHTML = "";

    addSummaryRow("👨‍🎓 Students",students.length);

    addSummaryRow("👨‍🏫 Teachers",teachers.length);

    addSummaryRow("📅 Attendance",attendance.length);

    addSummaryRow("📚 Assignments",assignments.length);

    addSummaryRow("📝 Exams",exams.length);

    addSummaryRow("📈 Results",results.length);

    addSummaryRow("📝 Leaves",leaves.length);

    addSummaryRow("🏫 Classrooms",classrooms.length);

    addSummaryRow("🔔 Notifications",notifications.length);

    addSummaryRow("📚 Courses",courses.length);

}

// =====================================
// ADD SUMMARY ROW
// =====================================

function addSummaryRow(module,total){

    const table =
    document.getElementById("summaryTable");

    table.innerHTML += `

    <tr>

        <td>${module}</td>

        <td>${total}</td>

        <td style="color:green;font-weight:bold;">

            ✅ Active

        </td>

    </tr>

    `;

}

// =====================================
// SEARCH DEPARTMENT
// =====================================

function searchDepartment(){

    selectedDepartment = document
        .getElementById("department")
        .value
        .trim()
        .toLowerCase();

    if(selectedDepartment==""){

        loadSummary();

        return;

    }

    const table =
    document.getElementById("summaryTable");

    table.innerHTML="";

    addSummaryRow(
        "👨‍🎓 Students",
        students.filter(s=>
            (s.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "👨‍🏫 Teachers",
        teachers.filter(t=>
            (t.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "📅 Attendance",
        attendance.filter(a=>
            (a.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "📚 Assignments",
        assignments.filter(a=>
            (a.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "📝 Exams",
        exams.filter(e=>
            (e.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "📈 Results",
        results.filter(r=>
            (r.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "📝 Leaves",
        leaves.filter(l=>
            (l.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "🏫 Classrooms",
        classrooms.filter(c=>
            (c.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "🔔 Notifications",
        notifications.filter(n=>
            (n.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

    addSummaryRow(
        "📚 Courses",
        courses.filter(c=>
            (c.department||"")
            .toLowerCase()
            .includes(selectedDepartment)
        ).length
    );

}
// =====================================
// GO TO DASHBOARD
// =====================================

function goDashboard(){

    window.location.href="dashboard.html";

}

// =====================================
// GENERATE REPORT
// =====================================

function generateReports(){

    alert("✅ Report Generated Successfully!");

}

// =====================================
// PRINT REPORT
// =====================================

function printReports(){

    window.print();

}

// =====================================
// VIEW REPORT
// =====================================

function viewReport(module){

    document.getElementById("reportGrid").style.display="none";

    document.querySelector(".summary-section").style.display="none";
    document.querySelector(".search-box").style.display = "none";

    document.getElementById("reportView").style.display="block";

    switch(module){

        case "Students":

            showStudentReport();

            break;

        case "Teachers":

            showTeacherReport();

            break;

        case "Attendance":

            showAttendanceReport();

            break;

        case "Assignments":

            showAssignmentReport();

            break;

        case "Exams":

            showExamReport();

            break;

        case "Results":

            showResultReport();

            break;

        case "Leaves":

            showLeaveReport();

            break;

        case "Classroom":

            showClassroomReport();

            break;

        case "Notification":

            showNotificationReport();

            break;

        case "Courses":

            showCourseReport();

            break;

        default:

            alert("Report Not Available");

    }

}

// =====================================
// SHOW ALL REPORTS
// =====================================

function showAllReports(){

    document.getElementById("reportGrid").style.display="grid";

    document.querySelector(".summary-section").style.display="block";
    document.querySelector(".search-box").style.display = "flex";

    document.getElementById("reportView").style.display="none";

    selectedDepartment="";

    document.getElementById("department").value="";

    loadSummary();

}
// =====================================
// CREATE CHART
// =====================================

function createChart(title,labels,data,type){

    const ctx=document.getElementById("reportChart");

    if(chart){

        chart.destroy();

    }

    chart=new Chart(ctx,{

        type:type,

        data:{

            labels:labels,

            datasets:[{

                label:title,

                data:data,

                backgroundColor:[

                    "#2563eb",
                    "#16a34a",
                    "#f97316",
                    "#9333ea",
                    "#e11d48",
                    "#0891b2",
                    "#ca8a04",
                    "#14b8a6",
                    "#f43f5e",
                    "#84cc16"

                ],

                borderRadius:8

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            plugins:{

                legend:{

                    position:"bottom"

                }

            }

        }

    });

}

// =====================================
// STUDENT REPORT
// =====================================

function showStudentReport(){

    document.getElementById("graphTitle").innerHTML =
    "👨‍🎓 Student Department Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "👨‍🎓 Student Details";

    // Department Filter
    let data = students;

    if(selectedDepartment!=""){

        data = students.filter(s=>

            (s.department || "")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let dept = {};

    data.forEach(s=>{

        dept[s.department] = (dept[s.department] || 0) + 1;

    });

    createChart(

        "Students",

        Object.keys(dept),

        Object.values(dept),

        "bar"

    );

    let table = document.getElementById("moduleTable");

    table.innerHTML = `

    <tr>

        <th>ID</th>

        <th>Name</th>

        <th>Roll No</th>

        <th>Department</th>

        <th>Email</th>

    </tr>

    `;

    data.forEach(s=>{

        table.innerHTML += `

        <tr>

            <td>${s.id}</td>

            <td>${s.name}</td>

            <td>${s.rollNo}</td>

            <td>${s.department}</td>

            <td>${s.email}</td>

        </tr>

        `;

    });

}
// =====================================
// TEACHER REPORT
// =====================================

function showTeacherReport(){

    document.getElementById("graphTitle").innerHTML =
    "👨‍🏫 Teacher Department Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "👨‍🏫 Teacher Details";

    // Department Filter
    let data = teachers;

    if(selectedDepartment!=""){

        data = teachers.filter(t=>

            (t.department || "")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let dept = {};

    data.forEach(t=>{

        dept[t.department] = (dept[t.department] || 0) + 1;

    });

    createChart(

        "Teachers",

        Object.keys(dept),

        Object.values(dept),

        "pie"

    );

    let table = document.getElementById("moduleTable");

    table.innerHTML = `

    <tr>

        <th>ID</th>

        <th>Name</th>

        <th>Department</th>

        <th>Email</th>

        <th>Phone</th>

    </tr>

    `;

    data.forEach(t=>{

        table.innerHTML += `

        <tr>

            <td>${t.id}</td>

            <td>${t.name}</td>

            <td>${t.department}</td>

            <td>${t.email}</td>

            <td>${t.phone}</td>

        </tr>

        `;

    });

}
// =====================================
// ATTENDANCE REPORT
// =====================================

function showAttendanceReport(){

    document.getElementById("graphTitle").innerHTML =
    "📅 Attendance Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "📅 Attendance Details";

    let data = attendance;

    if(selectedDepartment!=""){

        data = attendance.filter(a=>

            (a.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let present = 0;
    let absent = 0;

    data.forEach(a=>{

        if((a.status||"").toLowerCase()=="present"){

            present++;

        }else{

            absent++;

        }

    });

    createChart(

        "Attendance",

        ["Present","Absent"],

        [present,absent],

        "doughnut"

    );

    let table=document.getElementById("moduleTable");

    table.innerHTML=`

    <tr>

        <th>ID</th>

        <th>Student</th>

        <th>Department</th>

        <th>Date</th>

        <th>Status</th>

    </tr>

    `;

    data.forEach(a=>{

        table.innerHTML+=`

        <tr>

            <td>${a.id}</td>

            <td>${a.studentName}</td>

            <td>${a.department}</td>

            <td>${a.date}</td>

            <td>${a.status}</td>

        </tr>

        `;

    });

}

// =====================================
// ASSIGNMENT REPORT
// =====================================

function showAssignmentReport(){

    document.getElementById("graphTitle").innerHTML =
    "📚 Assignment Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "📚 Assignment Details";

    let data = assignments;

    if(selectedDepartment!=""){

        data = assignments.filter(a=>

            (a.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let dept = {};

    data.forEach(a=>{

        dept[a.department]=(dept[a.department]||0)+1;

    });

    createChart(

        "Assignments",

        Object.keys(dept),

        Object.values(dept),

        "bar"

    );

    let table=document.getElementById("moduleTable");

    table.innerHTML=`

    <tr>

        <th>ID</th>

        <th>Title</th>

        <th>Department</th>

        <th>Due Date</th>

    </tr>

    `;

    data.forEach(a=>{

        table.innerHTML+=`

        <tr>

            <td>${a.id}</td>

            <td>${a.title}</td>

            <td>${a.department}</td>

            <td>${a.dueDate}</td>

        </tr>

        `;

    });

}
// =====================================
// EXAM REPORT
// =====================================

function showExamReport(){

    document.getElementById("graphTitle").innerHTML =
    "📝 Exam Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "📝 Exam Details";

    let data = exams;

    if(selectedDepartment!=""){

        data = exams.filter(e=>

            (e.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let dept = {};

    data.forEach(e=>{

        dept[e.department] = (dept[e.department] || 0) + 1;

    });

    createChart(

        "Exams",

        Object.keys(dept),

        Object.values(dept),

        "pie"

    );

    let table = document.getElementById("moduleTable");

    table.innerHTML = `

    <tr>

        <th>ID</th>

        <th>Exam Name</th>

        <th>Department</th>

        <th>Date</th>

    </tr>

    `;

    data.forEach(e=>{

        table.innerHTML += `

        <tr>

            <td>${e.id}</td>

            <td>${e.examName}</td>

            <td>${e.department}</td>

            <td>${e.examDate}</td>

        </tr>

        `;

    });

}
// =====================================
// RESULT REPORT
// =====================================

function showResultReport(){

    document.getElementById("graphTitle").innerHTML =
    "📈 Result Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "📈 Result Details";

    let data = results;

    if(selectedDepartment!=""){

        data = results.filter(r=>

            (r.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let pass = 0;
    let fail = 0;

    data.forEach(r=>{

        if((r.status||"").toLowerCase()=="pass"){

            pass++;

        }else{

            fail++;

        }

    });

    createChart(

        "Results",

        ["Pass","Fail"],

        [pass,fail],

        "doughnut"

    );

    let table = document.getElementById("moduleTable");

    table.innerHTML = `

    <tr>

        <th>ID</th>

        <th>Student</th>

        <th>Department</th>

        <th>Subject</th>

        <th>Marks</th>

        <th>Status</th>

    </tr>

    `;

    data.forEach(r=>{

        table.innerHTML += `

        <tr>

            <td>${r.id}</td>

            <td>${r.studentName}</td>

            <td>${r.department}</td>

            <td>${r.subject}</td>

            <td>${r.marks}</td>

            <td>${r.status}</td>

        </tr>

        `;

    });

}

// =====================================
// LEAVE REPORT
// =====================================

function showLeaveReport(){

    document.getElementById("graphTitle").innerHTML =
    "📝 Leave Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "📝 Leave Details";

    let data = leaves;

    if(selectedDepartment!=""){

        data = leaves.filter(l=>

            (l.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let approved=0;
    let pending=0;
    let rejected=0;

    data.forEach(l=>{

        let status=(l.status||"").toLowerCase();

        if(status=="approved") approved++;
        else if(status=="pending") pending++;
        else rejected++;

    });

    createChart(

        "Leaves",

        ["Approved","Pending","Rejected"],

        [approved,pending,rejected],

        "pie"

    );

    let table=document.getElementById("moduleTable");

    table.innerHTML=`

    <tr>

        <th>ID</th>

        <th>Name</th>

        <th>Department</th>

        <th>Status</th>

    </tr>

    `;

    data.forEach(l=>{

        table.innerHTML+=`

        <tr>

            <td>${l.id}</td>

            <td>${l.name}</td>

            <td>${l.department}</td>

            <td>${l.status}</td>

        </tr>

        `;

    });

}
// =====================================
// CLASSROOM REPORT
// =====================================

function showClassroomReport(){

    document.getElementById("graphTitle").innerHTML =
    "🏫 Classroom Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "🏫 Classroom Details";

    let data = classrooms;

    if(selectedDepartment!=""){

        data = classrooms.filter(c=>

            (c.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    createChart(

        "Classrooms",

        data.map(c=>c.roomNo),

        data.map(c=>c.capacity),

        "bar"

    );

    let table=document.getElementById("moduleTable");

    table.innerHTML=`

    <tr>

        <th>ID</th>

        <th>Room No</th>

        <th>Department</th>

        <th>Capacity</th>

    </tr>

    `;

    data.forEach(c=>{

        table.innerHTML+=`

        <tr>

            <td>${c.id}</td>

            <td>${c.roomNo}</td>

            <td>${c.department}</td>

            <td>${c.capacity}</td>

        </tr>

        `;

    });

}
// =====================================
// NOTIFICATION REPORT
// =====================================

function showNotificationReport(){

    document.getElementById("graphTitle").innerHTML =
    "🔔 Notification Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "🔔 Notification Details";

    let data = notifications;

    if(selectedDepartment!=""){

        data = notifications.filter(n=>

            (n.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let dept={};

    data.forEach(n=>{

        let d=n.department||"General";

        dept[d]=(dept[d]||0)+1;

    });

    createChart(

        "Notifications",

        Object.keys(dept),

        Object.values(dept),

        "bar"

    );

    let table=document.getElementById("moduleTable");

    table.innerHTML=`

    <tr>

        <th>ID</th>

        <th>Title</th>

        <th>Department</th>

        <th>Date</th>

    </tr>

    `;

    data.forEach(n=>{

        table.innerHTML+=`

        <tr>

            <td>${n.id}</td>

            <td>${n.title}</td>

            <td>${n.department}</td>

            <td>${n.date}</td>

        </tr>

        `;

    });

}

// =====================================
// COURSE REPORT
// =====================================

function showCourseReport(){

    document.getElementById("graphTitle").innerHTML =
    "📚 Course Analysis";

    document.getElementById("moduleTitle").innerHTML =
    "📚 Course Details";

    let data = courses;

    if(selectedDepartment!=""){

        data = courses.filter(c=>

            (c.department||"")

            .toLowerCase()

            .includes(selectedDepartment)

        );

    }

    let dept={};

    data.forEach(c=>{

        let d=c.department||"General";

        dept[d]=(dept[d]||0)+1;

    });

    createChart(

        "Courses",

        Object.keys(dept),

        Object.values(dept),

        "pie"

    );

    let table=document.getElementById("moduleTable");

    table.innerHTML=`

    <tr>

        <th>ID</th>

        <th>Course Name</th>

        <th>Department</th>

        <th>Credits</th>

    </tr>

    `;

    data.forEach(c=>{

        table.innerHTML+=`

        <tr>

            <td>${c.id}</td>

            <td>${c.courseName}</td>

            <td>${c.department}</td>

            <td>${c.credits}</td>

        </tr>

        `;

    });

}