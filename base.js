// theme-switcher.js
class ThemeSwitcher {
    constructor() {
        this.themes = ['morning', 'day', 'evening', 'night'];
        this.currentTheme = this.getSavedTheme() || this.getTimeBasedTheme();
        this.menuTitles = {
            morning: 'Утреннее меню',
            day: 'Обеденное меню', 
            evening: 'Вечернее меню',
            night: 'Ночное меню'
        };
        this.timeNames = {
            morning: 'Утро',
            day: 'День',
            evening: 'Вечер', 
            night: 'Ночь'
        };
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.setupEventListeners();
        this.setupAutoTheme();
        this.updateMenu(this.currentTheme);
    }

    // Получаем тему на основе времени суток
    getTimeBasedTheme() {
        const hour = new Date().getHours();
        if (hour >= 5 && hour < 10) return 'morning';    // 5:00 - 9:59
        if (hour >= 10 && hour < 17) return 'day';       // 10:00 - 16:59
        if (hour >= 17 && hour < 22) return 'evening';   // 17:00 - 21:59
        return 'night';                                  // 22:00 - 4:59
    }

    // Получаем сохраненную тему из localStorage
    getSavedTheme() {
        return localStorage.getItem('preferred-theme');
    }

    // Сохраняем тему в localStorage
    saveTheme(theme) {
        localStorage.setItem('preferred-theme', theme);
    }

    // Применяем тему
    applyTheme(theme) {
        document.documentElement.setAttribute('data-time', theme);
        this.currentTheme = theme;
        this.saveTheme(theme);
        this.updateButton(theme);
        this.updateMenu(theme);
    }

    // Обновляем меню в зависимости от темы
    updateMenu(theme) {
        const menuItems = document.querySelectorAll('.menu-item');
        const currentTimeElement = document.querySelector('.current-time');
        const sectionHeader = document.querySelector('.section-header h2');
        
        // Обновляем заголовок времени
        if (currentTimeElement) {
            currentTimeElement.textContent = this.timeNames[theme];
        }
        
        // Обновляем заголовок меню
        if (sectionHeader) {
            sectionHeader.textContent = this.menuTitles[theme];
        }
        
        // Показываем/скрываем блюда в зависимости от времени
        menuItems.forEach(item => {
            const itemTime = item.getAttribute('data-time');
            if (itemTime === theme) {
                item.style.display = 'block';
                // Анимация появления
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 100);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, 300);
            }
        });
    }

    // Переключаем на следующую тему
    nextTheme() {
        const currentIndex = this.themes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % this.themes.length;
        const nextTheme = this.themes[nextIndex];
        this.applyTheme(nextTheme);
        this.animateButton();
    }

    // Обновляем текст и иконку кнопки
    updateButton(theme) {
        const button = document.querySelector('.theme-toggle');
        if (!button) return;

        const icon = button.querySelector('.theme-icon');
        const text = button.querySelector('.theme-text');

        const themeConfig = {
            morning: { icon: '☀️', text: 'Утро' },
            day: { icon: '🔆', text: 'День' },
            evening: { icon: '🌇', text: 'Вечер' },
            night: { icon: '🌙', text: 'Ночь' }
        };

        if (icon) icon.textContent = themeConfig[theme].icon;
        if (text) text.textContent = themeConfig[theme].text;
    }

    // Анимация кнопки при переключении
    animateButton() {
        const button = document.querySelector('.theme-toggle');
        if (!button) return;

        button.classList.add('rotating', 'pulsing');
        setTimeout(() => {
            button.classList.remove('rotating', 'pulsing');
        }, 600);
    }

    // Настраиваем обработчики событий
    setupEventListeners() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.theme-toggle')) {
                this.nextTheme();
            }
        });

        // Переключение по клавише T
        document.addEventListener('keydown', (e) => {
            if (e.key === 't' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                this.nextTheme();
            }
        });
    }

    // Автоматическая смена темы по времени
    setupAutoTheme() {
        // Проверяем каждую минуту, не изменилось ли время
        setInterval(() => {
            if (!this.getSavedTheme()) { // Только если нет сохраненной темы
                const timeBasedTheme = this.getTimeBasedTheme();
                if (timeBasedTheme !== this.currentTheme) {
                    this.applyTheme(timeBasedTheme);
                }
            }
        }, 60000); // Каждую минуту
    }
}

// Инициализация когда DOM загружен
document.addEventListener('DOMContentLoaded', () => {
    new ThemeSwitcher();
});




