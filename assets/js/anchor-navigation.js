// 跨页面锚点跳转功能
document.addEventListener('DOMContentLoaded', function() {
    // 处理内部锚点链接点击
    const internalAnchorLinks = document.querySelectorAll('.internal-anchor-link');
    
    internalAnchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('data-href');
            const [pagePath, anchor] = href.split('#');
            
            // 如果是当前页面的锚点
            if (!pagePath || pagePath === window.location.pathname) {
                e.preventDefault();
                scrollToAnchor(anchor);
            } else {
                // 跨页面跳转，在新页面加载后滚动到锚点
                // 将锚点信息存储到 sessionStorage
                if (anchor) {
                    sessionStorage.setItem('scrollToAnchor', anchor);
                }
            }
        });
    });
    
    // 页面加载时检查是否需要滚动到特定锚点
    const targetAnchor = sessionStorage.getItem('scrollToAnchor');
    if (targetAnchor) {
        sessionStorage.removeItem('scrollToAnchor');
        // 延迟执行，确保页面完全加载
        setTimeout(() => {
            scrollToAnchor(targetAnchor);
        }, 100);
    }
    
    // 滚动到锚点的函数
    function scrollToAnchor(anchor) {
        if (!anchor) return;
        
        let targetElement = null;
        
        // 首先尝试 ID 选择器
        targetElement = document.getElementById(anchor);
        
        // 如果没找到，尝试通过标题文本查找
        if (!targetElement) {
            const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
            for (const heading of headings) {
                const headingText = heading.textContent.trim();
                const headingId = heading.id;
                
                // 精确匹配或包含匹配
                if (headingText === anchor || 
                    headingId === anchor ||
                    headingText.includes(anchor) ||
                    anchor.includes(headingText)) {
                    targetElement = heading;
                    break;
                }
            }
        }
        
        // 如果还是没找到，尝试 URL 编码的匹配
        if (!targetElement) {
            const encodedAnchor = encodeURIComponent(anchor);
            const decodedAnchor = decodeURIComponent(anchor);
            
            const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
            for (const heading of headings) {
                const headingText = heading.textContent.trim();
                const headingId = heading.id;
                
                if (headingText === encodedAnchor || 
                    headingText === decodedAnchor ||
                    headingId === encodedAnchor ||
                    headingId === decodedAnchor) {
                    targetElement = heading;
                    break;
                }
            }
        }
        
        if (targetElement) {
            // 计算滚动位置，考虑固定头部的高度
            const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
            const targetPosition = targetElement.offsetTop - headerHeight - 20;
            
            // 平滑滚动
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // 添加高亮效果
            highlightElement(targetElement);
        } else {
            console.warn(`无法找到锚点: ${anchor}`);
        }
    }
    
    // 高亮目标元素
    function highlightElement(element) {
        // 移除之前的高亮
        document.querySelectorAll('.anchor-highlight').forEach(el => {
            el.classList.remove('anchor-highlight');
        });
        
        // 添加高亮类
        element.classList.add('anchor-highlight');
        
        // 3秒后移除高亮
        setTimeout(() => {
            element.classList.remove('anchor-highlight');
        }, 3000);
    }
    
    // 处理页面内的普通锚点链接
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            const anchor = this.getAttribute('href').substring(1);
            if (anchor) {
                e.preventDefault();
                scrollToAnchor(anchor);
            }
        });
    });
});

// 添加高亮样式到 CSS（通过 JavaScript 动态添加）
if (!document.getElementById('anchor-highlight-styles')) {
    const style = document.createElement('style');
    style.id = 'anchor-highlight-styles';
    style.textContent = `
        .anchor-highlight {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
            border-left: 4px solid #667eea;
            padding: 8px 12px;
            margin: 4px 0;
            border-radius: 4px;
            transition: all 0.3s ease;
            box-shadow: 0 2px 8px rgba(102, 126, 234, 0.2);
        }
        
        .anchor-highlight::before {
            content: "📍 ";
            margin-right: 8px;
        }
    `;
    document.head.appendChild(style);
}
