// ================= DOCTOR =================

function doctorSignup() {
    var user = document.getElementById("duser").value.trim();
    var pass = document.getElementById("dpass").value.trim();

    if (user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("doctorUser", user);
    localStorage.setItem("doctorPass", pass);

    alert("Doctor Sign Up Successful");
    window.location.href = "doctor-login.html";
}

function doctorLogin() {
    var user = document.getElementById("duser").value.trim();
    var pass = document.getElementById("dpass").value.trim();

    if (
        user === localStorage.getItem("doctorUser") &&
        pass === localStorage.getItem("doctorPass")
    ) {
        alert("Doctor Login Successful");
        window.location.href = "doctor-dashboard.html"; // ✅ REDIRECT
    } else {
        alert("Invalid Doctor Credentials");
    }
}

// ================= PATIENT =================

function patientSignup() {
    var user = document.getElementById("puser").value.trim();
    var pass = document.getElementById("ppass").value.trim();

    if (user === "" || pass === "") {
        alert("Please fill all fields");
        return;
    }

    localStorage.setItem("patientUser", user);
    localStorage.setItem("patientPass", pass);

    alert("Patient Sign Up Successful");
    window.location.href = "patient-login.html";
}

function patientLogin() {
    var user = document.getElementById("puser").value.trim();
    var pass = document.getElementById("ppass").value.trim();

    if (
        user === localStorage.getItem("patientUser") &&
        pass === localStorage.getItem("patientPass")
    ) {
        alert("Patient Login Successful");
        window.location.href = "patient-dashboard.html"; // ✅ REDIRECT
    } else {
        alert("Invalid Patient Credentials");
    }
}
