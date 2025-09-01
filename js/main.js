let myForm = document.querySelector("form")
let btn = document.querySelector("form .btn")
let allInput = document.querySelectorAll("form input")
let inputname = document.querySelector(".innar  .userName")
let inputAge = document.querySelector(".innar .age")
let inputAdress = document.querySelector(".innar .adress")
let innar = document.querySelector(".innar")
let table = document.querySelector("table tbody")
let err = document.querySelector(".err .btn")



let MessageNameError = document.querySelector(".MessageNameError")
let MessageAgeError = document.querySelector(".MessageAgeError")
let MessageEmailError = document.querySelector(".MessageEmailError")

innar.style.display = "none"

setTimeout(() => {
    innar.style.display = "block"
}, 2500);


err.onclick = ()=>{
    document.querySelector(".err").style.display = "none"
}

let errorName = "..الاسم غير صالح. يجب أن يحتوي على 2-18 حرفًا"
let errorAge = "..لعمر يجب أن يكون بين 18 و 99 سنة"
let errorEmail = "(Gmail أو Yahoo) البريد الإلكتروني يجب أن يكون من نوع"

let data = JSON.parse(localStorage.getItem("contentData")) || []

function displayData() {

    let content = ""


    for (let i = 0; i < data.length ; i++) {

        let { name , age , email } = data[i]

        content += `
        
                <tr class=" text-white">

                    <td class=" p-2">
                        ${name}
                    </td>

                    <td class=" p-2">
                        ${age} years Old
                    </td>

                    <td class=" p-2">
                        ${email}
                    </td>

                    <td class=" p-2">
                        <button onclick="deleteData(${[i]})" class=" btn btn-danger btn-sm">Delete</button>
                    </td>

                </tr>
        
        `
    }

    localStorage.setItem("contentData" , JSON.stringify(data))
    table.innerHTML = content

}


function validateInputs( nameValue , ageValue , emailValue  ) {
    let nemeRegx = /^[\p{L}\s]{2,18}$/u
    let emailRegx = /^\w+@(gmail|yahoo)\.com$/
    let isValid = true
    if (!nemeRegx.test(nameValue)) {
        isValid = false
        MessageNameError.style.display = "block"
        MessageNameError.textContent = errorName
    }else{
        MessageNameError.style.display = "none"
    }


    if (ageValue <= 99 && ageValue >= 18) {
        MessageAgeError.style.display = "none"
    }else{
        isValid = false
        MessageAgeError.style.display = "block"
        MessageAgeError.textContent = errorAge
    }


    if (!emailRegx.test(emailValue)) {
        isValid = false
        MessageEmailError.style.display = "block"
        MessageEmailError.textContent = errorEmail
    }else{
            MessageEmailError.style.display = "none"
    }








    return isValid
}


myForm.addEventListener("submit" , (e)=>{
    e.preventDefault()

    
    let nameValue = inputname.value.trim()
    let ageValue = Number(inputAge.value.trim())
    let emailValue = inputAdress.value.trim()
    
    
    let isEmailExist = data.some( entry => entry.email == inputAdress.value)

    if (!isEmailExist) {
        document.querySelector(".err").style.display = "none"
    }else{
        document.querySelector(".err").style.display = "block"
    }
    
    
    if ( validateInputs( nameValue , ageValue , emailValue) && isEmailExist == false ) {
        
        data.push({name : nameValue , age : ageValue , email : emailValue})
        
        displayData()

        inputname.value = ""
        inputAge.value = "" 
        inputAdress.value = ""

    }else{
        console.log("data not valid" , data);
    }




})







function deleteData(i) {
    
    data.splice(i , 1 )
    displayData()

}


console.log(localStorage.getItem("contentData"));

displayData()



