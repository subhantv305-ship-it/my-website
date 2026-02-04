// Button click alert
function showAlert() {
  alert("Thanks for visiting Mr Subhan's Portfolio!");
}

// Smooth scroll effect for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Typing animation in hero section
const text = "I am Subhan, a passionate learner and developer.";
let index = 0;
function typeEffect() {
  if (index < text.length) {
    document.querySelector('.hero-subtitle').innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}
document.addEventListener("DOMContentLoaded", typeEffect);

// Form submission alert
document.querySelector("form").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Your message has been sent successfully!");
});


// Contact form function
function contactMe() {
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const message = document.getElementById('message').value;
  if (!name || !email || !message) {
    alert("Please fill in all fields before submitting.");
    return;
    }
    else {
    alert(`Thank you, ${name}! Your message has been received.`);
    document.getElementById('contactForm').reset();
}
}
