
// Initial Student Records
let students = [
    { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
    { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];

let nextId = 3;

// Get Grade
function getGrade(mark) {
    if (mark >= 90) return "A+";
    if (mark >= 80) return "A";
    if (mark >= 70) return "B";
    if (mark >= 60) return "C";
    if (mark >= 50) return "D";
    return "F";
}

// Display Students
function displayStudents(list = students) {
    const tbody = document.getElementById("studentTable");
    tbody.replaceChildren();

    list.forEach(student => {
        const row = document.createElement("tr");

        // ID
        const idCell = document.createElement("td");
        idCell.textContent = student.id;
        row.appendChild(idCell);

        // Name
        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;
        row.appendChild(nameCell);

        // Subject
        const subjectCell = document.createElement("td");
        subjectCell.textContent = student.subject;
        row.appendChild(subjectCell);

        // Mark
        const markCell = document.createElement("td");
        markCell.textContent = student.mark;
        row.appendChild(markCell);

        // Grade
        const gradeCell = document.createElement("td");
        const grade = document.createElement("span");

        grade.className = "grade";
        grade.textContent = getGrade(Number(student.mark));

        gradeCell.appendChild(grade);
        row.appendChild(gradeCell);

        // Delete Button
        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";

        deleteButton.innerHTML = `
            <svg viewBox="0 0 24 24">
                <path d="M3 6h18M8 6V3h8v3m-10 0
                1 15h10l1-15M10 10v7m4-7v7"/>
            </svg>
            Delete
        `;

        deleteButton.addEventListener("click", function () {
            deleteStudent(student.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        tbody.appendChild(row);
    });
}

// Update Summary
function updateSummary() {
    const total = students.length;

    const average = total > 0
        ? students.reduce((sum, student) =>
            sum + Number(student.mark), 0) / total
        : 0;

    const highest = total > 0
        ? Math.max(...students.map(student =>
            Number(student.mark)))
        : 0;

    document.getElementById("totalStudents").textContent = total;

    document.getElementById("averageMark").textContent =
        average.toFixed(2);

    document.getElementById("highestMark").textContent = highest;
}

// Refresh Table and Summary
function refresh() {
    const searchValue = document
        .getElementById("searchInput")
        .value.trim()
        .toLowerCase();

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchValue) ||
        student.subject.toLowerCase().includes(searchValue)
    );

    displayStudents(filteredStudents);
    updateSummary();
}

// Add Student
document.getElementById("studentForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document
            .getElementById("studentName")
            .value.trim();

        const subject = document
            .getElementById("studentSubject")
            .value.trim();

        const mark = Number(
            document.getElementById("studentMark").value
        );

        if (
            !name ||
            !subject ||
            !Number.isFinite(mark) ||
            mark < 0 ||
            mark > 100
        ) {
            alert("Enter valid details. Mark must be between 0 and 100.");
            return;
        }

        const student = {
            id: nextId++,
            name: name,
            subject: subject,
            mark: mark
        };

        students.push(student);

        this.reset();

        refresh();
    });

// Delete Student
function deleteStudent(id) {
    students = students.filter(student =>
        student.id !== id
    );

    refresh();
}

// Search Students
document.getElementById("searchInput")
    .addEventListener("input", refresh);

// Export JSON
document.getElementById("exportBtn")
    .addEventListener("click", function () {

        const data = JSON.stringify(students, null, 2);

        const blob = new Blob([data], {
            type: "application/json"
        });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "student-records.json";

        link.click();

        URL.revokeObjectURL(url);
    });

// Import JSON Button
document.getElementById("importBtn")
    .addEventListener("click", function () {

        document.getElementById("importFile").click();
    });

// Import JSON File
document.getElementById("importFile")
    .addEventListener("change", function (event) {

        const file = event.target.files[0];

        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (e) {
            try {
                const importedData = JSON.parse(e.target.result);

                if (
                    !Array.isArray(importedData) ||
                    !importedData.every(student =>
                        student &&
                        typeof student.name === "string" &&
                        typeof student.subject === "string" &&
                        Number.isFinite(Number(student.mark)) &&
                        Number(student.mark) >= 0 &&
                        Number(student.mark) <= 100
                    )
                ) {
                    throw new Error("Invalid data");
                }

                students = importedData.map((student, index) => ({
                    id: index + 1,
                    name: student.name.trim(),
                    subject: student.subject.trim(),
                    mark: Number(student.mark)
                }));

                nextId = students.length + 1;

                refresh();

                alert("Records imported successfully!");

            } catch (error) {
                alert("Invalid JSON file. Please select a valid file.");
            }

            event.target.value = "";
        };

        reader.readAsText(file);
    });

// Initial Display
displayStudents();
updateSummary();
