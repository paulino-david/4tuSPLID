const bill = document.getElementById("bill")
const persentage = document.querySelectorAll(".persentage")
const custom = document.getElementById("custom")
const msg = document.getElementById("msg")

const in_personas = document.getElementById("input_personas")
const personas = document.getElementById("personas")


const x_persona = document.getElementById("x_persona")
const total = document.getElementById("total")

const reset = document.getElementById('reset')


let total_amount = 0
let porsentage = 0

bill.addEventListener('input', e => {
    if (parseFloat(bill.value) == 0 || !bill.value)  {
        x_persona.innerHTML = "$0.00"
        total.innerHTML = "$0.00"
    }
    else{
        total.innerHTML = `$${Math.ceil((parseFloat(bill.value) * (porsentage / 100)) * 100) / 100}`
        x_persona.innerHTML = `$${Math.round((total.textContent.slice(1, total.textContent.length) / parseInt(personas.value)) * 100) / 100}`
    }
})

persentage.forEach(boton => {
    boton.addEventListener("click", e => {

        boton.style.backgroundColor = "#9fe8df"
        boton.style.color = "#00474b"
        porsentage = parseInt(e.srcElement.textContent.slice(0, -1))
        total.innerHTML = `$${Math.ceil((parseFloat(bill.value) * (porsentage / 100)) * 100) / 100}`

        if (personas.value > 0) {
            x_persona.innerHTML = `$${Math.ceil((total.textContent.slice(1, total.textContent.length) / parseInt(personas.value)))}`
        }
        else {
            x_persona.innerHTML = "$0.00"
        }

        persentage.forEach(b => {
            if (b.textContent != boton.textContent) {
                b.style.backgroundColor = "#00474b"
                b.style.color = "white"
            }
        })

    })

});

custom.addEventListener("input", e => {
    persentage.forEach(b => {
        b.style.backgroundColor = "#00474b"
        b.style.color = "white"

    })
    if (!Number(custom.value) || !custom.value) {
        custom.value = 0
        x_persona.innerHTML = "$0.00"
        total.innerHTML = "$0.00"
    }
    else {
        custom.value = parseInt(custom.value)
        porsentage = custom.value
        total.innerHTML = `$${Math.ceil((parseFloat(bill.value) * (porsentage / 100)) * 100) / 100}`
        x_persona.innerHTML = `$${Math.round((total.textContent.slice(1, total.textContent.length) / parseInt(personas.value)) * 100) / 100}`
    }
})

personas.addEventListener("input", e => {
    if (e.data == 0) {
        personas.value = 0
        in_personas.style.border = "solid 2px red"
        msg.textContent = "Can't be zero"

    }
    else if (!Number(personas.value)) {
        personas.value = ''
        in_personas.style.border = "solid 2px #2ec6b3"
        msg.textContent = ''
        x_persona.innerHTML = "$0.00"
        total.innerHTML = "$0.00"
    }
    else {
        personas.value = Number(personas.value)
        in_personas.style.border = "solid 2px #2ec6b3"
        msg.textContent = ''

        if (bill.value && porsentage) {
            total.innerHTML = `$${Math.ceil((parseFloat(bill.value) * (porsentage / 100)) * 100) / 100}`

            x_persona.innerHTML = `$${Math.round((total.textContent.slice(1, total.textContent.length) / parseInt(personas.value)) * 100) / 100}`
        }
        else {
            total.innerHTML = "$0.00"
        }
    }
})

reset.addEventListener('click', e => {
    persentage.forEach(b => {
        b.style.backgroundColor = "#00474b"
        b.style.color = "white"
        x_persona.innerHTML = "$0.00"
        total.innerHTML = "$0.00"
        bill.value="0.00"
        custom.value=""
        personas.value=''

    })
})

