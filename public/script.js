const API = "http://localhost:5000/students";

async function fetchStudents() {
    const res = await fetch(API);
    const data = await res.json();

    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    data.forEach(student => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.course}</td>
                <td>
                    <button onclick="deleteStudent('${student._id}')">Delete</button>
                </td>
            </tr>
        `;
    });
}

async function addStudent() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const course = document.getElementById("course").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, course })
    });

    fetchStudents();
}

async function deleteStudent(id) {
    await fetch(`${API}/${id}`, {
        method: "DELETE"
    });
    fetchStudents();
}

fetchStudents();
