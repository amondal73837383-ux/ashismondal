/* =============================================
   PORTFOLIO – script.js
   Ashis Mondal
   ============================================= */

/* ---------- Lucide Icons ---------- */
document.addEventListener('DOMContentLoaded', () => {
  if (typeof lucide !== 'undefined') lucide.createIcons();
});

/* ---------- Smooth scroll helper ---------- */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const navH = document.getElementById('navbar').offsetHeight;
  const top  = el.getBoundingClientRect().top + window.scrollY - navH;
  window.scrollTo({ top, behavior: 'smooth' });
  // close mobile menu if open
  document.getElementById('mobile-menu').classList.add('hidden');
}

/* ---------- Theme toggle ---------- */
const html         = document.documentElement;
const themeBtn     = document.getElementById('theme-toggle');

function applyTheme(dark) {
  if (dark) {
    html.classList.add('dark');
  } else {
    html.classList.remove('dark');
  }
  // Re-render icons after DOM change (icon swap)
  updateThemeIcon(dark);
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function updateThemeIcon(dark) {
  const icon = themeBtn.querySelector('i');
  if (!icon) return;
  icon.setAttribute('data-lucide', dark ? 'sun' : 'moon');
}

// Load saved preference or default to dark
const savedTheme = localStorage.getItem('theme');
const isDark = savedTheme ? savedTheme === 'dark' : true;
applyTheme(isDark);

themeBtn.addEventListener('click', () => {
  const nowDark = html.classList.toggle('dark');
  localStorage.setItem('theme', nowDark ? 'dark' : 'light');
  updateThemeIcon(nowDark);
  if (typeof lucide !== 'undefined') lucide.createIcons();
});

/* ---------- Mobile menu toggle ---------- */
document.getElementById('mobile-menu-btn').addEventListener('click', () => {
  document.getElementById('mobile-menu').classList.toggle('hidden');
});

/* ---------- Navbar background on scroll ---------- */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 2px 16px rgba(0,0,0,0.25)';
  } else {
    nav.style.boxShadow = '';
  }
});

/* ---------- Feedback form ---------- */
const form       = document.getElementById('feedback-form');
const textarea   = document.getElementById('f-message');
const charCount  = document.getElementById('char-count');
const formStatus = document.getElementById('form-status');

// Character counter
if (textarea && charCount) {
  textarea.addEventListener('input', () => {
    charCount.textContent = `${textarea.value.length}/1000`;
  });
}

// Form submit (client-side demo — swap for a real backend / Formspree / EmailJS)
//if (form) {
  //form.addEventListener('submit', (e) => {
    //e.preventDefault();
    //const name    = document.getElementById('f-name').value.trim();
    //const email   = document.getElementById('f-email').value.trim();
    //const message = textarea.value.trim();

    //if (!name || !email || !message) {
      //showStatus('Please fill in all required fields.', 'error');
      //return;
    //}

    // --- Replace the block below with your real submission logic ---
    // e.g., fetch('https://formspree.io/f/YOUR_ID', { method:'POST', body: new FormData(form) })
    //console.log('Form submitted:', { name, email, message });
    //showStatus('✓ Message sent! I\'ll get back to you soon.', 'success');
    //form.reset();
    //charCount.textContent = '0/1000';
  //});
//}

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = document.getElementById('f-name').value.trim();
    const email   = document.getElementById('f-email').value.trim();
    const message = textarea.value.trim();

    if (!name || !email || !message) {
      showStatus('Please fill in all required fields.', 'error');
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });

      if (response.ok) {
        showStatus('✓ Message sent! I\'ll get back to you soon.', 'success');
        form.reset();
        charCount.textContent = '0/1000';
      } else {
        showStatus('Something went wrong. Please try again.', 'error');
      }
    } catch (err) {
      showStatus('Network error. Please check your connection.', 'error');
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i data-lucide="send" class="icon"></i> Send Message';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
  });
}

//function showStatus(msg, type) {
  //formStatus.textContent = msg;
  //formStatus.className   = `form-status ${type}`;
  //setTimeout(() => { formStatus.textContent = ''; formStatus.className = 'form-status'; }, 5000);
//}

/* ---------- Intersection Observer – fade-in on scroll ---------- */
const fadeEls = document.querySelectorAll(
  '.hero-content, .section-header, .about-grid, .projects-grid, .resume-grid, .contact-grid, .feedback-grid, footer'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity    = '1';
      entry.target.style.transform  = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

fadeEls.forEach(el => {
  el.style.opacity   = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});