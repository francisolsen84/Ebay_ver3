document.addEventListener("DOMContentLoaded", function() {

    // --- CLOCK AND DATE ---
    function updateDateTime() {
        const now = new Date();
        const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const formattedDate = now.toLocaleDateString('en-US', dateOptions);
        const formattedTime = now.toLocaleTimeString('en-US', { hour12: true });

        const dateEl = document.getElementById('date');
        const timeEl = document.getElementById('time');
        if (dateEl) dateEl.textContent = formattedDate;
        if (timeEl) timeEl.textContent = formattedTime;
    }
    // Run immediately and then every second
    updateDateTime();
    setInterval(updateDateTime, 1000);

    // --- COUNTDOWN ---
    // Note: The sale date is set to "2025-12-10T09:00:00"
    const saleDate = new Date("2025-12-10T09:00:00"); 

    function updateCountdown() {
        const now = new Date();
        const diff = saleDate - now;

        const countdownEl = document.getElementById("countdown");
        if (diff <= 0) {
            if (countdownEl) countdownEl.innerHTML = "<strong>🎉 The Sale is Live!</strong>";
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        // Safely check for elements before setting textContent
        const d = document.getElementById("days");
        const h = document.getElementById("hours");
        const m = document.getElementById("minutes");
        const s = document.getElementById("seconds");
        if (d) d.textContent = String(days).padStart(2, '0');
        if (h) h.textContent = String(hours).padStart(2, '0');
        if (m) m.textContent = String(minutes).padStart(2, '0');
        if (s) s.textContent = String(seconds).padStart(2, '0');
    }
    // Run immediately and then every second
    updateCountdown();
    setInterval(updateCountdown, 1000);

  // --- MODAL LOGIC ---
    const form = document.getElementById("popupForm");
    const modal = document.getElementById("ackModal");
    const closeBtn = document.querySelector('.close');

    if (form && modal) {
        // Show modal on form submit
        form.addEventListener("submit", function(event) {
            event.preventDefault(); // <-- CRITICAL: Stops the page from reloading!
            modal.style.display = "block"; // Show the modal
            form.reset(); // Optionally clear the form
        });
    } else {
        console.warn("Form or Modal elements not found.");
    }

    // Hide modal when the close button is clicked
    if (closeBtn && modal) {
        closeBtn.onclick = function() {
            modal.style.display = 'none';
        };
    }
    
    // Hide modal when clicking anywhere on the overlay
    if (modal) {
        window.addEventListener("click", function(event) {
             if (event.target === modal) {
                modal.style.display = "none";
            }
        });
    }
});