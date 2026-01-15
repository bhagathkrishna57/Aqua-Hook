// Cart State
let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
const cartElement = document.querySelector('.cart-count');
const cartTotalElement = document.querySelector('.cart-total-nav');
const addButtons = document.querySelectorAll('.add-to-cart');
const buyButtons = document.querySelectorAll('.buy-now');
const authBtn = document.querySelector('.btn-primary-small');

// Update UI
const updateCartUI = () => {
    const count = cartItems.length;
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    if (cartElement) cartElement.textContent = count;
    if (cartTotalElement) cartTotalElement.textContent = '₹' + total.toLocaleString('en-IN');

    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    localStorage.setItem('cartCount', count);
    localStorage.setItem('cartTotal', total);
};

// Check Login State
const checkLoginState = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (isLoggedIn && authBtn) {
        authBtn.textContent = 'Log Out';
        authBtn.onclick = () => {
            localStorage.removeItem('isLoggedIn');
            window.location.reload();
        };
    } else if (authBtn) {
        authBtn.textContent = 'Sign In';
        authBtn.onclick = () => {
            window.location.href = 'signin.html';
        };
    }
};

// Formatting price
const formatPrice = (price) => {
    return '₹' + parseFloat(price).toLocaleString('en-IN');
};

// Add to Cart Logic
addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        const id = btn.getAttribute('data-id');
        const price = parseFloat(btn.getAttribute('data-price'));
        const name = btn.closest('.product-card')?.querySelector('h3')?.textContent ||
            btn.closest('.combo-content')?.querySelector('h2')?.textContent || 'Product';

        // Add item
        cartItems.push({ id, name, price });
        updateCartUI();

        // Animation
        const originalText = btn.innerHTML;
        btn.textContent = 'Added!';
        btn.style.background = '#005577';

        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => cartIcon.style.transform = 'scale(1)', 200);
        }

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
        }, 2000);
    });
});

// Buy Now Logic
buyButtons.forEach(button => {
    button.addEventListener('click', () => {
        window.location.href = 'checkout.html';
    });
});

function setComboAndCheckout() {
    cartItems = [{ id: 'festive-combo', name: 'Festive Combo', price: 1999 }];
    updateCartUI();
    window.location.href = 'checkout.html';
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            window.scrollTo({ top: offsetPosition, behavior: "smooth" });
        }
    });
});

function scrollToShop() {
    const shopSection = document.getElementById('products');
    if (shopSection) {
        const headerOffset = 80;
        const elementPosition = shopSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
}

// Reveal on Scroll
const revealElements = document.querySelectorAll('.feature-card, .product-card');
const revealOnScroll = () => {
    const triggerBottom = window.innerHeight / 5 * 4;
    revealElements.forEach(box => {
        const boxTop = box.getBoundingClientRect().top;
        if (boxTop < triggerBottom) {
            box.style.opacity = '1';
            box.style.transform = 'translateY(0)';
        }
    });
};

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px) scale(0.95)';
    el.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
});

window.addEventListener('scroll', revealOnScroll);
updateCartUI();
revealOnScroll();
// Review System Logic
function toggleReviewForm() {
    const form = document.getElementById('reviewForm');
    const btn = document.getElementById('toggleReviewBtn');
    if (form.style.display === 'none') {
        form.style.display = 'block';
        btn.textContent = 'Cancel Review';
    } else {
        form.style.display = 'none';
        btn.textContent = 'Share Your Experience';
    }
}

const starInputs = document.querySelectorAll('.star-input');
const ratingValueInput = document.getElementById('reviewRating');

starInputs.forEach(star => {
    star.addEventListener('click', () => {
        const val = star.getAttribute('data-value');
        ratingValueInput.value = val;

        starInputs.forEach(s => {
            if (s.getAttribute('data-value') <= val) {
                s.classList.add('active');
            } else {
                s.classList.remove('active');
            }
        });
    });
});

const reviewForm = document.getElementById('anglerReviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('reviewerName').value;
        const text = document.getElementById('reviewText').value;
        const rating = ratingValueInput.value;

        if (rating == 0) {
            alert('Please select a rating!');
            return;
        }

        const photoInput = document.getElementById('reviewPhoto');
        let photoHtml = '';

        const submitReview = (photoUrl = '') => {
            if (photoUrl) {
                photoHtml = `<div class="review-photo"><img src="${photoUrl}" alt="Customer Catch"></div>`;
            }

            const scroller = document.querySelector('.review-scroller');
            const card = document.createElement('div');
            card.className = 'review-card glass';

            const starsHtml = '⭐'.repeat(rating);
            const initials = name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);

            card.innerHTML = `
                <div class="user-profile">
                    <div class="avatar">${initials}</div>
                    <div>
                        <strong>${name}</strong>
                        <span class="verified">Verified Buyer</span>
                    </div>
                </div>
                <p>"${text}"</p>
                ${photoHtml}
                <div class="stars">${starsHtml}</div>
            `;

            scroller.prepend(card);

            alert('Thank you for your review!');
            reviewForm.reset();
            starInputs.forEach(s => s.classList.remove('active'));
            ratingValueInput.value = 0;
            toggleReviewForm();
            if (window.lucide) lucide.createIcons();
        };

        if (photoInput.files && photoInput.files[0]) {
            const reader = new FileReader();
            reader.onload = (e) => submitReview(e.target.result);
            reader.readAsDataURL(photoInput.files[0]);
        } else {
            submitReview();
        }
    });
}

