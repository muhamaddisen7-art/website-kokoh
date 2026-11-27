
// SELECT WEBSITE SECTIONS

const sections = document.querySelectorAll(".section");

// CREATE OBSERVER

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

// OBSERVE EACH SECTION

sections.forEach(section => {

    section.classList.add("hidden");

    observer.observe(section);

});