//АНИМАЦИЯ БУРГЕР МЕНЮЮЮЮЮЮЮЮЮЮЮЮЮЮЮЮЮЮ
// mobile-menu.js
class MobileMenu {
    constructor() {
        this.burger = document.getElementById('burgerMenu');
        this.mobileMenu = document.getElementById('mobileMenu');
        this.closeBtn = document.getElementById('closeMenu');
        this.mobileThemeBtn = document.getElementById('mobileThemeToggle');
        this.links = document.querySelectorAll('.mobile-menu__link');
        
        this.isOpen = false;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        console.log('MobileMenu initialized');
    }
    
    bindEvents() {
        // Открытие меню по клику на бургер
        this.burger.addEventListener('click', (e) => {
            e.stopPropagation();
            this.openMenu();
        });
        
        // Закрытие меню по клику на крестик
        this.closeBtn.addEventListener('click', () => {
            this.closeMenu();
        });
        
        // Закрытие меню по клику на оверлей
        this.mobileMenu.addEventListener('click', (e) => {
            if (e.target === this.mobileMenu) {
                this.closeMenu();
            }
        });
        
        // Закрытие меню по клику на ссылку
        this.links.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMenu();
            });
        });
        
        // Переключение темы из мобильного меню
        this.mobileThemeBtn.addEventListener('click', () => {
            if (window.themeSwitcher) {
                window.themeSwitcher.nextTheme();
            }
        });
        
        // Закрытие меню по клавише Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeMenu();
            }
        });
        
        // Предотвращаем закрытие при клике на контент меню
        this.mobileMenu.querySelector('.mobile-menu__content').addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
    
    openMenu() {
        this.isOpen = true;
        this.burger.classList.add('active');
        this.mobileMenu.classList.add('active');
        document.body.classList.add('menu-open');
        
        console.log('Menu opened');
    }
    
    closeMenu() {
        this.isOpen = false;
        this.burger.classList.remove('active');
        this.mobileMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
        
        console.log('Menu closed');
    }
}

// Инициализация при полной загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    // Создаем глобальную переменную для доступа из консоли
    window.mobileMenu = new MobileMenu();
    
    // Проверяем что элементы найдены
    const burger = document.getElementById('burgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (!burger) console.error('Бургер меню не найден!');
    if (!mobileMenu) console.error('Мобильное меню не найдено!');
    
    if (burger && mobileMenu) {
        console.log('✅ MobileMenu загружен успешно');
    }
});

// Простой fallback на случай ошибок
function initMobileMenuFallback() {
    const burger = document.getElementById('burgerMenu');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (burger && mobileMenu) {
        burger.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            burger.classList.add('active');
            document.body.classList.add('menu-open');
        });
        
        mobileMenu.addEventListener('click', function(e) {
            if (e.target === mobileMenu) {
                mobileMenu.classList.remove('active');
                burger.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
        
        // Закрытие по крестику
        const closeBtn = document.getElementById('closeMenu');
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                burger.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        }
    }
}

// Дублирующая инициализация для надежности
document.addEventListener('DOMContentLoaded', initMobileMenuFallback);

// ПРОСТОЕ РЕШЕНИЕ - вставь в конец существующего JS файла
document.addEventListener('DOMContentLoaded', function() {
    // Обработчик для кнопки темы в мобильном меню
    const mobileThemeBtn = document.getElementById('mobileThemeToggle');
    
    if (mobileThemeBtn) {
        mobileThemeBtn.addEventListener('click', function() {
            // Просто находим и кликаем основную кнопку темы
            const mainThemeBtn = document.querySelector('.theme-toggle');
            if (mainThemeBtn) {
                mainThemeBtn.click();
            }
        });
    }
});



///ПЛАВНЫЙ СКРОЛЛЛ
// header-scroll.js
/**
 * КЛАСС ДЛЯ СКРЫТИЯ/ПОКАЗА ХЕДЕРА ПРИ СКРОЛЛЕ
 * При скролле вниз - хедер скрывается
 * При скролле вверх - хедер появляется
 */

class HeaderScroll {
    constructor() {
        // === НАСТРОЙКИ ===
        this.header = document.querySelector('.header');
        this.lastScrollY = window.scrollY; // Последняя позиция скролла
        this.scrollThreshold = 100;        // Минимальная дистанция скролла для срабатывания
        this.hideClass = 'header--hidden'; // CSS класс для скрытия
        this.scrollClass = 'header--scrolled'; // CSS класс при скролле
        
        // Настройки анимации
        this.animationDuration = 300;      // Продолжительность анимации
        this.debounceDelay = 10;           // Задержка для оптимизации
        
        this.init();
    }
    
    init() {
        // Проверяем что хедер существует
        if (!this.header) {
            console.warn('❌ Хедер не найден!');
            return;
        }
        
        this.bindEvents();
        this.setupStyles();
        console.log('✅ HeaderScroll initialized');
    }
    
    /**
     * НАСТРОЙКА ОБРАБОТЧИКОВ СОБЫТИЙ
     */
    bindEvents() {
        // Используем requestAnimationFrame для оптимизации
        let ticking = false;
        
        const handleScroll = () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        };
        
