const submitbtn = document.getElementsByTagName("button")[0];
console.log(submitbtn);

function submitfunc() {
    const formfield = document.querySelectorAll(".formfield")

    for (let i = 0; i < formfield.length; i++) {
        const element = formfield[i];

        // to get the content of each formfield div
        const labeldiv = element.querySelector("label")
        const inputdiv = element.querySelector("input")
        const errordiv = element.querySelector("p")

        // check the input type=text
        if (inputdiv.value == "") {
            if (labeldiv.id == "cpassword") {
                errordiv.textContent = "Please confirm your password"                
            } else {
                errordiv.textContent = labeldiv.textContent + " is required"
            }
            inputdiv.style.borderColor = "red"
        }else{
            errordiv.textContent = ""
            inputdiv.style.borderColor = "black"
        }
        
        // check the input type=checkbox
        if (inputdiv.type == "checkbox") {
            if (!inputdiv.checked) {
                errordiv.textContent = "You must agree to the terms"                
            } else {
                errordiv.textContent = ""
            }
        }
        
    }
}

submitbtn.addEventListener("click", submitfunc)