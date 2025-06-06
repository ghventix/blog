// 代码块复制功能
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有复制按钮
    initCodeCopyButtons();

    // 添加键盘快捷键支持 (Ctrl+Shift+C)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && e.key === 'C') {
            const focusedCodeBlock = document.querySelector('.codeblock-wrapper:hover .copy-code-button');
            if (focusedCodeBlock) {
                e.preventDefault();
                focusedCodeBlock.click();
            }
        }
    });
});

function initCodeCopyButtons() {
    const copyButtons = document.querySelectorAll('.copy-code-button');

    copyButtons.forEach(button => {
        // 避免重复绑定事件
        if (button.hasAttribute('data-copy-initialized')) {
            return;
        }

        button.setAttribute('data-copy-initialized', 'true');
        button.addEventListener('click', function() {
            // 从代码块内容中直接提取文本
            const codeWrapper = this.closest('.codeblock-wrapper');
            const codeContent = codeWrapper.querySelector('.codeblock-content');

            if (codeContent) {
                // 尝试从 pre > code 中获取文本内容
                const preElement = codeContent.querySelector('pre');
                const codeElement = preElement ? preElement.querySelector('code') : null;

                let code = '';
                if (codeElement) {
                    // 获取纯文本内容，去除语法高亮的HTML标签
                    code = codeElement.textContent || codeElement.innerText || '';
                } else if (preElement) {
                    // 如果没有code标签，直接从pre获取
                    code = preElement.textContent || preElement.innerText || '';
                } else {
                    // 最后尝试从整个内容区域获取
                    code = codeContent.textContent || codeContent.innerText || '';
                }

                if (code.trim()) {
                    copyToClipboard(code, this);
                } else {
                    console.warn('代码内容为空，无法复制');
                    showCopyError(this);
                }
            } else {
                console.warn('未找到代码内容，无法复制');
                showCopyError(this);
            }
        });
    });
}

async function copyToClipboard(text, button) {
    try {
        // 尝试使用现代的 Clipboard API
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(text);
            showCopySuccess(button);
        } else {
            // 降级到传统方法
            fallbackCopyToClipboard(text, button);
        }
    } catch (err) {
        console.error('复制失败:', err);
        // 如果现代API失败，尝试降级方法
        fallbackCopyToClipboard(text, button);
    }
}

function fallbackCopyToClipboard(text, button) {
    try {
        // 创建临时文本区域
        const textArea = document.createElement('textarea');
        textArea.value = text;
        
        // 设置样式使其不可见
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        textArea.style.opacity = '0';
        
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        
        // 尝试复制
        const successful = document.execCommand('copy');
        document.body.removeChild(textArea);
        
        if (successful) {
            showCopySuccess(button);
        } else {
            showCopyError(button);
        }
    } catch (err) {
        console.error('降级复制方法也失败:', err);
        showCopyError(button);
    }
}

function showCopySuccess(button) {
    const originalText = button.querySelector('.copy-text').textContent;
    const copyText = button.querySelector('.copy-text');
    
    // 添加成功状态
    button.classList.add('copied');
    copyText.textContent = '已复制';
    
    // 2秒后恢复原状
    setTimeout(() => {
        button.classList.remove('copied');
        copyText.textContent = originalText;
    }, 2000);
}

function showCopyError(button) {
    const originalText = button.querySelector('.copy-text').textContent;
    const copyText = button.querySelector('.copy-text');
    
    // 显示错误状态
    copyText.textContent = '复制失败';
    button.style.color = '#d93025';
    
    // 2秒后恢复原状
    setTimeout(() => {
        copyText.textContent = originalText;
        button.style.color = '';
    }, 2000);
}

// 为动态添加的代码块提供支持
function refreshCodeCopyButtons() {
    initCodeCopyButtons();
}

// 导出函数供其他脚本使用
window.refreshCodeCopyButtons = refreshCodeCopyButtons;
