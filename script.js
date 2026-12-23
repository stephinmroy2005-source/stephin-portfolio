
console.log("Welcome to Stephin's Portfolio!");

document.addEventListener("DOMContentLoaded", function () {

    // Smooth navigation
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function () {
            console.log("Navigating to: " + this.innerText);
        });
    });

    // Check profile image
    const profile = document.querySelector(".hero-image img");

    profile.addEventListener("error", function () {
        console.log("Profile photo not found. Check images/profile.jpg");
    });

});
