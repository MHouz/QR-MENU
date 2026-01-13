const menuData = {
    starters: [
        {
            id: 's1',
            price: 60,
            img: 'https://loremflickr.com/300/300/springrolls,food',
            name: { en: 'Spring Rolls', fr: 'Nems', es: 'Rollitos de Primavera' },
            desc: {
                en: 'Crispy vegetable rolls served with sweet chili sauce.',
                fr: 'Rouleaux de légumes croustillants servis avec sauce chili douce.',
                es: 'Rollitos de verduras crujientes servidos con salsa de chile dulce.'
            }
        },
        {
            id: 's2',
            price: 80,
            img: 'https://loremflickr.com/300/300/tomyum,soup',
            name: { en: 'Tom Yum Soup', fr: 'Soupe Tom Yum', es: 'Sopa Tom Yum' },
            desc: {
                en: 'Spicy and sour soup with shrimp, lemongrass, and mushrooms.',
                fr: 'Soupe épicée et aigre aux crevettes, citronnelle et champignons.',
                es: 'Sopa picante y agria con camarones, limoncillo y champiñones.'
            }
        },
        {
            id: 's3',
            price: 55,
            img: 'https://loremflickr.com/300/300/dumplings,gyoza',
            name: { en: 'Gyoza', fr: 'Gyoza', es: 'Gyoza' },
            desc: {
                en: 'Pan-fried chicken and vegetable dumplings.',
                fr: 'Raviolis au poulet et légumes poêlés.',
                es: 'Empanadillas de pollo y verduras a la plancha.'
            }
        },
        {
            id: 's4',
            price: 70,
            img: 'https://loremflickr.com/300/300/satay,chicken',
            name: { en: 'Chicken Satay', fr: 'Satay de Poulet', es: 'Satay de Pollo' },
            desc: {
                en: 'Grilled chicken skewers with peanut sauce.',
                fr: 'Brochettes de poulet grillé avec sauce aux arachides.',
                es: 'Brochetas de pollo a la parrilla con salsa de maní.'
            }
        }
    ],
    sushi: [
        {
            id: 'su1',
            price: 75,
            img: 'https://loremflickr.com/300/300/sushi,california',
            name: { en: 'California Roll', fr: 'California Roll', es: 'Rollo California' },
            desc: {
                en: 'Crab, avocado, cucumber, topped with masago.',
                fr: 'Crabe, avocat, concombre, garni de masago.',
                es: 'Cangrejo, aguacate, pepino, cubierto con masago.'
            }
        },
        {
            id: 'su2',
            price: 110,
            img: 'https://loremflickr.com/300/300/sashimi,salmon',
            name: { en: 'Salmon Sashimi', fr: 'Sashimi Saumon', es: 'Sashimi de Salmón' },
            desc: {
                en: 'Slices of fresh, premium salmon.',
                fr: 'Tranches de saumon frais premium.',
                es: 'Rebanadas de salmón fresco premium.'
            }
        },
        {
            id: 'su3',
            price: 140,
            img: 'https://loremflickr.com/300/300/sushi,platter',
            name: { en: 'Dragon Roll', fr: 'Dragon Roll', es: 'Rollo Dragón' },
            desc: {
                en: 'Shrimp tempura, cucumber, topped with avocado and eel sauce.',
                fr: 'Tempura de crevettes, concombre, garni d\'avocat et sauce anguille.',
                es: 'Tempura de camarones, pepino, cubierto con aguacate y salsa de anguila.'
            }
        },
        {
            id: 'su4',
            price: 90,
            img: 'https://loremflickr.com/300/300/sushi,tuna',
            name: { en: 'Spicy Tuna Roll', fr: 'Roll Thon Épicé', es: 'Rollo de Atún Picante' },
            desc: {
                en: 'Fresh tuna with spicy mayo and cucumber.',
                fr: 'Thon frais avec mayonnaise épicée et concombre.',
                es: 'Atún fresco con mayonesa picante y pepino.'
            }
        }
    ],
    mains: [
        {
            id: 'm1',
            price: 95,
            img: 'https://loremflickr.com/300/300/padthai,noodles',
            name: { en: 'Pad Thai', fr: 'Pad Thaï', es: 'Pad Thai' },
            desc: {
                en: 'Stir-fried rice noodles with egg, tofu, bean sprouts, and peanuts.',
                fr: 'Nouilles de riz sautées aux œufs, tofu, germes de soja et cacahuètes.',
                es: 'Fideos de arroz salteados con huevo, tofu, brotes de soja y maní.'
            }
        },
        {
            id: 'm2',
            price: 130,
            img: 'https://loremflickr.com/300/300/greencurry,thaifood',
            name: { en: 'Green Curry', fr: 'Curry Vert', es: 'Curry Verde' },
            desc: {
                en: 'Thai green curry with chicken, bamboo shoots, and basil in coconut milk.',
                fr: 'Curry vert thaïlandais au poulet, pousses de bambou et basilic dans du lait de coco.',
                es: 'Curry verde tailandés con pollo, brotes de bambú y albahaca en leche de coco.'
            }
        },
        {
            id: 'm3',
            price: 120,
            img: 'https://loremflickr.com/300/300/ramen,beef',
            name: { en: 'Beef Ramen', fr: 'Ramen au Bœuf', es: 'Ramen de Res' },
            desc: {
                en: 'Rich broth with ramen noodles, tender beef, and soft-boiled egg.',
                fr: 'Bouillon riche avec nouilles ramen, bœuf tendre et œuf mollet.',
                es: 'Caldo rico con fideos ramen, carne tierna y huevo pasado por agua.'
            }
        },
        {
            id: 'm4',
            price: 110,
            img: 'https://loremflickr.com/300/300/stirfry,chicken',
            name: { en: 'Cashew Chicken', fr: 'Poulet aux Noix de Cajou', es: 'Pollo con Anacardos' },
            desc: {
                en: 'Stir-fried chicken with cashew nuts, vegetables, and dried chili.',
                fr: 'Poulet sauté avec noix de cajou, légumes et piment séché.',
                es: 'Pollo salteado con anacardos, verduras y chile seco.'
            }
        }
    ],
    drinks: [
        {
            id: 'd1',
            price: 45,
            img: 'https://loremflickr.com/300/300/thaitea,drink',
            name: { en: 'Thai Iced Tea', fr: 'Thé Glacé Thaï', es: 'Té Helado Tailandés' },
            desc: {
                en: 'Sweetened Thai tea with milk.',
                fr: 'Thé thaïlandais sucré au lait.',
                es: 'Té tailandés endulzado con leche.'
            }
        },
        {
            id: 'd2',
            price: 70,
            img: 'https://loremflickr.com/300/300/mojito,cocktail',
            name: { en: 'Mojito', fr: 'Mojito', es: 'Mojito' },
            desc: {
                en: 'Classic cocktail with rum, mint, lime, sugar, and soda water.',
                fr: 'Cocktail classique avec rhum, menthe, citron vert, sucre et eau gazeuse.',
                es: 'Cóctel clásico con ron, menta, lima, azúcar y agua con gas.'
            }
        },
        {
            id: 'd3',
            price: 40,
            img: 'https://loremflickr.com/300/300/lemonade,fresh',
            name: { en: 'Ginger Lemonade', fr: 'Limonade au Gingembre', es: 'Limonada de Jengibre' },
            desc: {
                en: 'Freshly squeezed lemon juice with a kick of ginger.',
                fr: 'Jus de citron fraîchement pressé avec une touche de gingembre.',
                es: 'Jugo de limón recién exprimido con un toque de jengibre.'
            }
        },
        {
            id: 'd4',
            price: 85,
            img: 'https://loremflickr.com/300/300/sake,japan',
            name: { en: 'Sake', fr: 'Saké', es: 'Sake' },
            desc: {
                en: 'Traditional Japanese rice wine.',
                fr: 'Vin de riz japonais traditionnel.',
                es: 'Vino de arroz japonés tradicional.'
            }
        }
    ],
    desserts: [
        {
            id: 'de1',
            price: 60,
            img: 'https://loremflickr.com/300/300/mango,stickyrice',
            name: { en: 'Mango Sticky Rice', fr: 'Riz Gluant Mangue', es: 'Arroz Pegajoso con Mango' },
            desc: {
                en: 'Sweet sticky rice served with fresh mango and coconut cream.',
                fr: 'Riz gluant sucré servi avec mangue fraîche et crème de coco.',
                es: 'Arroz pegajoso dulce servido con mango fresco y crema de coco.'
            }
        },
        {
            id: 'de2',
            price: 65,
            img: 'https://loremflickr.com/300/300/matcha,cake',
            name: { en: 'Matcha Cheesecake', fr: 'Cheesecake Matcha', es: 'Tarta de Queso Matcha' },
            desc: {
                en: 'Creamy cheesecake with authentic green tea flavor.',
                fr: 'Cheesecake crémeux au goût authentique de thé vert.',
                es: 'Tarta de queso cremosa con auténtico sabor a té verde.'
            }
        },
        {
            id: 'de3',
            price: 50,
            img: 'https://loremflickr.com/300/300/icecream,coconut',
            name: { en: 'Coconut Ice Cream', fr: 'Glace Coco', es: 'Helado de Coco' },
            desc: {
                en: 'Homemade coconut milk ice cream served in a shell.',
                fr: 'Glace au lait de coco maison servie dans une coque.',
                es: 'Helado de leche de coco casero servido en una cáscara.'
            }
        }
    ]
};

