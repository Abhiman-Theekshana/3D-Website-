const list = document.querySelectorAll(".carousel .list .item")
const carousel = document.querySelector(".carousel")
const next = document.getElementById("next")
const prev = document.getElementById("prev")
const navButtons = document.querySelectorAll(".nav-button")

const mockup = document.querySelector(".mockup")

const count = list.length
let active = 0
let leftMockup = 0
const left_each_item = 100 / (count - 1)

navButtons.forEach((button, index) => {
  button.addEventListener("click", (e) => {
    e.preventDefault()

    // Remove active class from all buttons
    navButtons.forEach((btn) => btn.classList.remove("active"))

    // Add active class to clicked button
    button.classList.add("active")

    // Close mobile menu if open
    const checkbox = document.getElementById("check")
    checkbox.checked = false
  })
})

next.onclick = () => {
  active = active >= count - 1 ? 0 : active + 1
  leftMockup = leftMockup + left_each_item
  carousel.classList.remove("right")
  changeCarousel()
}

prev.onclick = () => {
  active = active <= 0 ? count - 1 : active - 1
  leftMockup = leftMockup - left_each_item
  carousel.classList.add("right")
  changeCarousel()
}

function changeCarousel() {
  // find item has class hidden to remove it
  const hidden_old = document.querySelector(".item.hidden")
  if (hidden_old) hidden_old.classList.remove("hidden")

  // find item old active to remove it and add class hidden
  const active_old = document.querySelector(".item.active")
  active_old.classList.remove("active")
  active_old.classList.add("hidden")
  // add class active in position active new
  list[active].classList.add("active")
  // change mockup background
  mockup.style.setProperty("--left", leftMockup + "%")

  clearInterval(refreshInterval)
  refreshInterval = setInterval(() => {
    next.click()
  }, 3000)
}

// auto run 3s
let refreshInterval = setInterval(() => {
  next.click()
}, 3000)
