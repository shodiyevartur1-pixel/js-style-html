document.addEventListener("DOMContentLoaded", () => {
    const container = document.createElement("div")
    container.classList.add("container")
    document.body.append(container)

    const image = document.createElement("img")
    image.classList.add("card-img")
    image.src = "./images/Product-Image.png"
    container.append(image)

    const h3 = document.createElement("h3")
    h3.classList.add("card-about")
    h3.textContent = "Nike Phantom GX Elite"
    container.append(h3)

    const cardPrc = document.createElement("div")
    cardPrc.classList.add("card-price")
    container.append(cardPrc)

    const p = document.createElement("p")
    p.textContent = "5 colors"
    cardPrc.append(p)

    const h32 = document.createElement("h3")
    h32.textContent = "275$"
    cardPrc.append(h32)

    const cardBtn = document.createElement("div")
    cardBtn.classList.add("card-btn")
    container.append(cardBtn)

    const btn1 = document.createElement("button")
    btn1.classList.add("btn-1")
    btn1.textContent = "Add To Card"
    cardBtn.append(btn1)

    const btn2 = document.createElement("button")
    btn2.classList.add("btn-2")
    btn2.textContent = "Buy Now"
    cardBtn.append(btn2)

    

    




    let cardContainer = document.querySelector(".container")
    cardContainer.style.width = "335px"
    cardContainer.style.border = "1px solid #D2D2D2"
    cardContainer.style.display = "flex"
    cardContainer.style.flexDirection = "column"
    cardContainer.style.padding = "10px"
    cardContainer.style.borderRadius = "5px"

    let cardPrice = document.querySelector(".card-price")
    cardPrice.style.display = "flex"
    cardPrice.style.justifyContent = "space-between"
    
    let cardP = document.querySelector(".card-price p")
    cardP.style.padding = "5px"
    cardP.style.background = "#ECECEC"
    cardP.style.borderRadius = "5px"

    let cardH3 = document.querySelector(".card-price h3")
    cardH3.style.fontWeight = "700"
    cardH3.style.fontFamily = "calibri"

    let cardButton = document.querySelector(".card-btn")
    cardButton.style.display = "flex"
    cardButton.style.justifyContent = "space-between"

    let cardButtons = document.querySelector(".card-btn .btn-1")
    cardButtons.style.padding = "10px 40px"
    cardButtons.style.background = "#000000"
    cardButtons.style.border = "none"
    cardButtons.style.borderRadius = "5px"
    cardButtons.style.color = "#ffffff"
    cardButtons.style.cursor = "pointer"

    let cardButtons2 = document.querySelector(".card-btn .btn-2")
    cardButtons2.style.padding = "10px 50px"
    cardButtons2.style.background = "#31A82F"
    cardButtons2.style.border = "none"
    cardButtons2.style.borderRadius = "5px"
    cardButtons2.style.color = "#ffffff"
    cardButtons2.style.cursor = "pointer"
})

