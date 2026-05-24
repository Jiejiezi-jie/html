// 导航菜单切换功能
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// 滚动到指定区域
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单按钮事件监听
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            const navLinks = document.querySelector('.nav-links');
            navLinks.classList.toggle('active');
        });
    }

    // 为所有导航链接添加平滑滚动效果
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetSection = document.querySelector(href);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });

    // 监听滚动事件，为导航栏添加阴影效果
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
    });
    
    // 添加页面内锚点滚动功能
    const anchorLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if(targetId && targetId !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // 添加滚动动画效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    document.querySelectorAll('.feature-card, .member-card, .location-card, .project-card').forEach(el => {
        el.classList.add('animate-init');
        observer.observe(el);
    });
    
    // 添加点击波纹效果
    document.querySelectorAll('button, .resource-card, .feature-card, .member-card').forEach(button => {
        button.addEventListener('click', function(e) {
            // 创建波纹元素
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            // 计算位置
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            // 设置样式
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            // 添加到按钮
            this.appendChild(ripple);
            
            // 移除波纹
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// 打开新窗口函数
function openInNewWindow(url) {
    window.open(url, '_blank', 'width=1000,height=700,scrollbars=yes,resizable=yes');
}

// 英雄区轮播图
function initHeroCarousel() {
    const slides = document.querySelectorAll('#heroCarousel .slide');
    const dotsContainer = document.getElementById('carouselDots');
    const prevButton = document.getElementById('carouselPrev');
    const nextButton = document.getElementById('carouselNext');
    if (!slides.length || !dotsContainer) return;

    let currentIndex = 0;
    let timer = null;

    const setActiveSlide = index => {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        const dots = dotsContainer.querySelectorAll('.carousel-dot');
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentIndex = index;
    };

    const nextSlide = () => {
        const nextIndex = (currentIndex + 1) % slides.length;
        setActiveSlide(nextIndex);
    };

    const prevSlide = () => {
        const nextIndex = (currentIndex - 1 + slides.length) % slides.length;
        setActiveSlide(nextIndex);
    };

    const resetTimer = () => {
        if (timer) clearInterval(timer);
        timer = setInterval(nextSlide, 5000);
    };

    slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot' + (index === 0 ? ' active' : '');
        dot.addEventListener('click', () => {
            setActiveSlide(index);
            resetTimer();
        });
        dotsContainer.appendChild(dot);
    });

    if (prevButton) prevButton.addEventListener('click', () => {
        prevSlide();
        resetTimer();
    });
    if (nextButton) nextButton.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    setActiveSlide(0);
    resetTimer();
}

// 搜索功能
function searchFunction() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toUpperCase();
    const cards = document.getElementsByClassName('feature-card');
    
    for (let i = 0; i < cards.length; i++) {
        const title = cards[i].getElementsByTagName('h3')[0];
        const txtValue = title.textContent || title.innerText;
        if (txtValue.toUpperCase().indexOf(filter) > -1) {
            cards[i].style.display = '';
        } else {
            cards[i].style.display = 'none';
        }
    }
}

// 平滑滚动到顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 检测页面滚动并显示返回顶部按钮
window.addEventListener('scroll', function() {
    const scrollTopButton = document.getElementById('scrollTop');
    
    if(window.pageYOffset > 300) {
        if(!scrollTopButton) {
            const button = document.createElement('button');
            button.id = 'scrollTop';
            button.innerHTML = '↑';
            button.title = '回到顶部';
            button.style.position = 'fixed';
            button.style.bottom = '30px';
            button.style.right = '30px';
            button.style.padding = '10px 15px';
            button.style.backgroundColor = '#ff6b6b';
            button.style.color = 'white';
            button.style.border = 'none';
            button.style.borderRadius = '50%';
            button.style.cursor = 'pointer';
            button.style.zIndex = '1000';
            button.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
            button.style.transition = 'all 0.3s ease';
            button.addEventListener('click', scrollToTop);
            document.body.appendChild(button);
        }
    } else {
        if(scrollTopButton) {
            scrollTopButton.remove();
        }
    }
});

// 动态背景效果
function initDynamicBackground() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // 创建多个浮动元素
    for (let i = 0; i < 15; i++) {
        const floatEl = document.createElement('div');
        floatEl.classList.add('floating-element');
        floatEl.innerHTML = ['❤️', '🎓', '🏥', '💊', '🔬', '📚', '🤝', '🌱', '💡', '🌟'][Math.floor(Math.random() * 10)];
        
        // 随机位置和大小
        floatEl.style.left = Math.random() * 100 + '%';
        floatEl.style.top = Math.random() * 100 + '%';
        floatEl.style.fontSize = (Math.random() * 20 + 15) + 'px';
        floatEl.style.animationDuration = (Math.random() * 10 + 10) + 's';
        floatEl.style.opacity = Math.random() * 0.5 + 0.3;
        
        heroSection.appendChild(floatEl);
    }
}

// 页面加载完成后初始化动态背景
document.addEventListener('DOMContentLoaded', initDynamicBackground);

// 页面加载完成后初始化英雄区轮播图
document.addEventListener('DOMContentLoaded', initHeroCarousel);

// 添加粒子效果
function createParticles() {
    const container = document.querySelector('.hero');
    if (!container) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
    }
}

// 页面加载完成后创建粒子效果
document.addEventListener('DOMContentLoaded', createParticles);