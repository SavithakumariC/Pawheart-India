// Pet Data Array
const pets = [
  {
    name: "Bruno",
    type: "Indie Dog",
    age: "2y",
    img: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=600",
  },
  {
    name: "Mimi",
    type: "Kitten",
    age: "3m",
    img: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600",
  },
  {
    name: "Sheru",
    type: "Indie Dog",
    age: "4y",
    img: "https://images.unsplash.com/photo-1598133894008-61f7fdb8cc3a?w=600",
  },
  {
    name: "Luna",
    type: "Calico Cat",
    age: "1y",
    img: "https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600",
  },
];

// start Gallery
document.addEventListener("DOMContentLoaded", () => {
  const gallery = document.getElementById("petGallery");

  gallery.style.display = "grid";
  gallery.style.gridTemplateColumns = "repeat(auto-fit, minmax(250px, 1fr))";
  gallery.style.gap = "25px";

  pets.forEach((pet) => {
    const div = document.createElement("div");
    div.className =
      "pet-card bg-white rounded-4 overflow-hidden shadow-sm border";
    div.style.cursor = "pointer";
    div.style.transition = "0.3s";

    div.innerHTML = `
            <img src="${pet.img}" class="w-100" style="height: 250px; object-fit: cover;">
            <div class="p-3 text-center">
                <h5 class="fw-bold mb-0">${pet.name}</h5>
                <p class="text-muted small">${pet.type} • ${pet.age}</p>
            </div>
        `;

    div.onmouseover = () => (div.style.transform = "translateY(-10px)");
    div.onmouseout = () => (div.style.transform = "translateY(0)");

    div.onclick = () => {
      document.getElementById("targetPet").value = pet.name;
      const modal = new bootstrap.Modal(document.getElementById("petModal"));
      document.getElementById("modalContent").innerHTML = `
                <img src="${pet.img}" class="img-fluid w-100 rounded-top">
                <div class="p-4">
                    <h3>Adopt ${pet.name}</h3>
                    <p>A beautiful ${pet.type} waiting for a loving home in Delhi.</p>
                </div>
            `;
      modal.show();
    };
    gallery.appendChild(div);
  });

  //FORM LOGIC
  const formID = "xkooowwk";

  const handleFormSubmit = async (event, successMessage) => {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('button[type="submit"]');
    const originalBtnText = btn.innerHTML;

    // Loading State
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formspree.io/f/${formID}`, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        alert(successMessage);
        form.reset();

        // If the form is inside a modal, close it
        const openModal = bootstrap.Modal.getInstance(form.closest(".modal"));
        if (openModal) {
          openModal.hide();
        }
      } else {
        const data = await response.json();
        alert(
          data.errors ? data.errors[0].message : "Oops! Something went wrong.",
        );
      }
    } catch (error) {
      alert(
        "Error: Could not connect to the server. Please check your internet.",
      );
    } finally {
      btn.disabled = false;
      btn.innerHTML = originalBtnText;
    }
  };

  // 1. Contact Us Form
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) =>
      handleFormSubmit(
        e,
        "Thank you! Your message has been sent to the PawHeart team.",
      ),
    );
  }

  // 2. Newsletter Form (in Footer)
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) =>
      handleFormSubmit(
        e,
        "Welcome to the family! You've subscribed successfully.",
      ),
    );
  }

  // 3. Adoption Interest Form (Modal)
  const adoptionForm = document.querySelector(".adoption-form");
  if (adoptionForm) {
    adoptionForm.addEventListener("submit", (e) =>
      handleFormSubmit(
        e,
        "Application sent! We will contact you shortly for a home check.",
      ),
    );
  }
});

// Function used by HTML onclick
function showAdoptionForm() {
  const petModal = bootstrap.Modal.getInstance(
    document.getElementById("petModal"),
  );
  if (petModal) petModal.hide();
  new bootstrap.Modal(document.getElementById("formModal")).show();
}

// Custom smooth scroll centering fix
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href");
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const navHeight = document.querySelector(".navbar").offsetHeight;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  });
});
