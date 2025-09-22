let firstname = document.querySelector("#fname")
let lastname = document.querySelector("#lname")
let email = document.querySelector("#email")
let password = document.querySelector("#pwd")
let registerBtn = document.querySelector("#sign-up")

registerBtn.addEventListener("click" , function(e){
    e.preventDefault()
    if (firstname.value === "" || lastname.value === "" || email.value === "" || password.value === ""){
        alert("please fill data")
    }else {
        localStorage.setItem("firstname" , firstname.value);
        localStorage.setItem("lastname" , lastname.value);
        localStorage.setItem("email" , email.value);
        localStorage.setItem("password" , password.value);
        alert("Account created successfully!")
        setTimeout( ()=> {
            window.location="login.html"
        }, 1500)
    }
})
