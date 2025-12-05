/**
 * ELITE FITNESS - ACADEMIA
 * Script Principal
 */

document.addEventListener('DOMContentLoaded', initPage);

/**
 * Inicializa todas as interações da página após o carregamento do DOM.
 * @returns {void} Não retorna valor; apenas registra listeners e efeitos.
 */
function initPage() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    initMobileMenu(navToggle, navMenu);

    enableSmoothScroll('a[href^="#"]', '.header');
    initFaqAccordion('.faq-item', '.faq-question');
    applyHeaderShadow(document.getElementById('header'));
    registerIntersectionAnimations('.servico-card, .destaque-card, .beneficio-card, .depoimento-card, .faq-item, .feature');
    setupDefaultWhatsAppMessage('Olá! Quero agendar minha aula experimental grátis.');
    setupMapPlaceholder('.mapa-placeholder', 'Av+Fitness+1000+Centro+São+Paulo+SP');
}

/**
 * Configura o menu mobile para alternar o estado de aberto e fechado.
 * @param {HTMLElement|null} navToggle Botão que controla a abertura do menu.
 * @param {HTMLElement|null} navMenu Container da navegação que deve ser exibido ou ocultado.
 * @returns {void} Não retorna valor; apenas aplica listeners no menu mobile.
 */
function initMobileMenu(navToggle, navMenu) {
    if (!navToggle || !navMenu) {
        return;
    }

    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/**
 * Ativa o scroll suave para links âncora, compensando a altura do cabeçalho fixo.
 * @param {string} linkSelector Seletor CSS para os links de navegação.
 * @param {string} headerSelector Seletor CSS do cabeçalho usado para calcular o deslocamento.
 * @returns {void} Não retorna valor; registra os listeners de scroll suave.
 */
function enableSmoothScroll(linkSelector, headerSelector) {
    document.querySelectorAll(linkSelector).forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const header = document.querySelector(headerSelector);
                    const headerHeight = header ? header.offsetHeight : 0;
                    window.scrollTo({ top: target.offsetTop - headerHeight, behavior: 'smooth' });
                }
            }
        });
    });
}

/**
 * Configura o acordeão da seção de FAQ para abrir apenas um item por vez.
 * @param {string} itemSelector Seletor CSS dos itens do FAQ.
 * @param {string} triggerSelector Seletor do gatilho dentro do item que dispara a abertura.
 * @returns {void} Não retorna valor; apenas aplica listeners no FAQ.
 */
function initFaqAccordion(itemSelector, triggerSelector) {
    document.querySelectorAll(itemSelector).forEach(item => {
        const question = item.querySelector(triggerSelector);
        if (!question) {
            return;
        }

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            document.querySelectorAll(itemSelector).forEach(i => i.classList.remove('active'));
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/**
 * Aplica uma sombra sutil ao cabeçalho quando a página é rolada.
 * @param {HTMLElement|null} header Elemento do cabeçalho que receberá o efeito.
 * @returns {void} Não retorna valor; adiciona o listener de scroll.
 */
function applyHeaderShadow(header) {
    if (!header) {
        return;
    }

    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.pageYOffset > 100
            ? '0 4px 20px rgba(255, 45, 45, 0.3)'
            : '0 4px 20px rgba(255, 45, 45, 0.2)';
    });
}

/**
 * Observa elementos na viewport para aplicar animações de entrada com fade/translate.
 * @param {string} selector Seletor CSS dos elementos que devem ser animados.
 * @returns {void} Não retorna valor; registra observadores e listeners de animação.
 */
function registerIntersectionAnimations(selector) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(selector).forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    document.addEventListener('scroll', () => {
        document.querySelectorAll('.in-view').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    });

    setTimeout(() => window.dispatchEvent(new Event('scroll')), 100);
}

/**
 * Garante que os links de WhatsApp incluam uma mensagem padrão quando não houver texto definido.
 * @param {string} defaultMessage Mensagem a ser anexada na URL do WhatsApp.
 * @returns {void} Não retorna valor; apenas atualiza os atributos href.
 */
function setupDefaultWhatsAppMessage(defaultMessage) {
    const encodedMessage = encodeURIComponent(defaultMessage);
    document.querySelectorAll('a[href*="wa.me"]').forEach(link => {
        const href = link.getAttribute('href') || '';
        if (!href.includes('text=')) {
            link.setAttribute('href', `${href}?text=${encodedMessage}`);
        }
    });
}

/**
 * Abre a pesquisa do Google Maps com o endereço da academia ao clicar no placeholder do mapa.
 * @param {string} placeholderSelector Seletor CSS do elemento que simula o mapa.
 * @param {string} mapQuery Query string usada na requisição do Maps.
 * @returns {void} Não retorna valor; registra o listener de clique.
 */
function setupMapPlaceholder(placeholderSelector, mapQuery) {
    const mapa = document.querySelector(placeholderSelector);
    if (!mapa) {
        return;
    }

    mapa.addEventListener('click', () => {
        window.open(`https://www.google.com/maps/search/?api=1&query=${mapQuery}`, '_blank');
    });
}
