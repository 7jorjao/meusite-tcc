// JavaScript Personalizado para o Site Corpo Livre - Versão Bootstrap

// Aguarda o carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // Inicializa todas as funcionalidades
    initializeApp();
    
    function initializeApp() {
        initScrollAnimations();
        initTypingEffect();
        initParallaxEffect();
        initSmoothScroll();
        initCardEffects();
        initButtonEffects();
        initCounterAnimation();
        initThemeToggle();
        initFormValidation();
        initLazyLoading();
        initHeaderScroll();
        initFloatingParticles();
        initBootstrapComponents();
        initPageSpecificFeatures();
        
        console.log('🎉 Site Corpo Livre carregado com Bootstrap!');
    }

    // ===== FUNCIONALIDADES BOOTSTRAP =====
    
    function initBootstrapComponents() {
        // Inicializa tooltips do Bootstrap
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function (tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });

        // Inicializa popovers do Bootstrap
        const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
        popoverTriggerList.map(function (popoverTriggerEl) {
            return new bootstrap.Popover(popoverTriggerEl);
        });

        // Melhora a navegação mobile
        const navbarToggler = document.querySelector('.navbar-toggler');
        if (navbarToggler) {
            navbarToggler.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        }
    }

    // ===== FUNCIONALIDADES ESPECÍFICAS POR PÁGINA =====
    
    function initPageSpecificFeatures() {
        const currentPage = getCurrentPage();
        
        switch(currentPage) {
            case 'paginainicial':
                initHomePage();
                break;
            case 'noticias':
                initNewsPage();
                break;
            case 'emagrecimento':
                initNutritionPage();
                break;
            case 'entraremcontato':
                initContactPage();
                break;
            case 'suporte':
                initSupportPage();
                break;
            case 'conscientizacao':
                initAwarenessPage();
                break;
        }
    }

    function getCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop().split('.')[0];
        return filename || 'paginainicial';
    }

    // ===== PÁGINA INICIAL =====
    
    function initHomePage() {
        // Botão Explore
        window.exploreContent = function() {
            showNotification('Explorando conteúdo...', 'info');
            
            // Animação de scroll suave para as features
            const featuresSection = document.querySelector('.row.g-4');
            if (featuresSection) {
                featuresSection.scrollIntoView({ 
                    behavior: 'smooth', 
                    block: 'start' 
                });
            }
            
            // Adiciona efeito de destaque nas features
            setTimeout(() => {
                const featureCards = document.querySelectorAll('.feature-card');
                featureCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.style.transform = 'scale(1.05)';
                        setTimeout(() => {
                            card.style.transform = 'scale(1)';
                        }, 300);
                    }, index * 200);
                });
            }, 500);
        };

        // Botão Participar da Comunidade
        window.joinCommunity = function() {
            showModal('Junte-se à Comunidade', 
                'Obrigado pelo interesse! Em breve teremos uma comunidade online ativa. Por enquanto, siga-nos nas redes sociais para ficar por dentro das novidades.',
                'success'
            );
        };

        // Botão Saiba Mais
        window.learnMore = function() {
            window.location.href = 'conscientizacao.html';
        };
    }

    // ===== PÁGINA DE NOTÍCIAS =====
    
    function initNewsPage() {
        // Filtros de notícias
        const filterButtons = document.querySelectorAll('input[name="newsFilter"]');
        filterButtons.forEach(button => {
            button.addEventListener('change', function() {
                filterNews(this.id);
            });
        });

        // Botão Carregar Mais
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        if (loadMoreBtn) {
            loadMoreBtn.addEventListener('click', loadMoreNews);
        }

        // Função para ler notícias
        window.readNews = function(newsId) {
            showNotification('Carregando notícia...', 'info');
            
            // Simula carregamento da notícia
            setTimeout(() => {
                showModal('Notícia Completa', 
                    `Esta é a versão completa da notícia sobre ${newsId}. Em uma implementação real, aqui seria carregado o conteúdo completo da notícia.`,
                    'info'
                );
            }, 1000);
        };
    }

    function filterNews(filter) {
        const newsCards = document.querySelectorAll('.news-card');
        
        showNotification(`Filtrando por: ${filter}`, 'info');
        
        newsCards.forEach(card => {
            card.style.opacity = '0.5';
            setTimeout(() => {
                card.style.opacity = '1';
            }, 300);
        });
    }

    function loadMoreNews() {
        const loadMoreBtn = document.getElementById('loadMoreBtn');
        const originalText = loadMoreBtn.innerHTML;
        
        loadMoreBtn.innerHTML = '<i class="bi bi-arrow-repeat spinner-border spinner-border-sm me-2"></i>Carregando...';
        loadMoreBtn.disabled = true;
        
        setTimeout(() => {
            showNotification('Novas notícias carregadas!', 'success');
            loadMoreBtn.innerHTML = originalText;
            loadMoreBtn.disabled = false;
        }, 2000);
    }

    // ===== PÁGINA DE NUTRIÇÃO =====
    
    function initNutritionPage() {
        // Função para mostrar detalhes das receitas
        window.showRecipeDetails = function(recipeId) {
            const recipes = {
                'quinoa': {
                    title: 'Salada de Quinoa com Legumes',
                    ingredients: ['1 xícara de quinoa', '1 pepino picado', '2 tomates picados', '1 pimentão picado', 'Azeite', 'Limão', 'Sal e pimenta'],
                    instructions: '1. Cozinhe a quinoa\n2. Pique os legumes\n3. Misture tudo\n4. Tempere com azeite e limão'
                },
                'frango': {
                    title: 'Frango Grelhado com Batata Doce',
                    ingredients: ['1 peito de frango', '2 batatas doces', 'Temperos a gosto', 'Azeite'],
                    instructions: '1. Tempere o frango\n2. Grelhe o frango\n3. Asse as batatas doces\n4. Sirva junto'
                },
                'lentilha': {
                    title: 'Sopa de Lentilha',
                    ingredients: ['1 xícara de lentilha', 'Cebola', 'Alho', 'Cenoura', 'Caldo de legumes'],
                    instructions: '1. Refogue a cebola e alho\n2. Adicione a lentilha\n3. Acrescente o caldo\n4. Cozinhe até ficar macio'
                }
            };

            const recipe = recipes[recipeId];
            if (recipe) {
                const modalContent = `
                    <h5>${recipe.title}</h5>
                    <h6 class="mt-3">Ingredientes:</h6>
                    <ul>
                        ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                    </ul>
                    <h6 class="mt-3">Modo de Preparo:</h6>
                    <p style="white-space: pre-line;">${recipe.instructions}</p>
                `;
                
                showModal('Receita Completa', modalContent, 'success');
            }
        };
    }

    // ===== PÁGINA DE CONTATO =====
    
    function initContactPage() {
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            contactForm.addEventListener('submit', handleContactSubmit);
        }
    }

    function handleContactSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        
        // Validação
        if (!form.checkValidity()) {
            e.stopPropagation();
            form.classList.add('was-validated');
            return;
        }

        // Simula envio
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<i class="bi bi-arrow-repeat spinner-border spinner-border-sm me-2"></i>Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Mostra modal de sucesso
            const successModal = new bootstrap.Modal(document.getElementById('successModal'));
            successModal.show();
            
            // Reset form
            form.reset();
            form.classList.remove('was-validated');
            
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }, 2000);
    }

    // ===== PÁGINA DE SUPORTE =====
    
    function initSupportPage() {
        // Rastreador de humor
        window.selectMood = function(mood) {
            const moodButtons = document.querySelectorAll('.mood-btn');
            moodButtons.forEach(btn => btn.classList.remove('active'));
            
            const selectedBtn = document.querySelector(`[data-mood="${mood}"]`);
            selectedBtn.classList.add('active');
            
            // Salva no localStorage
            localStorage.setItem('dailyMood', mood);
            localStorage.setItem('moodDate', new Date().toDateString());
            
            showNotification('Humor registrado! Obrigado por compartilhar.', 'success');
        };

        // Funções dos recursos
        window.callEmergency = function() {
            showModal('Ajuda Imediata', 
                'CVV - Centro de Valorização da Vida<br><strong>Telefone: 188</strong><br><br>Disponível 24h por dia, todos os dias da semana.<br><br>Você também pode acessar o chat online em: <a href="https://www.cvv.org.br" target="_blank">www.cvv.org.br</a>',
                'danger'
            );
        };

        window.findProfessional = function() {
            showModal('Encontrar Psicólogo', 
                'Algumas opções para encontrar profissionais:<br><br>• <strong>Conselho Federal de Psicologia:</strong> <a href="https://site.cfp.org.br" target="_blank">site.cfp.org.br</a><br>• <strong>Plataformas online:</strong> Zenklub, Vittude, Psicologia Viva<br>• <strong>SUS:</strong> Procure a UBS mais próxima<br>• <strong>Universidades:</strong> Muitas oferecem atendimento gratuito',
                'info'
            );
        };

        window.searchProfessionals = function() {
            window.open('https://site.cfp.org.br/servicos/cadastro-nacional-de-psicologos/', '_blank');
        };

        window.findSupportGroups = function() {
            showModal('Grupos de Apoio', 
                'Grupos de apoio disponíveis:<br><br>• <strong>Facebook:</strong> Busque por "Gordofobia Nunca Mais"<br>• <strong>WhatsApp:</strong> Grupos locais da sua cidade<br>• <strong>Presencial:</strong> Consulte centros comunitários<br>• <strong>Online:</strong> Fóruns especializados em aceitação corporal',
                'info'
            );
        };

        window.startGratitudeJournal = function() {
            showModal('Diário de Gratidão', 
                'Comece hoje mesmo!<br><br>📝 <strong>Como fazer:</strong><br>1. Todo dia, escreva 3 coisas pelas quais você é grato<br>2. Seja específico e detalhado<br>3. Inclua pessoas, experiências e pequenos momentos<br>4. Releia suas anotações quando se sentir triste<br><br>💡 <strong>Dica:</strong> Use um caderno especial ou app de notas no celular.',
                'success'
            );
        };

        window.startMeditation = function() {
            showModal('Meditação Guiada', 
                '🧘‍♀️ <strong>Exercício Rápido (5 min):</strong><br><br>1. Sente-se confortavelmente<br>2. Feche os olhos<br>3. Respire profundamente 3 vezes<br>4. Foque na sua respiração<br>5. Quando a mente divagar, volte para a respiração<br><br>📱 <strong>Apps recomendados:</strong><br>• Headspace<br>• Calm<br>• Insight Timer<br>• Lojong',
                'success'
            );
        };

        window.showAffirmations = function() {
            const affirmationsModal = new bootstrap.Modal(document.getElementById('affirmationsModal'));
            affirmationsModal.show();
        };

        window.getNewAffirmation = function() {
            const affirmations = [
                'Eu sou valioso(a) exatamente como sou.',
                'Meu valor não é determinado pelo meu peso.',
                'Eu mereço amor e respeito.',
                'Meu corpo é meu lar e eu o trato com carinho.',
                'Eu sou mais do que minha aparência física.',
                'Eu escolho me amar incondicionalmente.',
                'Cada dia eu me torno mais forte e confiante.',
                'Eu mereço ocupar espaço neste mundo.',
                'Minha beleza vem de dentro.',
                'Eu sou único(a) e especial do meu jeito.'
            ];
            
            const randomAffirmation = affirmations[Math.floor(Math.random() * affirmations.length)];
            document.getElementById('affirmationText').textContent = randomAffirmation;
        };

        // Carrega humor salvo
        loadSavedMood();
    }

    function loadSavedMood() {
        const savedMood = localStorage.getItem('dailyMood');
        const savedDate = localStorage.getItem('moodDate');
        const today = new Date().toDateString();
        
        if (savedMood && savedDate === today) {
            const moodBtn = document.querySelector(`[data-mood="${savedMood}"]`);
            if (moodBtn) {
                moodBtn.classList.add('active');
            }
        }
    }

    // ===== PÁGINA DE CONSCIENTIZAÇÃO =====
    
    function initAwarenessPage() {
        // Adiciona interatividade aos cards de informação
        const infoCards = document.querySelectorAll('.card-hover');
        infoCards.forEach(card => {
            card.addEventListener('click', function() {
                this.style.transform = 'scale(1.02)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            });
        });
    }

    // ===== FUNCIONALIDADES GERAIS MELHORADAS =====

    function initScrollAnimations() {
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

        // Observa cards e seções
        const animatedElements = document.querySelectorAll('.card, .support-card, .feature-card, .news-card');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'all 0.6s ease';
            observer.observe(el);
        });
    }

    function initTypingEffect() {
        const titles = document.querySelectorAll('h1, .display-3, .display-5');
        titles.forEach(title => {
            if (title.dataset.typed) return; // Evita duplicação
            
            const text = title.textContent;
            title.textContent = '';
            title.dataset.typed = 'true';
            
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    title.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 50);
                }
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        typeWriter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(title);
        });
    }

    function initParallaxEffect() {
        const parallaxElements = document.querySelectorAll('.hero-section');
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            
            parallaxElements.forEach(element => {
                element.style.backgroundPosition = `center ${rate}px`;
            });
        });
    }

    function initSmoothScroll() {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    function initCardEffects() {
        const cards = document.querySelectorAll('.card, .support-card, .feature-card, .news-card');
        
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transition = 'all 0.3s ease';
                this.style.transform = 'translateY(-8px) scale(1.02)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    function initButtonEffects() {
        const buttons = document.querySelectorAll('button, .btn');
        
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                // Efeito ripple melhorado
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.4);
                    transform: scale(0);
                    animation: ripple-animation 0.6s linear;
                    pointer-events: none;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                `;
                
                this.style.position = 'relative';
                this.style.overflow = 'hidden';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            });
        });
    }

    function initCounterAnimation() {
        const counters = document.querySelectorAll('[data-counter]');
        
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-counter'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        updateCounter();
                        observer.unobserve(entry.target);
                    }
                });
            });
            
            observer.observe(counter);
        });
    }

    function initThemeToggle() {
        // Implementação futura para tema escuro
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }
    }

    function initFormValidation() {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            const inputs = form.querySelectorAll('input, textarea, select');
            
            inputs.forEach(input => {
                input.addEventListener('blur', function() {
                    validateField(this);
                });
                
                input.addEventListener('input', function() {
                    if (this.classList.contains('is-invalid')) {
                        validateField(this);
                    }
                });
            });
        });
    }

    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        
        // Remove classes anteriores
        field.classList.remove('is-invalid', 'is-valid');
        
        // Validação básica
        if (field.hasAttribute('required') && !value) {
            isValid = false;
        }
        
        // Validação de email
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
            }
        }
        
        // Adiciona classe apropriada
        if (value) {
            field.classList.add(isValid ? 'is-valid' : 'is-invalid');
        }
        
        return isValid;
    }

    function initLazyLoading() {
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            imageObserver.observe(img);
        });
    }

    function initHeaderScroll() {
        const header = document.querySelector('.navbar');
        let lastScrollY = window.scrollY;
        
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;
            
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            // Adiciona sombra quando rola
            if (currentScrollY > 50) {
                header.classList.add('shadow');
            } else {
                header.classList.remove('shadow');
            }
            
            lastScrollY = currentScrollY;
        });
    }

    function initFloatingParticles() {
        // Implementação simplificada para melhor performance
        const particleContainer = document.createElement('div');
        particleContainer.className = 'floating-particles';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            opacity: 0.3;
        `;
        
        document.body.appendChild(particleContainer);
        
        for (let i = 0; i < 10; i++) {
            createParticle(particleContainer);
        }
    }

    function createParticle(container) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 3px;
            height: 3px;
            background: #bdeed6;
            border-radius: 50%;
            animation: float ${Math.random() * 15 + 15}s infinite linear;
        `;
        
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 15 + 's';
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
            createParticle(container);
        }, (Math.random() * 15 + 15) * 1000);
    }

    // ===== FUNÇÕES UTILITÁRIAS =====

    function showNotification(message, type = 'info') {
        // Cria toast do Bootstrap
        const toastContainer = getOrCreateToastContainer();
        
        const toastElement = document.createElement('div');
        toastElement.className = `toast align-items-center text-white bg-${type === 'info' ? 'primary' : type} border-0`;
        toastElement.setAttribute('role', 'alert');
        toastElement.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">
                    <i class="bi bi-${getIconForType(type)} me-2"></i>
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        
        toastContainer.appendChild(toastElement);
        
        const toast = new bootstrap.Toast(toastElement);
        toast.show();
        
        // Remove o elemento após ser escondido
        toastElement.addEventListener('hidden.bs.toast', () => {
            toastElement.remove();
        });
    }

    function showModal(title, content, type = 'info') {
        // Cria modal dinâmico
        const modalId = 'dynamicModal' + Date.now();
        const modalElement = document.createElement('div');
        modalElement.className = 'modal fade';
        modalElement.id = modalId;
        modalElement.innerHTML = `
            <div class="modal-dialog modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header border-0">
                        <h5 class="modal-title text-${type === 'info' ? 'primary' : type}">
                            <i class="bi bi-${getIconForType(type)} me-2"></i>
                            ${title}
                        </h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                    <div class="modal-footer border-0">
                        <button type="button" class="btn btn-${type === 'info' ? 'primary' : type}" data-bs-dismiss="modal">OK</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modalElement);
        
        const modal = new bootstrap.Modal(modalElement);
        modal.show();
        
        // Remove o elemento após ser escondido
        modalElement.addEventListener('hidden.bs.modal', () => {
            modalElement.remove();
        });
    }

    function getOrCreateToastContainer() {
        let container = document.querySelector('.toast-container');
        if (!container) {
            container = document.createElement('div');
            container.className = 'toast-container position-fixed bottom-0 end-0 p-3';
            container.style.zIndex = '1055';
            document.body.appendChild(container);
        }
        return container;
    }

    function getIconForType(type) {
        const icons = {
            'success': 'check-circle-fill',
            'danger': 'exclamation-triangle-fill',
            'warning': 'exclamation-triangle-fill',
            'info': 'info-circle-fill'
        };
        return icons[type] || 'info-circle-fill';
    }

    // ===== ESTILOS CSS DINÂMICOS =====
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        @keyframes float {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
        
        .navbar {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        
        .dark-theme {
            --bs-body-bg: #1a1a1a;
            --bs-body-color: #ffffff;
        }
        
        .spinner-border-sm {
            animation: spinner-border 0.75s linear infinite;
        }
        
        @keyframes spinner-border {
            to {
                transform: rotate(360deg);
            }
        }
        
        .mood-btn.active {
            border-color: #578e74 !important;
            transform: scale(1.1);
            box-shadow: 0 0 0 3px rgba(87, 142, 116, 0.2);
        }
        
        .tip-item {
            transition: all 0.3s ease;
        }
        
        .tip-item:hover {
            transform: translateX(10px);
        }
        
        .card, .support-card, .feature-card, .news-card {
            transition: all 0.3s ease;
        }
        
        .floating-particles {
            overflow: hidden;
        }
    `;
    
    document.head.appendChild(style);
});

// Função para performance otimizada
function optimizePerformance() {
    // Preload de recursos críticos
    const criticalResources = [
        'https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css',
        'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css'
    ];
    
    criticalResources.forEach(resource => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = resource;
        link.as = 'style';
        document.head.appendChild(link);
    });

    // Lazy loading para imagens
    if ('IntersectionObserver' in window) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
}

// Executa otimizações
optimizePerformance();

// Service Worker para cache (opcional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registrado com sucesso:', registration);
            })
            .catch(registrationError => {
                console.log('Falha no registro do SW:', registrationError);
            });
    });
}

