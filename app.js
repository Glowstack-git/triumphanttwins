// Handle form submission to WhatsApp
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const eventDate = document.getElementById('eventDate').value;
    const eventDetails = document.getElementById('eventDetails').value;
    
    // Create WhatsApp message
    const message = `Hello! I would like to book Triumphant Twins Global for an event.

Name: ${name}
Email: ${email}
Event Date: ${eventDate}
Event Details: ${eventDetails}`;
    
    // WhatsApp phone number (without + or spaces)
    const phoneNumber = '2349136480984'; // +234 9136480984
    
    // Open WhatsApp with pre-filled message
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.location.href = whatsappURL;
});
