// main.js
// All custom JS from the original HTML file goes here.

document.addEventListener('DOMContentLoaded', function () {
    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });

    // Category Filter
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productCards = document.querySelectorAll('.product-card');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const category = button.dataset.category;
            productCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = 'block';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Product Modal
    const productModal = document.getElementById('product-modal');
    const closeModal = document.getElementById('close-modal');
    const modalContent = document.getElementById('modal-content');
    const productDetailsBtns = document.querySelectorAll('.product-details-btn');
    const productDetails = [
        {
            name: "Custom Matte Lipstick",
            price: "$24.99",
            description: "Our long-lasting matte lipstick is designed to stay put for hours without drying your lips. Available in a wide range of customizable shades, this lipstick can be personalized with your brand name or logo on the packaging.",
            features: [
                "Long-lasting formula (up to 8 hours)",
                "Non-drying matte finish",
                "Customizable shade selection",
                "Personalized packaging available",
                "Minimum order: 50 units"
            ],
            customization: "Choose your shade, finish, scent, and packaging design. Add your logo or brand name for a personalized touch."
        },
        {
            name: "Hydrating Face Serum",
            price: "$39.99",
            description: "Our hydrating face serum is formulated with hyaluronic acid to deeply moisturize and plump the skin. This lightweight serum absorbs quickly and can be customized for different skin types.",
            features: [
                "Hyaluronic acid for deep hydration",
                "Lightweight, non-greasy formula",
                "Customizable for different skin types",
                "Personalized packaging available",
                "Minimum order: 30 units"
            ],
            customization: "Choose your active ingredients, concentration, and packaging design. Add your logo or brand name for a personalized touch."
        },
        {
            name: "Nourishing Night Cream",
            price: "$45.99",
            description: "Our rich night cream works while you sleep to nourish and repair your skin. Formulated with natural oils and vitamins, this cream can be customized for different skin concerns.",
            features: [
                "Rich, nourishing formula",
                "Natural oils and vitamins",
                "Customizable for different skin concerns",
                "Personalized packaging available",
                "Minimum order: 25 units"
            ],
            customization: "Choose your active ingredients, scent, and packaging design. Add your logo or brand name for a personalized touch."
        }
    ];
    productDetailsBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            const productCard = btn.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.font-bold.text-lg').textContent;
            const details = productDetails.find(p => p.name === productName) || {
                name: productName,
                price: productPrice,
                description: "This custom product can be tailored to your specific needs and preferences. Contact us for more information about customization options.",
                features: [
                    "High-quality ingredients",
                    "Customizable formulation",
                    "Personalized packaging available",
                    "Minimum order requirements apply"
                ],
                customization: "Choose your preferred ingredients, scent, and packaging design. Add your logo or brand name for a personalized touch."
            };
            modalContent.innerHTML = `
                <div class="flex flex-col md:flex-row">
                    <div class="md:w-1/2 mb-6 md:mb-0">
                        <div class="h-64 bg-secondary rounded-lg relative overflow-hidden">
                            ${productCard.querySelector('.h-64').innerHTML}
                        </div>
                    </div>
                    <div class="md:w-1/2 md:pl-8">
                        <h2 class="font-serif text-2xl font-bold mb-2">${details.name}</h2>
                        <div class="flex items-center mb-3">
                            <span class="text-yellow-500 mr-1">
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star"></i>
                                <i class="fas fa-star-half-alt"></i>
                            </span>
                            <span class="text-gray-600 text-sm">(42 reviews)</span>
                        </div>
                        <p class="text-2xl font-bold text-primary mb-4">${details.price}</p>
                        <p class="text-gray-700 mb-4">${details.description}</p>
                    </div>
                </div>
                <div class="mt-8 border-t pt-6">
                    <h3 class="font-serif text-xl font-bold mb-4">Product Features</h3>
                    <ul class="list-disc pl-5 mb-6 space-y-2">
                        ${details.features.map(feature => `<li class="text-gray-700">${feature}</li>`).join('')}
                    </ul>
                    <h3 class="font-serif text-xl font-bold mb-4">Customization Options</h3>
                    <p class="text-gray-700 mb-6">${details.customization}</p>
                    <div class="flex flex-wrap gap-4">
                        <a href="https://wa.me/1234567890" target="_blank" class="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-8 rounded-full transition-all flex items-center">
                            <i class="fab fa-whatsapp mr-2"></i> Order via WhatsApp
                        </a>
                        <a href="#contact" class="bg-primary hover:bg-opacity-90 text-white font-medium py-3 px-8 rounded-full transition-all" onclick="closeProductModal()">
                            Contact for Bulk Orders
                        </a>
                    </div>
                </div>
            `;
            productModal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });
    });
    if (closeModal && productModal) {
        closeModal.addEventListener('click', closeProductModal);
        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                closeProductModal();
            }
        });
    }
    function closeProductModal() {
        productModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    const successToast = document.getElementById('success-toast');
    if (contactForm && successToast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            successToast.classList.remove('hidden');
            successToast.classList.remove('translate-y-20', 'opacity-0');
            contactForm.reset();
            setTimeout(() => {
                successToast.classList.add('translate-y-20', 'opacity-0');
                setTimeout(() => {
                    successToast.classList.add('hidden');
                }, 300);
            }, 5000);
        });
    }
});