const translations = {
    en: {
        starters: "Starters",
        sushi: "Sushi",
        mains: "Main Dishes",
        drinks: "Drinks",
        desserts: "Desserts",
        currency: "MAD",
        footerText: "© 2024 D-Delice Thaï & Asian Restaurant. All rights reserved.",
        reviewBtn: "Review us on Google",
        shareBtn: "Share Menu"
    },
    fr: {
        starters: "Entrées",
        sushi: "Sushi",
        mains: "Plats Principaux",
        drinks: "Boissons",
        desserts: "Desserts",
        currency: "MAD",
        footerText: "© 2024 D-Delice Thaï & Asian Restaurant. Tous droits réservés.",
        reviewBtn: "Avis sur Google",
        shareBtn: "Partager le Menu"
    },
    es: {
        starters: "Entrantes",
        sushi: "Sushi",
        mains: "Platos Principales",
        drinks: "Bebidas",
        desserts: "Postres",
        currency: "MAD",
        footerText: "© 2024 D-Delice Thaï & Asian Restaurant. Todos los derechos reservados.",
        reviewBtn: "Opiniones en Google",
        shareBtn: "Compartir Menú"
    }
};

let currentLang = 'en';

function renderMenu() {
    // Update headers and static text
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Render Categories
    renderCategory('starters', menuData.starters);
    renderCategory('sushi', menuData.sushi);
    renderCategory('mains', menuData.mains);
    renderCategory('drinks', menuData.drinks);
    renderCategory('desserts', menuData.desserts);
}

function renderCategory(catId, items) {
    const container = document.getElementById(`${catId}-grid`);
    if (!container) return;

    container.innerHTML = items.map(item => `
        <div class="menu-card">
            <img src="${item.img}" alt="${item.name[currentLang]}" class="dish-image" loading="lazy">
            <div class="dish-info">
                <div class="dish-header">
                    <span class="dish-name">${item.name[currentLang]}</span>
                    <span class="dish-price">${item.price} <small>${translations[currentLang].currency}</small></span>
                </div>
                <p class="dish-desc">${item.desc[currentLang]}</p>
            </div>
        </div>
    `).join('');
}

function setLanguage(lang) {
    currentLang = lang;

    // Update Active Button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    renderMenu();
}

function shareMenu() {
    if (navigator.share) {
        navigator.share({
            title: 'D-Delice Menu',
            text: 'Check out the menu for D-Delice Thaï & Asian Restaurant!',
            url: window.location.href
        })
            .catch((error) => console.log('Error sharing', error));
    } else {
        // Fallback
        alert('Menu URL copied to clipboard!');
        navigator.clipboard.writeText(window.location.href);
    }
}

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
    // Event Listeners for Language
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', (e) => setLanguage(e.target.dataset.lang));
    });

    setLanguage('en');
});
