// document.getElementById('loginForm').addEventListener('submit', async function (e) {
//     e.preventDefault();

//     const username = document.getElementById('username').value;
//     const password = document.getElementById('password').value;

//     const response = await fetch('http://localhost:5000/api/auth/login', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: username, password }) // Assuming login is with email
//     });

//     const result = await response.json();

//     if (response.ok) {
//         alert("Login successful!");
//         window.location.href = "dashboard.html"; // Redirect after login
//     } else {
//         alert(result.message || "Login failed");
//     }
// });

// document.getElementById('signInForm').addEventListener('submit', async function (e) {
//     e.preventDefault();

//     const firstName = document.getElementById('firstName').value;
//     const lastName = document.getElementById('lastName').value;
//     const email = document.getElementById('email').value;
//     const password = document.getElementById('signInPassword').value;
//     const confirmPassword = document.getElementById('confirmPassword').value;
//     const mobilenumber = document.getElementById('mobile').value;
//     const district = document.getElementById('district').value;

//     if (password !== confirmPassword) {
//         document.getElementById('passwordError').textContent = 'Passwords do not match!';
//         return;
//     }

//     const response = await fetch('http://localhost:5000/api/auth/register', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//             firstname: firstName,
//             lastname: lastName,
//             email,
//             password,
//             confirmpassword: confirmPassword,
//             mobilenumber,
//             district
//         })
//     });

//     const result = await response.json();

//     if (response.ok) {
//         alert("Registration successful! Please log in.");
//         document.getElementById('signInFormContainer').style.display = 'none';
//         document.getElementById('loginForm').style.display = 'block';
//     } else {
//         alert(result.message || "Registration failed");
//     }
// });


// Toggle between Login and Sign In forms
document.getElementById('signInLink').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signInFormContainer').style.display = 'block';
});

document.getElementById('loginLink').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('signInFormContainer').style.display = 'none';
    document.getElementById('loginForm').style.display = 'block';
});

// Sign In Form Submission
document.getElementById('signInForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const firstname = document.getElementById('firstname').value;
    const lastname = document.getElementById('lastname').value;
    const email = document.getElementById('email2').value;
    const password = document.getElementById('signInPassword').value;
    const confirmpassword = document.getElementById('confirmpassword').value;
    const mobilenumber = document.getElementById('mobilenumber').value;
    // const district = document.getElementById('district').value;
    const passwordError = document.getElementById('passwordError');

    console.log("Registering:", { firstname, lastname, email, password, confirmpassword, mobilenumber });

    // Validate password match
    if (password !== confirmpassword) {
        passwordError.textContent = 'Passwords do not match!';
        return;
    } else {
        passwordError.textContent = '';
    }

    try {
        const response = await fetch('http://localhost:5000/api/auth/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                firstname: firstname,
                lastname: lastname,
                email: email,
                password: password,
                mobilenumber: mobilenumber
                // district
            })
        });

        const result = await response.json();

        if (response.ok) {
            alert("Registration successful! Please log in.");
            document.getElementById('signInFormContainer').style.display = 'none';
            document.getElementById('loginForm').style.display = 'block';
        } else {
            alert(result.message || "Registration failed");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong. Please try again.");
    }
});

// Login Form Submission
document.getElementById('loginForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email, password }) // Assuming login with email
        });

        const result = await response.json();

        if (response.ok) {
            alert("Login successful!");
            window.location.href = "dashboard.html"; // Redirect after login
        } else {
            alert(result.message || "Login failed");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Something went wrong. Please try again.");
    }
});
