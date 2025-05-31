// 导航栏交互功能
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const siteNav = document.querySelector('.site-nav');
    
    if (mobileMenuToggle && siteNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isActive = siteNav.classList.contains('active');
            
            if (isActive) {
                siteNav.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
            } else {
                siteNav.classList.add('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'true');
            }
            
            // 汉堡菜单动画
            const hamburgerLines = mobileMenuToggle.querySelectorAll('.hamburger-line');
            hamburgerLines.forEach((line, index) => {
                if (!isActive) {
                    if (index === 0) {
                        line.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    } else if (index === 1) {
                        line.style.opacity = '0';
                    } else if (index === 2) {
                        line.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                    }
                } else {
                    line.style.transform = '';
                    line.style.opacity = '';
                }
            });
        });
    }
    
    // 点击页面其他地方关闭移动端菜单
    document.addEventListener('click', function(e) {
        if (siteNav && siteNav.classList.contains('active')) {
            if (!siteNav.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
                siteNav.classList.remove('active');
                mobileMenuToggle.setAttribute('aria-expanded', 'false');
                
                // 重置汉堡菜单
                const hamburgerLines = mobileMenuToggle.querySelectorAll('.hamburger-line');
                hamburgerLines.forEach(line => {
                    line.style.transform = '';
                    line.style.opacity = '';
                });
            }
        }
    });
    
    // 处理下拉菜单在移动端的展开/收起
    const dropdownTriggers = document.querySelectorAll('.nav-dropdown-trigger');
    dropdownTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            if (window.innerWidth <= 992) {
                e.preventDefault();
                const navItem = this.closest('.nav-item');
                const dropdownMenu = navItem.querySelector('.dropdown-menu');
                
                if (dropdownMenu) {
                    const isVisible = dropdownMenu.style.display === 'block';
                    
                    // 关闭其他下拉菜单
                    document.querySelectorAll('.dropdown-menu').forEach(menu => {
                        menu.style.display = 'none';
                    });
                    
                    // 切换当前下拉菜单
                    dropdownMenu.style.display = isVisible ? 'none' : 'block';
                    
                    // 旋转箭头
                    const arrow = this.querySelector('.dropdown-arrow');
                    if (arrow) {
                        arrow.style.transform = isVisible ? '' : 'rotate(180deg)';
                    }
                }
            }
        });
    });
    
    // 窗口大小改变时重置菜单状态
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992) {
            siteNav.classList.remove('active');
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            
            // 重置汉堡菜单
            const hamburgerLines = mobileMenuToggle.querySelectorAll('.hamburger-line');
            hamburgerLines.forEach(line => {
                line.style.transform = '';
                line.style.opacity = '';
            });
            
            // 重置下拉菜单
            document.querySelectorAll('.dropdown-menu').forEach(menu => {
                menu.style.display = '';
            });
            
            document.querySelectorAll('.dropdown-arrow').forEach(arrow => {
                arrow.style.transform = '';
            });
        }
    });
});
