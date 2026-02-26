// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const phone = formData.get('phone');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Basic validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showFormMessage('Please enter a valid email address.', 'error');
            return;
        }
        
        // Show loading state
        showFormMessage('Sending message...', 'loading');
        
        // Create email content for mailto link
        const emailSubject = `Vanguard LLC Contact: ${subject}`;
        const emailBody = `
Name: ${name}
Email: ${email}
Phone: ${phone || 'Not provided'}
Subject: ${subject}
Message: ${message}
---
This message was sent from the Vanguard LLC website.
        `;
        
        // Create mailto link and open it
        const mailtoLink = `mailto:vanguardspprt@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message after a short delay
        setTimeout(() => {
            showFormMessage('Thank you for your message! Your email client has been opened. Please send the email to complete your inquiry.', 'success');
            contactForm.reset();
        }, 1000);
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showFormMessage(message, type) {
    if (formMessage) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        
        // Hide message after 8 seconds for success messages
        if (type === 'success') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 8000);
        } else if (type === 'error') {
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        }
    }
}

// Search Functionality (if needed)
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchInput && searchResults) {
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        
        if (searchTerm === '') {
            searchResults.style.display = 'none';
            return;
        }
        
        // Simulate search results
        const products = [
            { name: 'Vanguard Edit', category: 'SaaS' },
            { name: 'Vanguard Navigator', category: 'Browser' },
            { name: 'AI Expert Advisors', category: 'AI Trading' }
        ];
        
        const filtered = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm)
        );
        
        if (filtered.length > 0) {
            searchResults.innerHTML = `
                <div class="search-message">
                    Found ${filtered.length} result${filtered.length > 1 ? 's' : ''}:
                    ${filtered.map(p => `<strong>${p.name}</strong> (${p.category})`).join(', ')}
                </div>
            `;
            searchResults.style.display = 'block';
        } else {
            searchResults.innerHTML = `
                <div class="search-message no-results">
                    No results found for "${searchTerm}"
                </div>
            `;
            searchResults.style.display = 'block';
        }
    });
}

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});
