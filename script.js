/* ===========================
   JS: SOUL ELEVEN — SISTEMA COMPLETO
   =========================== */

const CONFIG = {
    whatsappNumber: "5511991935863",
    whatsappMessage: "Quero garantir meu desconto de 10% na minha primeira compra",
    animation: { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
};

// Estado global simples
let CURRENT_USER = { name: "", email: "" };
let CART = [];

// ===========================
// INIT PRINCIPAL
// ===========================
document.addEventListener("DOMContentLoaded", () => {

    initSmoothScroll();
    initScrollAnimations();
    initInstagramGallery();
    initNewsletter();
    initHeaderEffects();
    initMobileMenu();

    initAuthPopup();        // POPUP LOGIN/CADASTRO
    initCartSystem();       // SACOLA LATERAL
    initProfileSidebar();   // PERFIL DO USUÁRIO
    initCartButtons();      // BOTÕES “ADICIONAR À SACOLA”

    initResponsiveMenuOffset();

    console.log("⚡ Soul Eleven — JavaScript carregado com sucesso!");
});
// ===========================
// SMOOTH SCROLL
// ===========================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", e => {
            const id = link.getAttribute("href");
            const target = document.querySelector(id);
            if (!target) return;

            e.preventDefault();

            const header = document.querySelector(".site-header")?.offsetHeight || 0;
            const top = target.getBoundingClientRect().top + window.scrollY - header;

            window.scrollTo({ top, behavior: "smooth" });
            closeMobileMenu();
        });
    });
}

// ===========================
// ANIMAÇÕES AO ROLAR
// ===========================
function initScrollAnimations() {
    const sections = document.querySelectorAll(".section");
    if (!sections.length) return;

    if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add("in-view");
            });
        }, CONFIG.animation);

        sections.forEach(sec => io.observe(sec));
    } else {
        // fallback
        const check = () => {
            sections.forEach(sec => {
                const rect = sec.getBoundingClientRect();
                if (rect.top < window.innerHeight * 0.85) sec.classList.add("in-view");
            });
        };
        window.addEventListener("scroll", check);
        check();
    }
}

