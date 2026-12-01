// Password Show/Hide karne ka function
function seticon() {
    var passInput = document.getElementById("password");
    var openEye = document.getElementById("openeye");
    var closeEye = document.getElementById("closeeye");

    if (passInput.type === "password") {
        passInput.type = "text";
        openEye.style.display = "block";
        closeEye.style.display = "none";
    } else {
        passInput.type = "password";
        openEye.style.display = "none";
        closeEye.style.display = "block";
    }
}

// Form Submit aur Toastify ka function
function submit() {
    var email = document.getElementById("email").value;
    var password = document.getElementById("password").value;
    var contact = document.getElementById("contact").value;

    // Agar koi field khali ho to Error Toast aayega
    if (email === "" || password === "" || contact === "") {
        Toastify({
            text: "Please fill all the fields!",
            duration: 3000,
            gravity: "top", 
            position: "right", 
            style: {
                background: "#d9534f", // Red color for error
                borderRadius: "8px"
            }
        }).showToast();
    } 
    // Agar sab fill hai to Success Toast aayega (Dark Green theme mein)
    else {
        Toastify({
            text: "Login Successful!",
            duration: 3000,
            gravity: "top", 
            position: "right", 
            style: {
                background: "#1a3c28", // Dark Green theme color
                color: "#f4f4f0",
                borderRadius: "8px"
            }
        }).showToast();

        // Form clear karne ke liye
        document.getElementById("email").value = "";
        document.getElementById("password").value = "";
        document.getElementById("contact").value = "";
    }
}