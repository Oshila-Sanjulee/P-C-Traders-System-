// cartscript.js
document.addEventListener('DOMContentLoaded', () => {
    // If main script.js exposed a helper, use it to sync cart from localStorage
    if (typeof window.refreshCartFromStorage === 'function') {
        window.refreshCartFromStorage();
    } else {
        // Fallback: basic localStorage read in case script.js hasn't loaded
        const cartButton = document.querySelector('.cart-button');
        if (cartButton) {
            const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
            cartButton.textContent = `Cart (${cartItems.length})`;
        }
    }
});
