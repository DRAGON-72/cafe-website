// filter menu items by category
let filterBtns = document.querySelectorAll(".filter-btn");
let menuCards = document.querySelectorAll(".menu-card");

for (let i = 0; i < filterBtns.length; i++) {
    filterBtns[i].addEventListener("click", function () {
        // remove active class from all buttons
        for (let j = 0; j < filterBtns.length; j++) {
            filterBtns[j].classList.remove("active");
        }
        this.classList.add("active");

        let category = this.getAttribute("data-category");

        // show matching cards and hide others
        for (let k = 0; k < menuCards.length; k++) {
            let itemCat = menuCards[k].getAttribute("data-category");
            if (category === "all" || itemCat === category) {
                menuCards[k].style.display = "block";
            } else {
                menuCards[k].style.display = "none";
            }
        }
    });
}

// gallery lightbox popup
let galleryCards = document.querySelectorAll(".gallery-card");
let lightbox = document.getElementById("lightbox");
let lightboxImg = document.getElementById("lightbox-img");
let lightboxCaption = document.getElementById("lightbox-caption");
let closeBtn = document.getElementById("close-lightbox");

if (lightbox) {
    for (let i = 0; i < galleryCards.length; i++) {
        galleryCards[i].addEventListener("click", function () {
            let img = this.querySelector("img");
            let caption = this.querySelector(".gallery-caption").textContent;
            lightboxImg.src = img.src;
            lightboxCaption.textContent = caption;
            lightbox.classList.add("open");
        });
    }

    closeBtn.addEventListener("click", function () {
        lightbox.classList.remove("open");
    });

    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) {
            lightbox.classList.remove("open");
        }
    });
}

// reservation form check
let form = document.getElementById("reservation-form");
let msg = document.getElementById("form-message");

if (form) {
    form.addEventListener("submit", function (e) {
        e.preventDefault(); // stop page reload

        let name = document.getElementById("res-name").value.trim();
        let email = document.getElementById("res-email").value.trim();
        let phone = document.getElementById("res-phone").value.trim();
        let date = document.getElementById("res-date").value;
        let time = document.getElementById("res-time").value;
        let guests = document.getElementById("res-guests").value;

        if (name === "" || email === "" || phone === "" || date === "" || time === "" || guests === "") {
            msg.className = "form-message error";
            msg.textContent = "Please fill in all required fields!";
            return;
        }

        msg.className = "form-message success";
        msg.innerHTML = "<strong>Table Reserved!</strong><br>Thanks " + name +
            ", your table for " + guests + " guest(s) on " + date + " at " + time + " is booked.";

        form.reset();
    });
}
