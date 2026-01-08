function generateResume() {
    document.getElementById("r-name").innerText =
        document.getElementById("name").value;

    document.getElementById("r-email").innerText =
        "Email: " + document.getElementById("email").value;

    document.getElementById("r-phone").innerText =
        "Phone: " + document.getElementById("phone").value;

    document.getElementById("r-summary").innerText =
        document.getElementById("summary").value;

    document.getElementById("r-education").innerText =
        document.getElementById("education").value;

    let skills = document.getElementById("skills").value.split(",");
    let skillsList = document.getElementById("r-skills");
    skillsList.innerHTML = "";

    skills.forEach(skill => {
        let li = document.createElement("li");
        li.innerText = skill.trim();
        skillsList.appendChild(li);
    });
}