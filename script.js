// Sélectionner toutes les sections
const sections = document.querySelectorAll("section");

// Créer l'observateur
const observer = new IntersectionObserver((elements) => {

    elements.forEach((element) => {

        if (element.isIntersecting) {
            element.target.classList.add("visible");
        }

    });

});

// Observer chaque section
sections.forEach((section) => {
    observer.observe(section);
});