        // Слушаем событие скролла
        window.addEventListener('scroll', handleScroll, { passive: true });
        
        // Сбрасываем состояние при ресайзе
        window.addEventListener('resize', () => {
            this.lastScrollY = window.scrollY;
        });
    }
    
    /**
     * ОСНОВНАЯ ЛОГИКА СКРОЛЛА
     */
    handleScroll() {
        const currentScrollY = window.scrollY;
        const scrollDirection = currentScrollY > this.lastScrollY ? 'down' : 'up';
        const scrollDelta = Math.abs(currentScrollY - this.lastScrollY);
        
        // Если прокрутили достаточно далеко - обрабатываем
        if (scrollDelta > this.scrollThreshold) {
            if (scrollDirection === 'down' && currentScrollY > 100) {
                // Скролл вниз - скрываем хедер
                this.hideHeader();
            } else {
                // Скролл вверх - показываем хедер
                this.showHeader();
            }
            
            this.lastScrollY = currentScrollY;
        }
        
        // Добавляем класс при скролле (для изменения стилей)
        if (currentScrollY > 50) {
            this.header.classList.add(this.scrollClass);
        } else {
            this.header.classList.remove(this.scrollClass);
        }
    }
    
    /**
     * СКРЫТИЕ ХЕДЕРА
     */
    hideHeader() {
        if (!this.header.classList.contains(this.hideClass)) {
            console.log('⬇️  Скрываем хедер');
            this.header.classList.add(this.hideClass);
        }
    }
    
    /**
     * ПОКАЗ ХЕДЕРА
     */
    showHeader() {
        if (this.header.classList.contains(this.hideClass)) {
            console.log('⬆️  Показываем хедер');
            this.header.classList.remove(this.hideClass);
        }
    }
    
    /**
     * ДОБАВЛЕНИЕ НЕОБХОДИМЫХ CSS СТИЛЕЙ
     */
    setupStyles() {
        // Создаем стили если их еще нет
        if (!document.getElementById('header-scroll-styles')) {
            const styles = `
                /* Стили для скрытия/показа хедера */
                .header {
                    transition: transform ${this.animationDuration}ms ease-in-out, 
                                background-color 0.3s ease,
                                box-shadow 0.3s ease;
                    transform: translateY(0);
                }
                
                .header--hidden {
                    transform: translateY(-100%) !important;
                }
                
                .header--scrolled {
                    background: var(--header-bg) !important;
                    backdrop-filter: blur(20px) !important;
                    box-shadow: 0 2px 30px rgba(0, 0, 0, 0.1) !important;
                    padding: 0.5rem 0 !important;
                }
                
                /* Плавный переход для контента при изменении высоты хедера */
                body {
                    padding-top: var(--header-height, 80px);
                }
                
                /* Убираем тень когда хедер скрыт */
                .header--hidden {
                    box-shadow: none !important;
                }
                
                /* Анимация для логотипа при скролле */
                .header--scrolled .nav-logo {
                    transform: scale(0.9);
                    transition: transform 0.3s ease;
                }
                
                /* Уменьшаем отступы в навигации при скролле */
                .header--scrolled .nav-menu {
                    gap: 1.5rem;
                }
                
                /* Уменьшаем кнопки при скролле */
                .header--scrolled .booking-btn,
                .header--scrolled .theme-toggle,
                .header--scrolled .language-switcher {
                    padding: 0.3rem 0.8rem;
                    font-size: 0.8rem;
                }
            `;
            
            const styleSheet = document.createElement('style');
            styleSheet.id = 'header-scroll-styles';
            styleSheet.textContent = styles;
            document.head.appendChild(styleSheet);
        }
    }
    
    /**
     * РУЧНОЕ УПРАВЛЕНИЕ (для отладки)
     */
    forceShow() {
        this.showHeader();
    }
    
    forceHide() {
        this.hideHeader();
    }
}

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', () => {
    const headerScroll = new HeaderScroll();
    
    // Делаем глобально доступным для отладки
    window.headerScroll = headerScroll;
    
    console.log('🎯 Header scroll behavior activated');
});

// Альтернативный простой вариант
function initSimpleHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    if (!header) return;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            // Вверху страницы - всегда показываем
            header.classList.remove('header--hidden');
            return;
        }
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Вниз и проскроллили больше 100px - скрываем
            header.classList.add('header--hidden');
        } else if (currentScroll < lastScroll) {
            // Вверх - показываем
            header.classList.remove('header--hidden');
        }
        
        lastScroll = currentScroll;
    });
}

// Запускаем оба варианта для надежности
document.addEventListener('DOMContentLoaded', initSimpleHeaderScroll);