let studentGrades = {};

function addStudent() {
    let name = document.getElementById("studentName").value.trim().toLowerCase();
    let marks = document.getElementById("studentGrade").value;

    if (name === "" || marks === "") {
        alert("Please fill all fields");
        return;
    }

    studentGrades[name] = marks;

    document.getElementById("studentName").value = "";
    document.getElementById("studentGrade").value = "";

    displayStudents();
}

function updateStudent(name) {
    let newMarks = prompt("Enter new marks:", studentGrades[name]);

    if (newMarks !== null && newMarks !== "") {
        studentGrades[name] = newMarks;
        displayStudents();
    }
}

function deleteStudent(name) {
    if (confirm(`Delete ${name}'s record?`)) {
        delete studentGrades[name];
        displayStudents();
    }
}

function displayStudents() {
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    let count = 1;

    for (let name in studentGrades) {
        table.innerHTML += `
        <tr>
            <td>${count++}</td>
            <td>${name}</td>
            <td>${studentGrades[name]}</td>
            <td>
                <button class="update-btn" onclick="updateStudent('${name}')">
                    Update
                </button>
                <button class="delete-btn" onclick="deleteStudent('${name}')">
                    Delete
                </button>
            </td>
        </tr>
        `;
    }
}