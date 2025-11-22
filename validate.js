function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;
    let position = document.getElementById("position").value;
    let intro = document.getElementById("intro").value;

    if (name === "" || email === "" || contact === "" || position === "" || intro === "") {
        alert("Please fill in all required fields!");
        return false;
    }

    return true;
}
