document.getElementById('registrationForm').addEventListener('submit', function(e){
    e.preventDefault();

    document.getElementById('usernameError').innerText = '';
    document.getElementById('emailError').innerText = '';
    document.getElementById('passwordError').innerText = '';

    let user = username.value;
    let mail = email.value;
    let pass = password.value;

    if(user.length < 3) {
        usernameError.innerText = "Min 3 characters required";
        return;
    }

    if(!mail.includes('@')) {
        emailError.innerText = "Invalid Email";
        return;
    }

    if(pass.length < 6) {
        passwordError.innerText = "Min 6 characters required";
        return;
    }

    successMessage.innerText = "Registration Successful!";
});
