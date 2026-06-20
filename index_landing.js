// DOM Elements
const billingToggle = document.getElementById('billing-toggle');
const starterPrice = document.getElementById('starter-price');
const proPrice = document.getElementById('pro-price');
const contactForm = document.getElementById('contact-form');

// Pricing Database (Monthly values vs Annualized-monthly values)
const pricingData = {
    monthly: { starter: 12, pro: 29 },
    annual: { starter: 9, pro: 23 } // Discounted rates
};

// Listen for toggle switches to change pricing values
billingToggle.addEventListener('change', () => {
    if (billingToggle.checked) {
        // Switch to Annual billing
        animatePriceChange(starterPrice, pricingData.annual.starter);
        animatePriceChange(proPrice, pricingData.annual.pro);
    } else {
        // Switch to Monthly billing
        animatePriceChange(starterPrice, pricingData.monthly.starter);
        animatePriceChange(proPrice, pricingData.monthly.pro);
    }
});

// Subtle fading micro-animation for numbers
function animatePriceChange(element, targetValue) {
    element.style.opacity = 0;
    setTimeout(() => {
        element.textContent = targetValue;
        element.style.opacity = 1;
        element.style.transition = 'opacity 0.2s ease';
    }, 150);
}

// Contact Form Handling Simulation
contactForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page from refreshing
    
    // Grab text safely (mock-up functionality)
    alert('Thank you for reaching out! Our team will get back to you within 24 hours.');
    contactForm.reset();
});