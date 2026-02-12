document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('actionButton');
    const message = document.getElementById('message');
    
    button.addEventListener('click', function() {
        message.textContent = 'Button clicked successfully!';
        message.style.color = '#4CAF50';
        
        setTimeout(() => {
            message.textContent = '';
        }, 3000);
    });
});