// ===========================
// INSTAGRAM SCROLLER
// ===========================
function initInstagramGallery() {
    const scrollContainer = document.querySelector(".insta-scroll");
    const btnLeft = document.querySelector(".insta-nav.left");
    const btnRight = document.querySelector(".insta-nav.right");

    if (!scrollContainer) return;

    const STEP = 300;

    btnLeft?.addEventListener("click", () =>
        scrollContainer.scrollBy({ left: -STEP, behavior: "smooth" })
    );

    btnRight?.addEventListener("click", () =>
        scrollContainer.scrollBy({ left: STEP, behavior: "smooth" })
    );

    // Scroll via roda do mouse
    scrollContainer.addEventListener("wheel", e => {
        if (Math.abs(e.deltaX) > 0 || e.shiftKey) return;
        e.preventDefault();
        scrollContainer.scrollBy({ left: e.deltaY * 2, behavior: "smooth" });
    }, { passive: false });

    // Arrastar com mouse (desktop)
    let isDragging = false, startX = 0, scrollLeft = 0;

    scrollContainer.addEventListener("mousedown", e => {
        isDragging = true;
        startX = e.pageX - scrollContainer.offsetLeft;
        scrollLeft = scrollContainer.scrollLeft;
        scrollContainer.style.cursor = "grabbing";
    });

    window.addEventListener("mouseup", () => {
        isDragging = false;
        scrollContainer.style.cursor = "grab";
    });

    scrollContainer.addEventListener("mousemove", e => {
        if (!isDragging) return;
        e.preventDefault();
        const x = e.pageX - scrollContainer.offsetLeft;
        scrollContainer.scrollLeft = scrollLeft - (x - startX) * 2;
    });

    // Arrastar no mobile
    scrollContainer.addEventListener("touchstart", e => {
        startX = e.touches[0].clientX;
        scrollLeft = scrollContainer.scrollLeft;
    });

    scrollContainer.addEventListener("touchmove", e => {
        const x = e.touches[0].clientX;
        scrollContainer.scrollLeft = scrollLeft - (x - startX) * 2;
    });
}
// ===========================
// NEWSLETTER
// ===========================
function initNewsletter() {
    const form = document.getElementById("newsletter-form");
    const input = document.getElementById("email-input");
    const msg = document.getElementById("newsletter-msg");

    if (!form) return;

    form.addEventListener("submit", e => {
        e.preventDefault();

        const value = input.value.trim();
        if (!value) {
            showMsg("Por favor, insira seu e-mail ou WhatsApp.", "error");
            return;
        }

        const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent("Cadastro newsletter: " + value)}`;
        window.open(url, "_blank");

        showMsg("🎉 Cadastro iniciado! Complete pelo WhatsApp.", "success");
        input.value = "";
    });

    function showMsg(text, type) {
        if (!msg) return;
        msg.textContent = text;
        msg.style.color = type === "error" ? "#e74c3c" : "#27ae60";
        msg.style.opacity = "1";
        setTimeout(() => msg.style.opacity = "0", 5000);
    }
}

// ===========================
// HEADER EFFECTS
// ===========================
function initHeaderEffects() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let last = 0;

    window.addEventListener("scroll", () => {
        const y = window.scrollY;
        header.style.transform = y > last && y > 100
            ? "translateY(-100%)"
            : "translateY(0)";
        last = y;
    }, { passive: true });
}

// ===========================
// MOBILE MENU
// ===========================
function initMobileMenu() {
    const nav = document.querySelector(".nav");
    const header = document.querySelector(".header-grid");

    if (!nav || !header) return;

    const btn = document.createElement("button");
    btn.className = "mobile-menu-btn";
    btn.innerHTML = `<i class="fas fa-bars"></i>`;
    btn.setAttribute("aria-label", "Abrir menu");
    header.appendChild(btn);

    btn.addEventListener("click", () => {
        nav.classList.toggle("active");

        const open = nav.classList.contains("active");
        btn.innerHTML = open
            ? `<i class="fas fa-times"></i>`
            : `<i class="fas fa-bars"></i>`;
        btn.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });
}

function closeMobileMenu() {
    const nav = document.querySelector(".nav");
    const btn = document.querySelector(".mobile-menu-btn");
    if (!nav || !btn) return;

    if (nav.classList.contains("active")) {
        nav.classList.remove("active");
        btn.innerHTML = `<i class="fas fa-bars"></i>`;
        btn.setAttribute("aria-label", "Abrir menu");
    }
}

// ===========================
// POPUP DE AUTENTICAÇÃO
// ===========================
function initAuthPopup() {
    const overlay = document.getElementById("popupOverlay");
    if (!overlay) return;

    const closeBtn = document.getElementById("popupClose");
    const tabs = overlay.querySelectorAll(".auth-tab");
    const panels = overlay.querySelectorAll(".auth-panel");
    const signupForm = document.getElementById("signupForm");
    const loginForm = document.getElementById("loginForm");
    const resetForm = document.getElementById("resetForm");

    overlay.classList.add("active"); // Abre automaticamente ao entrar

    function openOverlay() {
        overlay.classList.add("active");
    }

    function closeOverlay() {
        overlay.classList.remove("active");
    }

    // Fechar no X
    closeBtn?.addEventListener("click", closeOverlay);

    // Fechar clicando fora
    overlay.addEventListener("click", e => {
        if (!e.target.closest(".popup-card")) {
            closeOverlay();
        }
    });

    // Trocar abas
    function setActiveTab(tabName) {
        tabs.forEach(tab => {
            const active = tab.dataset.authTab === tabName;
            tab.classList.toggle("active", active);
            tab.setAttribute("aria-selected", active);
        });

        panels.forEach(panel => {
            const show = panel.dataset.authPanel === tabName;
            panel.classList.toggle("auth-panel-active", show);
        });
    }

    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            setActiveTab(tab.dataset.authTab);
        });
    });

    overlay.querySelectorAll("[data-auth-tab-trigger]").forEach(btn => {
        btn.addEventListener("click", () => {
            setActiveTab(btn.dataset.authTabTrigger);
        });
    });
    // ===========================
    // SUBMIT: Criar conta
    // ===========================
    signupForm?.addEventListener("submit", e => {
        e.preventDefault();

        const nome = document.getElementById("signupNome")?.value.trim() || "";
        const email = document.getElementById("signupEmail")?.value.trim() || "";
        const whatsapp = document.getElementById("signupWhatsapp")?.value.trim() || "";
        const optInGroup = document.getElementById("vipWhatsappOptIn")?.checked;

        CURRENT_USER.name = nome || "Cliente Soul Eleven";
        CURRENT_USER.email = email || "";

        syncUserToProfileUI();

        let msg = `${CONFIG.whatsappMessage}\n\n👤 Nome: ${nome}\n📧 Email: ${email}\n📱 WhatsApp: ${whatsapp}`;
        if (optInGroup) msg += `\n✨ Desejo entrar para o grupo VIP de ofertas no WhatsApp.`;

        const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");

        alert("Cadastro enviado! Complete pelo WhatsApp ✅");
        closeOverlay();
    });

    // ===========================
    // SUBMIT: Login simples (simulação)
    // ===========================
    loginForm?.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("loginEmail")?.value.trim() || "";
        const nameGuess = email ? email.split("@")[0] : "Cliente Soul Eleven";

        CURRENT_USER.name = nameGuess;
        CURRENT_USER.email = email;

        syncUserToProfileUI();
        alert("Login realizado com sucesso (simulação)!");
        closeOverlay();
    });

    // ===========================
    // SUBMIT: Recuperar senha
    // ===========================
    resetForm?.addEventListener("submit", e => {
        e.preventDefault();

        const email = document.getElementById("resetEmail")?.value.trim();
        if (!email) {
            alert("Por favor, preencha o e-mail cadastrado.");
            return;
        }

        const msg = `Pedido de recuperação de senha para o e-mail: ${email}`;
        const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;

        window.open(url, "_blank");

        alert("Enviamos um código de redefinição para o seu e-mail (simulação).");
        setActiveTab("login");
    });

    // ===========================
    // Função interna: atualizar UI do perfil e header
    // ===========================
    function syncUserToProfileUI() {
        const thumb = document.getElementById("headerProfileThumb");

        if (thumb && CURRENT_USER.name) {
            const initials = CURRENT_USER.name
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map(p => p[0]?.toUpperCase() || "")
                .join("");

            thumb.innerHTML = `<span>${initials || "SE"}</span>`;
        }

        const nameInput = document.getElementById("profileNameInput");
        const emailInput = document.getElementById("profileEmailInput");

        if (nameInput && !nameInput.value) nameInput.value = CURRENT_USER.name;
        if (emailInput && !emailInput.value) emailInput.value = CURRENT_USER.email;
    }
}
// ===========================
// SISTEMA DA SACOLA (CARRINHO LATERAL)
// ===========================
function initCartSystem() {
    const cartSidebar = document.getElementById("cartSidebar");
    const openCartButton = document.getElementById("openCartButton");
    const closeCartBtns = cartSidebar?.querySelectorAll("[data-close-cart]") || [];

    if (!cartSidebar || !openCartButton) return;

    function openCart() {
        cartSidebar.classList.add("active");
    }

    function closeCart() {
        cartSidebar.classList.remove("active");
    }

    openCartButton.addEventListener("click", e => {
        e.preventDefault(); // impede ir para outra página
        openCart();
    });

    closeCartBtns.forEach(btn => btn.addEventListener("click", closeCart));

    const checkoutBtn = document.getElementById("checkoutButton");
    checkoutBtn?.addEventListener("click", () => {
        if (!CART.length) {
            alert("Sua sacola ainda está vazia.");
            return;
        }

        // (backend futuro)
        // window.location.href = '/checkout';
        // ---------------------------------------------------
        // Deixado pronto conforme você pediu:
        // window.location.href = 'backend/sacola'; 
        // ---------------------------------------------------

        const msg = buildCartWhatsappMessage();
        const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank");
    });

    updateCartUI();
}

// ===========================
// MENSAGEM DO WHATSAPP COM A SACOLA
// ===========================
function buildCartWhatsappMessage() {
    let msg = "Olá! Gostaria de finalizar minha compra na Soul Eleven 🛍️\n\nItens:\n";
    let subtotal = 0;

    CART.forEach(item => {
        const totalItem = item.price * item.qty;
        subtotal += totalItem;

        msg += `• ${item.name} — ${item.qty}x R$ ${item.price.toFixed(2).replace(".", ",")} (total R$ ${totalItem.toFixed(2).replace(".", ",")})\n`;
    });

    const discount = subtotal * 0.10;
    const finalTotal = subtotal - discount;

    msg += `\nSubtotal: R$ ${subtotal.toFixed(2).replace(".", ",")}`;
    msg += `\nDesconto (primeira compra): - R$ ${discount.toFixed(2).replace(".", ",")}`;
    msg += `\nTotal: R$ ${finalTotal.toFixed(2).replace(".", ",")}\n\n`;
    msg += `Forma de pagamento desejada: (Pix / Cartão / Boleto)\n`;

    return msg;
}

// ===========================
// BOTÕES DE "ADICIONAR À SACOLA"
// ===========================
function initCartButtons() {
    const buttons = document.querySelectorAll(".btn-add-cart");
    if (!buttons.length) return;

    buttons.forEach(btn => {
        btn.addEventListener("click", e => {
            e.preventDefault();

            const card = btn.closest(".product-card");
            if (!card) return;

            const id = card.dataset.productId;
            const name = card.dataset.productName;
            const price = Number(card.dataset.productPrice || 0);

            if (!id || !name || !price) {
                console.warn("Produto incompleto.");
                return;
            }

            addItemToCart({ id, name, price });

            btn.classList.add("added-feedback");
            setTimeout(() => btn.classList.remove("added-feedback"), 300);
        });
    });
}

function addItemToCart(product) {
    const existing = CART.find(item => item.id === product.id);

    if (existing) {
        existing.qty += 1;
    } else {
        CART.push({ ...product, qty: 1 });
    }

    updateCartUI();
}

// ===========================
// ATUALIZAR INTERFACE DO CARRINHO
// ===========================
function updateCartUI() {
    const list = document.getElementById("cartItemsList");
    const emptyState = document.getElementById("cartEmptyState");
    const subtotalEl = document.getElementById("cartSubtotal");
    const discountRow = document.getElementById("firstPurchaseDiscountRow");
    const discountValEl = document.getElementById("firstPurchaseDiscountValue");
    const totalEl = document.getElementById("cartTotal");
    const countEl = document.getElementById("cartCount");

    if (!list || !subtotalEl || !discountRow || !discountValEl || !totalEl || !countEl) return;

    list.innerHTML = "";

    if (!CART.length) {
        emptyState?.classList.remove("hidden");
        emptyState?.classList.add("visible");
    } else {
        emptyState?.classList.add("hidden");
    }

    let subtotal = 0;
    let totalQty = 0;

    CART.forEach(item => {
        subtotal += item.price * item.qty;
        totalQty += item.qty;

        const li = document.createElement("li");
        li.className = "cart-item";
        li.innerHTML = `
            <div class="cart-item-info">
                <span class="cart-item-name">${item.name}</span>
                <span class="cart-item-meta">${item.qty}x</span>
            </div>
            <div class="cart-item-actions">
                <span class="cart-item-price">R$ ${item.price.toFixed(2).replace(".", ",")}</span>
                <button class="cart-item-remove" type="button">Remover</button>
            </div>
        `;

        li.querySelector(".cart-item-remove").addEventListener("click", () => {
            removeItemFromCart(item.id);
        });

        list.appendChild(li);
    });

    const discount = CART.length ? subtotal * 0.10 : 0;
    const total = subtotal - discount;

    subtotalEl.textContent = `R$ ${subtotal.toFixed(2).replace(".", ",")}`;
    discountValEl.textContent = `- R$ ${discount.toFixed(2).replace(".", ",")}`;
    totalEl.textContent = `R$ ${total.toFixed(2).replace(".", ",")}`;
    countEl.textContent = String(totalQty);

    discountRow.style.display = discount > 0 ? "flex" : "none";
}

function removeItemFromCart(id) {
    CART = CART.filter(item => item.id !== id);
    updateCartUI();
}
// ===========================
// PERFIL LATERAL
// ===========================
function initProfileSidebar() {
    const sidebar = document.getElementById("profileSidebar");
    const openBtn = document.getElementById("openProfileButton");
    const closeBtns = sidebar?.querySelectorAll("[data-close-profile]") || [];

    const avatarInput = document.getElementById("profileAvatarInput");
    const avatarPreview = document.getElementById("profileAvatarPreview");
    const nameInput = document.getElementById("profileNameInput");
    const emailInput = document.getElementById("profileEmailInput");
    const saveBtn = document.getElementById("saveProfileButton");

    if (!sidebar || !openBtn) return;

    function openProfile() {
        sidebar.classList.add("active");
    }

    function closeProfile() {
        sidebar.classList.remove("active");
    }

    openBtn.addEventListener("click", openProfile);
    closeBtns.forEach(btn => btn.addEventListener("click", closeProfile));

    // ===========================
    // ALTERAÇÃO DE FOTO
    // ===========================
    avatarInput?.addEventListener("change", e => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = () => {
            avatarPreview.style.backgroundImage = `url(${reader.result})`;
            avatarPreview.textContent = "";
        };
        reader.readAsDataURL(file);
    });

    // ===========================
    // SALVAR PERFIL
    // ===========================
    saveBtn?.addEventListener("click", () => {
        const newName = nameInput?.value.trim() || CURRENT_USER.name;
        const newEmail = emailInput?.value.trim() || CURRENT_USER.email;

        CURRENT_USER.name = newName;
        CURRENT_USER.email = newEmail;

        // Atualiza mini-avatar do header
        const thumb = document.getElementById("headerProfileThumb");
        if (thumb) {
            const initials = CURRENT_USER.name
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map(p => p[0]?.toUpperCase() || "")
                .join("");

            thumb.innerHTML = `<span>${initials || "SE"}</span>`;
        }

        alert("Perfil atualizado com sucesso! ✔️");
        closeProfile();
    });
}


// ===========================
// MOBILE MENU OFFSET FIX
// (ajuste do botão no header)
// ===========================
function initResponsiveMenuOffset() {
    const btn = document.querySelector(".mobile-menu-btn");
    const logo = document.querySelector(".logo-img");

    if (!btn || !logo) return;

    function updateMenuPosition() {
        const offset = logo.getBoundingClientRect().left;
        btn.style.marginLeft = offset + "px";
    }

    updateMenuPosition();
    window.addEventListener("resize", updateMenuPosition);
}
