// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 移动端导航菜单切换
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // 导航链接平滑滚动和活动状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 移除所有活动状态
            navLinks.forEach(l => l.classList.remove('active'));
            // 添加当前活动状态
            this.classList.add('active');
            
            // 关闭移动端菜单
            if (hamburger) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });
    
    // 软件分类标签页切换
    const tabBtns = document.querySelectorAll('.tab-btn');
    const softwareGrids = document.querySelectorAll('.software-grid');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            // 移除所有标签页的活动状态
            tabBtns.forEach(b => b.classList.remove('active'));
            softwareGrids.forEach(g => g.classList.remove('active'));
            
            // 添加当前标签页的活动状态
            this.classList.add('active');
            const targetGrid = document.querySelector(`.software-grid[data-category="${category}"]`);
            if (targetGrid) {
                targetGrid.classList.add('active');
            }
        });
    });
    
    // 音乐播放器控制
    const playBtn = document.querySelector('.play-btn');
    const vinylRecord = document.querySelector('.vinyl-record');
    const musicPlayer = document.querySelector('.music-player');
    
    if (playBtn && vinylRecord) {
        let isPlaying = false;
        
        playBtn.addEventListener('click', function() {
            isPlaying = !isPlaying;
            
            if (isPlaying) {
                this.innerHTML = '<i class="fas fa-pause"></i>';
                vinylRecord.classList.remove('paused');
            } else {
                this.innerHTML = '<i class="fas fa-play"></i>';
                vinylRecord.classList.add('paused');
            }
        });
    }
    
    // 音量控制
    const volumeSlider = document.querySelector('.volume-slider');
    if (volumeSlider) {
        volumeSlider.addEventListener('input', function() {
            const volume = this.value;
            // 这里可以添加实际的音量控制逻辑
            console.log('音量设置为:', volume + '%');
        });
    }
    
    // 文章和软件卡片的交互效果
    const cards = document.querySelectorAll('.article-card, .software-card, .music-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // 点击喜欢按钮
        const likeButtons = card.querySelectorAll('.action-btn i');
        likeButtons.forEach(btn => {
            if (btn.classList.contains('fa-heart')) {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    this.style.color = this.style.color === 'rgb(255, 0, 110)' ? '#ff006e' : '#ff006e';
                    this.style.color = this.style.color === 'rgb(255, 0, 110)' ? '#ff006e' : '#ff4757';
                    
                    // 简单的喜欢动画
                    this.style.transform = 'scale(1.3)';
                    setTimeout(() => {
                        this.style.transform = 'scale(1)';
                    }, 200);
                });
            }
        });
    });
    
    // 滚动效果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // 观察所有卡片元素
    const animatedElements = document.querySelectorAll('.feature-card, .article-card, .software-card, .music-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // 打字机效果（用于英雄标题）
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
    
    // 如果有打字机效果的元素
    const typingElement = document.querySelector('.hero-title');
    if (typingElement && !typingElement.classList.contains('typed')) {
        const originalText = typingElement.textContent;
        typingElement.classList.add('typed');
        // 可以在这里启用打字机效果
        // typeWriter(typingElement, originalText, 100);
    }
    
    // 背景粒子动画（简化版）
    createParticles();
});

// 滚动到指定部分的函数
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// 创建背景粒子效果
function createParticles() {
    const particlesContainer = document.querySelector('.particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 3 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(${Math.random() * 255}, ${Math.random() * 255}, 255, 0.1)`;
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animation = `float ${Math.random() * 20 + 10}s infinite linear`;
        particle.style.pointerEvents = 'none';
        
        particlesContainer.appendChild(particle);
    }
    
    // 添加浮动动画
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// 搜索功能（可选）
function setupSearch() {
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const cards = document.querySelectorAll('.article-card, .software-card, .music-card');
            
            cards.forEach(card => {
                const title = card.querySelector('h2, h3').textContent.toLowerCase();
                const description = card.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    card.style.display = 'block';
                } else {
                    card.style.display = searchTerm === '' ? 'block' : 'none';
                }
            });
        });
    }
}

// 初始化搜索功能
// setupSearch();