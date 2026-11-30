
let students = [
    {
        id: "STU001",
        name: "Rahul Sharma",
        course: "BCA",
        semester: "5th",
        status: "Active"
    },
    {
        id: "STU002",
        name: "Priya Das",
        course: "BCA",
        semester: "4th",
        status: "Active"
    },
    {
        id: "STU003",
        name: "Aman Roy",
        course: "BBA",
        semester: "3rd",
        status: "Inactive"
    },
    {
        id: "STU004",
        name: "Neha Singh",
        course: "BCA",
        semester: "6th",
        status: "Graduated"
    },
    {
        id: "STU005",
        name: "Rohan Das",
        course: "BBA",
        semester: "2nd",
        status: "Active"
    }
];
const search = document.getElementById("search");
const filter = document.getElementById("filter");
const sort = document.getElementById("sort");
const table = document.getElementById("studentTable");
function updateDashboard() {

    let data = [...students];
    data = data.filter(student =>
        student.name.toLowerCase()
        .includes(search.value.toLowerCase())
    );
    if (filter.value !== "All") {

        data = data.filter(student =>
            student.status === filter.value
        );
    }
    if (sort.value === "name") {

        data.sort((a, b) =>
            a.name.localeCompare(b.name)
        );

    } else if (sort.value === "reverse") {

        data.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }
    table.innerHTML = "";

    if (data.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="5">No students found.</td>
            </tr>
        `;
    }

    data.forEach(student => {

        table.innerHTML += `
            <tr>
                <td>${student.id}</td>
                <td>${student.name}</td>
                <td>${student.course}</td>
                <td>${student.semester}</td>
                <td>
                    <span class="status ${student.status}">
                        ${student.status}
                    </span>
                </td>
            </tr>
        `;
    });
    document.getElementById("total").textContent =
        students.length;

    document.getElementById("active").textContent =
        students.filter(s => s.status === "Active").length;

    document.getElementById("inactive").textContent =
        students.filter(s => s.status === "Inactive").length;

    document.getElementById("graduated").textContent =
        students.filter(s => s.status === "Graduated").length;

    document.getElementById("result").textContent =
        `Showing ${data.length} of ${students.length} students`;
}
search.addEventListener("input", updateDashboard);
filter.addEventListener("change", updateDashboard);
sort.addEventListener("change", updateDashboard);
document.getElementById("addBtn")
.addEventListener("click", function() {

    const name = prompt("Enter student name:");
    if (!name || !name.trim()) return;

    const course = prompt("Enter course (BCA/BBA):");
    if (!course || !course.trim()) return;

    const semester = prompt("Enter semester (e.g. 5th):");
    if (!semester || !semester.trim()) return;

    const newStudent = {
        id: "STU" + String(students.length + 1).padStart(3, "0"),
        name: name.trim(),
        course: course.trim().toUpperCase(),
        semester: semester.trim(),
        status: "Active"
    };

    students.push(newStudent);

    updateDashboard();
});


updateDashboard();
