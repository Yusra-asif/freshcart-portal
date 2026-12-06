/* =========================================================
   FreshCart Portal - Mobile menu toggle
   - Toggles the .is-open class on the nav
   - Syncs aria-expanded for screen readers
   - Closes the menu when a link is tapped
   - Auto-closes if the viewport grows past the desktop breakpoint
   ========================================================= */
(function () {
  "use strict";

  var toggle = document.getElementById("navToggle");
  var nav    = document.getElementById("primaryNav");

  if (!toggle || !nav) return;

  function setOpen(isOpen) {
    nav.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  }

  function isOpen() {
    return toggle.getAttribute("aria-expanded") === "true";
  }

  toggle.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  nav.addEventListener("click", function (event) {
    if (event.target.tagName === "A" && isOpen()) {
      setOpen(false);
    }
  });

  document.addEventListener("click", function (event) {
    if (!isOpen()) return;
    if (event.target.closest(".site-header")) return;
    setOpen(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  var desktop = window.matchMedia("(min-width: 1100px)");
  desktop.addEventListener("change", function (event) {
    if (event.matches) setOpen(false);
  });
})();

// Form Validation
const form = document.getElementById('supportForm');
if (form) {
  form.addEventListener('submit', async function(e) {
    e.preventDefault(); // Stop normal submission
    
    // Clear previous errors
    document.querySelectorAll('.error').forEach(el => el.textContent = '');
    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => el.classList.remove('input-error'));
    
    let hasError = false;
    const type = document.getElementById('type');
    const description = document.getElementById('description');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const photo = document.getElementById('photo');

    // Validations
    if (!type.value) { showError('type', 'Please select a request type'); hasError = true; }
    if (!description.value || description.value.length < 10) { showError('description', 'Description must be at least 10 characters'); hasError = true; }
    if (!name.value || name.value.length < 2) { showError('name', 'Please enter your name'); hasError = true; }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) { showError('email', 'Please enter a valid email'); hasError = true; }
    
    if (!phone.value || phone.value.trim() === '') { showError('phone', 'Please enter your phone number'); hasError = true; }
    
    if (photo.files.length === 0) { 
      showError('photo', 'Please attach a photo'); hasError = true; 
    } else {
      const file = photo.files[0];
      if (file.size > 5 * 1024 * 1024) { showError('photo', 'File is too large (max 5MB)'); hasError = true; }
      if (file.type !== 'image/jpeg' && file.type !== 'image/png') { showError('photo', 'Only JPEG and PNG allowed'); hasError = true; }
    }

    if (hasError) return;

    // Submit to Server
    const formData = new FormData(form);
    try {
      const response = await fetch('/api/submit', { method: 'POST', body: formData });
      const data = await response.json();
      
      if (data.success) {
        form.style.display = 'none';
        document.getElementById('successPanel').style.display = 'block';
        document.getElementById('refNumber').textContent = data.reference;
      } else {
        alert(data.error || "Something went wrong");
      }
    } catch (err) {
      alert("Server connection failed. Is the server running?");
    }
  });
}

function showError(fieldId, message) {
  document.getElementById('err-' + fieldId).textContent = message;
  document.getElementById(fieldId).classList.add('input-error');
}