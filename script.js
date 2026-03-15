/* ================================================================
   script.js — Aviraj Kumar Portfolio
   Step-by-step, fully commented JavaScript

   TABLE OF CONTENTS:
   STEP 1 — Mobile Navigation (hamburger toggle)
   STEP 2 — Scroll Reveal Animation (IntersectionObserver)
   STEP 3 — Skill Bar Animation (IntersectionObserver)
   STEP 4 — Active Nav Link Highlighting on Scroll
   STEP 5 — Contact Form Validation & Submit Handler
   STEP 6 — Navbar shadow on scroll
================================================================ */


/* ----------------------------------------------------------------
   STEP 1 — MOBILE NAVIGATION
   When the hamburger button is clicked, toggle the "open" class
   on the mobile nav dropdown. The CSS shows it when "open" is set.
---------------------------------------------------------------- */

// Get references to the hamburger button and mobile nav
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

// Toggle the dropdown open/closed on each click
hamburger.addEventListener('click', () => {
  navMobile.classList.toggle('open');
});

// Called by onclick="closeMenu()" on each mobile nav link
// Closes the dropdown after the user taps a link
function closeMenu() {
  navMobile.classList.remove('open');
}


/* ----------------------------------------------------------------
   STEP 2 — SCROLL REVEAL ANIMATION
   Every element with class "reveal" starts invisible (set in CSS).
   When it enters the viewport, we add class "visible" so the CSS
   transition fades it in and slides it up.

   IntersectionObserver fires a callback when elements appear
   in the viewport — no scroll event listeners needed.
---------------------------------------------------------------- */

// Select all elements marked for reveal
const revealElements = document.querySelectorAll('.reveal');

// Create an observer with a threshold of 10% visibility
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, index) => {
    if (entry.isIntersecting) {
      // Stagger each item by 80ms so they animate one after another
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 80);

      // Stop watching this element once it has been revealed
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1  // Fire when 10% of the element is visible
});

// Attach the observer to every .reveal element
revealElements.forEach(el => revealObserver.observe(el));


/* ----------------------------------------------------------------
   STEP 3 — SKILL BAR ANIMATION
   Each .skill-fill has a data-width attribute (e.g. data-width="90").
   When the skills section scrolls into view, we set each bar's
   CSS width to that percentage, triggering the CSS transition.

   We observe the parent .skills-grid so it fires once when the
   whole grid enters the viewport.
---------------------------------------------------------------- */

// Observe the skills grid container
const skillsGrid = document.querySelector('.skills-grid');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      // Find all skill fill bars inside the grid
      const fills = entry.target.querySelectorAll('.skill-fill');

      fills.forEach(fill => {
        // Small delay so the reveal animation plays first
        setTimeout(() => {
          // Read the target percentage from the data attribute
          const targetWidth = fill.dataset.width;
          fill.style.width = targetWidth + '%';
        }, 200);
      });

      // Only animate once
      skillObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2  // Fire when 20% of the grid is visible
});

// Start observing (guard in case element doesn't exist)
if (skillsGrid) {
  skillObserver.observe(skillsGrid);
}


/* ----------------------------------------------------------------
   STEP 4 — ACTIVE NAV LINK HIGHLIGHTING ON SCROLL
   As the user scrolls, detect which section is currently in view
   and highlight the corresponding nav link with the active color.

   Logic: A section is "active" when the scroll position is within
   that section's vertical range (top to bottom).
---------------------------------------------------------------- */

// All sections that have an id
const sections = document.querySelectorAll('section[id]');
// All desktop nav links
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const scrollY = window.pageYOffset;

  sections.forEach(section => {
    const sectionTop    = section.offsetTop - 100;  // 100px offset for navbar height
    const sectionBottom = sectionTop + section.offsetHeight;
    const sectionId     = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionBottom) {
      // Remove active style from all links
      navLinks.forEach(link => {
        link.style.color = '';  // reset to CSS default (var(--muted))
      });

      // Highlight the matching link
      const activeLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
      if (activeLink) {
        activeLink.style.color = 'var(--cyan)';
      }
    }
  });
});


/* ----------------------------------------------------------------
   STEP 5 — CONTACT FORM VALIDATION & SUBMIT HANDLER
   When the "Send Message" button is clicked:
   1. Read and trim the field values
   2. Validate that required fields are not empty
   3. On success: hide the form, show a success message
   4. On error:   show an alert asking them to fill required fields
---------------------------------------------------------------- */

function submitForm() {
  // Read values from form fields
  const name    = document.getElementById('fname').value.trim();
  const email   = document.getElementById('femail').value.trim();
  const mobile  = document.getElementById('fmobile').value.trim();  // optional
  const message = document.getElementById('fmessage').value.trim();

  // Basic validation — name, email, and message are required
  if (!name) {
    alert('Please enter your name.');
    document.getElementById('fname').focus();
    return;
  }

  if (!email) {
    alert('Please enter your email address.');
    document.getElementById('femail').focus();
    return;
  }

  // Simple email format check using a regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    alert('Please enter a valid email address.');
    document.getElementById('femail').focus();
    return;
  }

  if (!message) {
    alert('Please enter your message.');
    document.getElementById('fmessage').focus();
    return;
  }

  // ---- All validations passed ----

  // In a real project you would send the data to a server here, e.g.:
  // fetch('/api/contact', { method: 'POST', body: JSON.stringify({name, email, mobile, message}) })

  // For now, just show the success state
  document.getElementById('formBody').style.display    = 'none';
  document.getElementById('formSuccess').style.display = 'block';

  // Optional: log the values to console during development
  console.log('Form submitted:', { name, email, mobile, message });
}


/* ----------------------------------------------------------------
   STEP 6 — NAVBAR SHADOW ON SCROLL
   Add a subtle shadow to the navbar once the user scrolls
   past the hero section, so it stands out from the content.
---------------------------------------------------------------- */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 80) {
    // Scrolled — add a stronger shadow
    navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.4)';
  } else {
    // At the top — remove shadow
    navbar.style.boxShadow = 'none';
  }
});
