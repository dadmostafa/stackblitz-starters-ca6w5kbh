// Functionality for the shopping cart using SessionStorage and localStorage for the contact form.

// --- Shopping Cart Feature with sessionStorage (Improved) ---
const SESSION_STORAGE_CART_KEY = 'shoppingCart';

// Function to retrieve the cart from sessionStorage. Cart items are now objects with a name and quantity.
const getCart = () => {
  const cartData = sessionStorage.getItem(SESSION_STORAGE_CART_KEY);
  return cartData ? JSON.parse(cartData) : [];
};

// Function to save the cart to sessionStorage
const saveCart = (cart) => {
  sessionStorage.setItem(SESSION_STORAGE_CART_KEY, JSON.stringify(cart));
};

// Add to Cart functionality
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
  button.addEventListener('click', (event) => {
    const itemName = event.target.dataset.item;
    const itemPrice = parseFloat(event.target.dataset.price);

    let currentCart = getCart();
    const existingItem = currentCart.find(item => item.name === itemName);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      currentCart.push({ name: itemName, price: itemPrice, quantity: 1 });
    }

    saveCart(currentCart);
    updateCartIcon(); // Update cart icon to show number of items
    alert(`Added ${itemName} to cart!`);
  });
});

// Update Cart Display in the modal
const updateCartDisplay = () => {
  const cartItemsList = document.getElementById('cartItems');
  const cartTotalDisplay = document.getElementById('cartTotal');
  const cart = getCart();

  cartItemsList.innerHTML = '';
  let total = 0;

  if (cart.length > 0) {
    cart.forEach(item => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span>${item.name} (x${item.quantity})</span>
        <span>$${(item.price * item.quantity).toFixed(2)}</span>
      `;
      cartItemsList.appendChild(li);
      total += item.price * item.quantity;
    });
  } else {
    cartItemsList.innerHTML = '<li>Your cart is empty.</li>';
  }
  
  cartTotalDisplay.textContent = total.toFixed(2);
};

// Event listener for the "View Cart" button
document.getElementById('viewCartBtn')?.addEventListener('click', () => {
  const modal = document.getElementById('cartModal');
  updateCartDisplay();
  modal.style.display = 'block';
});

// Event listener for the modal close button
document.querySelector('.modal .close-button')?.addEventListener('click', () => {
  const modal = document.getElementById('cartModal');
  modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', (event) => {
  const modal = document.getElementById('cartModal');
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

// Event listener for "Clear Cart" button
document.getElementById('clearCartBtn')?.addEventListener('click', () => {
  if (getCart().length > 0) {
    sessionStorage.removeItem(SESSION_STORAGE_CART_KEY);
    alert('Cart has been cleared!');
    updateCartDisplay();
    updateCartIcon();
    document.getElementById('cartModal').style.display = 'none';
  } else {
    alert('The cart is already empty.');
  }
});

// Event listener for "Process Order" button
document.getElementById('processOrderBtn')?.addEventListener('click', () => {
  if (getCart().length > 0) {
    sessionStorage.removeItem(SESSION_STORAGE_CART_KEY);
    alert('Thank you for your order!');
    updateCartIcon();
  } else {
    alert('Your cart is empty. Please add items before processing.');
  }
  document.getElementById('cartModal').style.display = 'none';
});

// --- Newsletter Subscription Feature ---
document.querySelectorAll('.newsletter-form').forEach(form => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const emailInput = form.querySelector('input[type="email"]');
    if (emailInput.value) {
      alert('Thank you for subscribing to our newsletter!');
      emailInput.value = '';
    }
  });
});

// --- Contact Us Feature with localStorage ---
const LOCAL_STORAGE_CONTACTS_KEY = 'contactSubmissions';

document.getElementById('contactForm')?.addEventListener('submit', (event) => {
  event.preventDefault();

  const form = event.target;
  const name = form.name.value;
  const email = form.email.value;
  const phone = form.phone.value;
  const feedback = form.feedback.value;
  const customOrder = form.customOrder.checked;

  if (name && email && feedback) {
    const newSubmission = { name, email, phone, feedback, customOrder, timestamp: new Date() };
    const submissions = JSON.parse(localStorage.getItem(LOCAL_STORAGE_CONTACTS_KEY) || '[]');
    submissions.push(newSubmission);
    localStorage.setItem(LOCAL_STORAGE_CONTACTS_KEY, JSON.stringify(submissions));
    alert(`Thank you for your message, ${name}!`);
    form.reset();
  } else {
    alert('Please enter your name, email and feedback!');
  }
});

// Event listener for "Clear Form" button
document.querySelector('.clear-btn')?.addEventListener('click', () => {
  document.getElementById('contactForm')?.reset();
});

// Helper function to update a cart icon, if it exists
function updateCartIcon() {
  const cartIcon = document.getElementById('cartIcon'); // Assuming there's a cart icon with this ID
  if (cartIcon) {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartIcon.textContent = totalItems > 0 ? `(${totalItems})` : '';
  }
}

// Initial update on page load
document.addEventListener('DOMContentLoaded', () => {
  updateCartIcon();
});