/* =========================================
   CARRINHO
   ========================================= */
const cartBtn   = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total-price');

// Carrinho persiste entre páginas
let cart = JSON.parse(localStorage.getItem('carrinho')) || [];

function updateCart() {
    cartItems.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="cart-empty">Seu carrinho está vazio.</li>';
    } else {
        cart.forEach((item, index) => {
            const li = document.createElement('li');
            li.className = 'cart-item';
            li.innerHTML = `
                <span>${item.name}</span>
                <span>
                    ${item.price}
                    <button class="remove" data-index="${index}" title="Remover">&times;</button>
                </span>
            `;
            cartItems.appendChild(li);
            total += item.value;
        });
    }

    cartCount.textContent = cart.length;
    cartTotal.textContent = 'R$ ' + total.toLocaleString('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // Botões de remover
    document.querySelectorAll('.remove').forEach(btn => {
        btn.addEventListener('click', () => {
            const index = Number(btn.dataset.index);
            cart.splice(index, 1);
            updateCart();
        });
    });

    // Salva no navegador
    localStorage.setItem('carrinho', JSON.stringify(cart));
}

// Abrir carrinho
if (cartBtn) {
    cartBtn.addEventListener('click', (e) => {
        e.preventDefault();
        cartModal.style.display = 'flex';
    });
}

// Fechar carrinho
if (closeCart) {
    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
}

// Fechar clicando no fundo
if (cartModal) {
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) cartModal.style.display = 'none';
    });
}

// Botões "Adicionar"
document.querySelectorAll('.btn-secondary').forEach((btn) => {
    btn.addEventListener('click', () => {
        const card  = btn.closest('.product-card');
        const name  = card.querySelector('h3').textContent;
        const price = card.querySelector('.price').textContent;
        const value = Number(price.replace(/\D/g, '')) / 100;

        cart.push({ name, price, value });
        updateCart();
        cartModal.style.display = 'flex';
    });
});

// Atualiza contador ao carregar a página
updateCart();

/* =========================================
   CURSOR QUE SEGUE O MOUSE
   ========================================= */
(function initCursor() {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;

    if (window.matchMedia('(hover: none)').matches) {
        cursor.style.display = 'none';
        return;
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let curX = mouseX;
    let curY = mouseY;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        curX += (mouseX - curX) * 0.15;
        curY += (mouseY - curY) * 0.15;
        cursor.style.left = curX + 'px';
        cursor.style.top  = curY + 'px';
        requestAnimationFrame(animate);
    }
    animate();

    const hoverTargets = 'a, button, .product-card, .btn-primary, .btn-secondary';
    document.querySelectorAll(hoverTargets).forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
            cursor.style.opacity = '0.7';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.opacity = '0.45';
        });
    });
})();

/* =========================================
   TABS LOGIN / CADASTRO
   ========================================= */
const tabs = document.querySelectorAll('.conta-tabs .tab');

if (tabs.length) {
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.conta-tabs .tab').forEach(t => t.classList.remove('ativo'));
            document.querySelectorAll('.conta-forms form').forEach(f => f.classList.remove('ativo'));

            tab.classList.add('ativo');
            document.getElementById('form-' + tab.dataset.tab).classList.add('ativo');
        });
    });
}