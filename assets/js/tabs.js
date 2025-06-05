// Tab 和 CodeTab 交互功能
document.addEventListener('DOMContentLoaded', function() {
    
    // 初始化普通 Tab
    function initTabs() {
        const tabContainers = document.querySelectorAll('.tab-container');
        
        tabContainers.forEach(container => {
            const buttons = container.querySelectorAll('.tab-button');
            const panels = container.querySelectorAll('.tab-panel');
            
            buttons.forEach(button => {
                button.addEventListener('click', function() {
                    const targetIndex = parseInt(this.getAttribute('data-tab-index'));
                    
                    // 移除所有活动状态
                    buttons.forEach(btn => btn.classList.remove('active'));
                    panels.forEach(panel => panel.classList.remove('active'));
                    
                    // 添加活动状态
                    this.classList.add('active');
                    if (panels[targetIndex]) {
                        panels[targetIndex].classList.add('active');
                    }
                });
            });
        });
    }
    
    // 初始化 CodeTab
    function initCodeTabs() {
        const codeTabContainers = document.querySelectorAll('.codetab-container');
        
        codeTabContainers.forEach(container => {
            const buttons = container.querySelectorAll('.codetab-button');
            const panels = container.querySelectorAll('.codetab-panel');
            
            buttons.forEach(button => {
                button.addEventListener('click', function() {
                    const targetIndex = parseInt(this.getAttribute('data-codetab-index'));
                    
                    // 移除所有活动状态
                    buttons.forEach(btn => btn.classList.remove('active'));
                    panels.forEach(panel => panel.classList.remove('active'));
                    
                    // 添加活动状态
                    this.classList.add('active');
                    if (panels[targetIndex]) {
                        panels[targetIndex].classList.add('active');
                    }
                });
            });
        });
    }
    
    // 键盘导航支持
    function initKeyboardNavigation() {
        // Tab 键盘导航
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('keydown', function(e) {
                const container = this.closest('.tab-container');
                const buttons = container.querySelectorAll('.tab-button');
                const currentIndex = Array.from(buttons).indexOf(this);
                
                let targetIndex = currentIndex;
                
                switch(e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        targetIndex = currentIndex > 0 ? currentIndex - 1 : buttons.length - 1;
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        targetIndex = currentIndex < buttons.length - 1 ? currentIndex + 1 : 0;
                        break;
                    case 'Home':
                        e.preventDefault();
                        targetIndex = 0;
                        break;
                    case 'End':
                        e.preventDefault();
                        targetIndex = buttons.length - 1;
                        break;
                    default:
                        return;
                }
                
                buttons[targetIndex].focus();
                buttons[targetIndex].click();
            });
        });
        
        // CodeTab 键盘导航
        document.querySelectorAll('.codetab-button').forEach(button => {
            button.addEventListener('keydown', function(e) {
                const container = this.closest('.codetab-container');
                const buttons = container.querySelectorAll('.codetab-button');
                const currentIndex = Array.from(buttons).indexOf(this);
                
                let targetIndex = currentIndex;
                
                switch(e.key) {
                    case 'ArrowLeft':
                        e.preventDefault();
                        targetIndex = currentIndex > 0 ? currentIndex - 1 : buttons.length - 1;
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        targetIndex = currentIndex < buttons.length - 1 ? currentIndex + 1 : 0;
                        break;
                    case 'Home':
                        e.preventDefault();
                        targetIndex = 0;
                        break;
                    case 'End':
                        e.preventDefault();
                        targetIndex = buttons.length - 1;
                        break;
                    default:
                        return;
                }
                
                buttons[targetIndex].focus();
                buttons[targetIndex].click();
            });
        });
    }
    
    // 触摸滑动支持（移动端）
    function initTouchSupport() {
        let startX = 0;
        let startY = 0;
        
        document.querySelectorAll('.tab-content, .codetab-content').forEach(content => {
            content.addEventListener('touchstart', function(e) {
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
            }, { passive: true });
            
            content.addEventListener('touchend', function(e) {
                if (!startX || !startY) return;
                
                const endX = e.changedTouches[0].clientX;
                const endY = e.changedTouches[0].clientY;
                
                const diffX = startX - endX;
                const diffY = startY - endY;
                
                // 只有水平滑动距离大于垂直滑动距离时才处理
                if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
                    const container = this.closest('.tab-container, .codetab-container');
                    const isCodeTab = container.classList.contains('codetab-container');
                    const buttons = container.querySelectorAll(isCodeTab ? '.codetab-button' : '.tab-button');
                    const activeButton = container.querySelector(isCodeTab ? '.codetab-button.active' : '.tab-button.active');
                    const currentIndex = Array.from(buttons).indexOf(activeButton);
                    
                    let targetIndex = currentIndex;
                    
                    if (diffX > 0 && currentIndex < buttons.length - 1) {
                        // 向左滑动，显示下一个标签
                        targetIndex = currentIndex + 1;
                    } else if (diffX < 0 && currentIndex > 0) {
                        // 向右滑动，显示上一个标签
                        targetIndex = currentIndex - 1;
                    }
                    
                    if (targetIndex !== currentIndex) {
                        buttons[targetIndex].click();
                    }
                }
                
                startX = 0;
                startY = 0;
            }, { passive: true });
        });
    }
    
    // 初始化所有功能
    initTabs();
    initCodeTabs();
    initKeyboardNavigation();
    initTouchSupport();
    
    // 为动态添加的内容重新初始化
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                mutation.addedNodes.forEach(function(node) {
                    if (node.nodeType === 1) { // Element node
                        if (node.classList && (node.classList.contains('tab-container') || node.classList.contains('codetab-container'))) {
                            initTabs();
                            initCodeTabs();
                            initKeyboardNavigation();
                            initTouchSupport();
                        }
                    }
                });
            }
        });
    });
    
    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
});