// Product Data for Modal
const productData = {
    "1": {
        name: "Aqua Hook Pro V2",
        price: 999,
        desc: "The pinnacle of hook technology. Forged from aerospace-grade titanium with a triple-barb design for maximum security. Features our signature bioluminescent coating that charges in sunlight.",
        img: "hero.png"
    },
    "2": {
        name: "Aqua Line 500m",
        price: 799,
        desc: "Virtually invisible under water but strong as steel. Our fluorocarbon-coated braided line offers zero stretch and high abrasion resistance. Perfect for deep sea and river fishing.",
        img: "line.png"
    },
    "3": {
        name: "Pro Tackle Box",
        price: 2499,
        desc: "Keep your gear organized and protected. Waterproof, impact-resistant, and features a customized grid system. Comes with built-in UV sterilizers to keep your hooks in prime condition.",
        img: "box.png"
    },
    "festive-combo": {
        name: "Christmas & New Year Combo Deal",
        price: 1999,
        desc: "The ultimate 2025 fishing starter pack. Includes the Aqua Hook Pro V2, a spool of Aqua Line, and a limited edition festive carrying case. Everything you need for a legendary catch.",
        img: "combo_offer.png"
    }
};

// Modal Logic
const modal = document.getElementById('productModal');
const closeModal = document.querySelector('.close-modal');

const openProductModal = (id) => {
    const data = productData[id];
    if (!data) return;

    document.getElementById('modalTitle').textContent = data.name;
    document.getElementById('modalPrice').textContent = '₹' + data.price.toLocaleString('en-IN');
    document.getElementById('modalImg').src = data.img;
    document.getElementById('modalDesc').textContent = data.desc;

    // Rating display (simplified)
    document.getElementById('modalRating').innerHTML = '⭐⭐⭐⭐⭐';

    modal.style.display = 'block';

    // Attach buttons in modal
    document.getElementById('modalAddToCart').onclick = () => {
        cartItems.push({ id, name: data.name, price: data.price });
        updateCartUI();
        modal.style.display = 'none';
        alert('Added to cart!');
    };

    document.getElementById('modalBuyNow').onclick = () => {
        cartItems = [{ id, name: data.name, price: data.price }];
        updateCartUI();
        window.location.href = 'checkout.html';
    };
};

if (closeModal) {
    closeModal.onclick = () => modal.style.display = 'none';
}

window.onclick = (event) => {
    if (event.target == modal) modal.style.display = 'none';
};

// Add click listeners to product elements
document.querySelectorAll('.product-image-container, .product-info h3, .combo-image').forEach(el => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
        const id = el.closest('.product-card')?.querySelector('.add-to-cart')?.getAttribute('data-id') ||
            el.closest('.combo-banner')?.querySelector('.add-to-cart')?.getAttribute('data-id');
        if (id) {
            window.location.href = `product-detail.html?id=${id}`;
        }
    });
});

checkLoginState();

// AI Assistant Logic
function toggleAIChat() {
    const chatWindow = document.getElementById('aiChat');
    chatWindow.classList.toggle('active');
}

function handleAIKey(event) {
    if (event.key === 'Enter') {
        sendAIMessage();
    }
}

function sendAIMessage() {
    const input = document.getElementById('aiInput');
    const body = document.getElementById('aiChatBody');
    const text = input.value.trim();

    if (!text) return;

    // User message
    const userDiv = document.createElement('div');
    userDiv.className = 'ai-message user';
    userDiv.textContent = text;
    body.appendChild(userDiv);
    input.value = '';

    // Scroll to bottom
    body.scrollTop = body.scrollHeight;

    // Bot response simulation
    setTimeout(() => {
        const botDiv = document.createElement('div');
        botDiv.className = 'ai-message bot';
        botDiv.innerHTML = getAIResponse(text.toLowerCase());
        body.appendChild(botDiv);
        body.scrollTop = body.scrollHeight;
    }, 1000);
}

function getAIResponse(input) {
    if (input.includes('hook') || input.includes('gear')) {
        return "Our **Aqua Hook Pro V2** uses aerospace-grade titanium. It's built for big catches and will never break! ⚓";
    }
    if (input.includes('price') || input.includes('cost')) {
        return "We have gear starting from ₹799. The **Festive Combo** is currently our best deal at only ₹1,999!";
    }
    if (input.includes('shipping') || input.includes('delivery')) {
        return "We offer **Free Shipping Across India**. Most orders arrive in 2-4 business days. 🚚";
    }
    return "That's a great question! As an AI trained on professional fishing, I recommend checking out our **Products** section for the latest technology. 🌊";
}
