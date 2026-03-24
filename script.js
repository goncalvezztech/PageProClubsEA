// Dados das estatísticas por posição
const statsData = {
    Comandante: [
        { name: 'Agilidade', value: 90 },
        { name: 'Equilíbrio', value: 90 },
        { name: 'Reação', value: 90 },
        { name: 'controle de bola', value: 80 },
        { name: 'Frieza', value: 90 },
        { name: 'Visão', value: 94 },
        { name: 'Passe curto', value: 90 },
        { name: 'Lançamento', value: 94 },
        { name: 'Curva', value: 80 },
        { name: 'Interceptação', value: 90 },
        { name: 'Cabeceio', value: 80 },
        { name: 'Noção def.', value: 90 },
        { name: 'Div. em pé', value: 92 },
        { name: 'Carrinho', value: 75 },
        { name: 'Aceleração', value: 88 },
        { name: 'Pique', value: 88 },
        { name: 'Impulsão', value: 91 },
        { name: 'Força', value: 92 },
        { name: 'Fôlego', value: 80 },
        { name: 'Combatividade', value: 92 }
    ],
    Maestro: [
        { name: 'Agilidade', value: 90 },
        { name: 'Equilíbrio', value: 90 },
        { name: 'Reação', value: 90 },
        { name: 'controle de bola', value: 90 },
        { name: 'Frieza', value: 90 },
        { name: 'Pos. ataque', value: 80 },
        { name: 'Finalização', value: 82 },
        { name: 'F. de Chute', value: 82 },
        { name: 'Ch. de Longe', value: 80 },
        { name: 'Visão', value: 96 },
        { name: 'Passe curto', value: 90 },
        { name: 'Lançamento', value: 96 },
        { name: 'Curva', value: 88 },
        { name: 'Interceptação', value: 85 },
        { name: 'Noção def.', value: 85},
        { name: 'Div. em pé', value: 85 },
        { name: 'Aceleração', value: 87 },
        { name: 'Pique', value: 87 },
        { name: 'Impulsão', value: 85 },
        { name: 'Força', value: 85 },
        { name: 'Fôlego', value: 80 },
        { name: 'Combatividade', value: 85 }
    ],
    Chefia: [
        { name: 'Agilidade', value: 90 },
        { name: 'Equilíbrio', value: 90 },
        { name: 'Reação', value: 90 },
        { name: 'controle de bola', value: 80 },
        { name: 'Frieza', value: 90 },
        { name: 'Visão', value: 85 },
        { name: 'Passe curto', value: 85 },
        { name: 'Lançamento', value: 85 },
        { name: 'Curva', value: 54 },
        { name: 'Interceptação', value: 96 },
        { name: 'Cabeceio', value: 89 },
        { name: 'Noção def.', value: 92 },
        { name: 'Div. em pé', value: 96 },
        { name: 'Carrinho', value: 75 },
        { name: 'Aceleração', value: 87 },
        { name: 'Pique', value: 90 },
        { name: 'Impulsão', value: 99 },
        { name: 'Força', value: 99 },
        { name: 'Fôlego', value: 80 },
        { name: 'Combatividade', value: 99 }
    ]
};
// Função para mudar a posição e atualizar as estatísticas
function mudarPosicao(posicao, button) {
    // Atualizar botões ativos
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    // Atualizar estatísticas
    const statsContainer = document.getElementById('stats-container');
    const stats = statsData[posicao];

    // Animação de fade out
    statsContainer.style.opacity = '0';
    statsContainer.style.transform = 'translateY(20px)';

    setTimeout(() => {
        statsContainer.innerHTML = '';

        stats.forEach((stat, index) => {
            const statCard = document.createElement('div');
            statCard.className = 'stat-card';
            statCard.style.animationDelay = `${index * 0.1}s`;

            statCard.innerHTML = `
                <div class="stat-name">${stat.name}</div>
                <div class="stat-value">${stat.value}</div>
                <div class="stat-bar">
                    <div class="stat-fill" style="width: 0%;" data-width="${stat.value}%"></div>
                </div>
            `;

            statsContainer.appendChild(statCard);
        });

        // Animação de fade in
        statsContainer.style.opacity = '1';
        statsContainer.style.transform = 'translateY(0)';

        // Animar as barras de progresso
        setTimeout(() => {
            const fills = document.querySelectorAll('.stat-fill');
            fills.forEach(fill => {
                const targetWidth = fill.getAttribute('data-width');
                fill.style.width = targetWidth;
            });
        }, 100);
    }, 300);
}

// Smooth scroll para os links de navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Efeito de parallax no hero
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 600);
    }
});

// Animação de entrada dos elementos ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observar seções para animação
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });

    // Carregar estatísticas iniciais (Volante)
    const initialButton = document.querySelector('.tab-btn.active');
    if (initialButton) {
        mudarPosicao('Comandante', initialButton);
    }
});

// Efeito de hover nos cards
document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.stat-card, .trophy-card');
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    });
});

// Navbar transparente ao scroll
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.95)';
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// Função para adicionar animação aos números
function animateValue(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Animar valores quando a seção estiver visível
const statsSection = document.getElementById('stats');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statValues = entry.target.querySelectorAll('.stat-value');
                statValues.forEach(stat => {
                    const finalValue = parseInt(stat.textContent);
                    stat.textContent = '0';
                    animateValue(stat, 0, finalValue, 1000);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statsObserver.observe(statsSection);
}