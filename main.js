document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burgerBtn');
    const sidebar = document.getElementById('sidebar');
    const closeBtn = document.getElementById('closeSidebar');
    const overlay = document.getElementById('overlay');
    const body = document.body;
    const menuLinks = document.querySelectorAll('.sidebar-menu a');
    const ctaButton = document.querySelector('.sidebar-footer button');

    console.log('Элементы найдены:', { burger, sidebar, closeBtn, overlay });

    // Функция открытия меню
    function openMenu() {
        console.log('Открытие меню');
        sidebar.classList.add('active');
        overlay.classList.add('active');
        burger.classList.add('active');
        body.style.overflow = 'hidden';
    }

    // Функция закрытия меню
    function closeMenu() {
        console.log('Закрытие меню');
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        burger.classList.remove('active');
        body.style.overflow = 'auto';
    }

    // Обработчики событий
    if (burger) {
        burger.addEventListener('click', openMenu);
    } else {
        console.error('Бургер кнопка не найдена!');
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMenu);
    } else {
        console.error('Кнопка закрытия не найдена!');
    }
    
    if (overlay) {
        overlay.addEventListener('click', closeMenu);
    }

    // Закрытие по ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeMenu();
        }
    });

    // Обработка кликов по ссылкам меню
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Убираем активный класс у всех ссылок
            menuLinks.forEach(l => l.classList.remove('active'));
            
            // Добавляем активный класс текущей ссылке
            link.classList.add('active');
            
            // Плавный скролл к секции
            const targetId = link.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    targetSection.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
            
            // Закрываем меню
            closeMenu();
        });
    });

    // Обработка кнопки CTA
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            alert('Спасибо за интерес! Это демонстрационная версия.');
        });
    }

    // Закрытие меню при ресайзе окна
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 1024 && sidebar.classList.contains('active')) {
                closeMenu();
            }
        }, 250);
    });

    // Подсветка активного пункта меню при скролле
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        menuLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').replace('#', '');
            if (href === current) {
                link.classList.add('active');
            }
        });
    });
});