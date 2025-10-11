const btn = document.querySelector(".btn-div")
const transDiv = document.querySelector(".trans")

btn.addEventListener("mouseenter", () => {
    gsap.to(transDiv, {
        top: 0,
    })
})