function addStudent() {
    let name = document.getElementById("name").value;
    let company = document.getElementById("company").value;

    if (name === "" || company === "") {
        alert("Please enter both fields");
        return;
    }

    let li = document.createElement("li");
    li.textContent = name + " - " + company;

    document.getElementById("studentList").appendChild(li);

    // clear inputs
    document.getElementById("name").value = "";
    document.getElementById("company").value = "";
}


// AJAX (Fetch data from JSON)
function loadStudents() {
    fetch("data.json")
        .then(response => response.json())
        .then(data => {
            let list = document.getElementById("studentList");

            data.forEach(student => {
                let li = document.createElement("li");
                li.textContent = student.name + " - " + student.company;
                list.appendChild(li);
            });
        })
        .catch(error => console.log("Error:", error));
}