
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentCount = document.getElementById("studentCount");

let students = JSON.parse(
    localStorage.getItem("students")
) || [];

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach(function(student) {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const usnCell = document.createElement("td");
        const emailCell = document.createElement("td");

        nameCell.textContent = student.name;
        usnCell.textContent = student.usn;
        emailCell.textContent = student.email;

        row.appendChild(nameCell);
        row.appendChild(usnCell);
        row.appendChild(emailCell);

        studentList.appendChild(row);
    });

    studentCount.textContent = 120 + students.length;
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const usn = document.getElementById("studentUSN").value.trim();
    const email = document.getElementById("studentEmail").value.trim();

    const existingStudent = students.find(function(student) {
        return student.usn.toLowerCase() === usn.toLowerCase();
    });

    if (existingStudent) {
        alert("This USN is already registered.");
        return;
    }

    const student = {
        name: name,
        usn: usn,
        email: email
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    studentForm.reset();

    alert("Student registered successfully!");
});

displayStudents();