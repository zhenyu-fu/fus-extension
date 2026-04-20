/**
 * 移除页面中所有的指定的 DOM 元素
 * @param {string} selector - 要移除的元素的 CSS 选择器
 */
function removeElements(selector) {
    // 获取页面中所有匹配的元素
    const elements = document.querySelectorAll(selector);
    
    // 遍历并彻底从 DOM 树中移除它们
    elements.forEach(el => {
        el.remove();
    });
}

/**
 * 屏蔽页面中的特定元素的核心逻辑
 * 1. 立即清除已有的目标元素（canvas 标签，以及特定类名的元素）
 * 2. 监听后续动态插入的节点（例如 SPA 框架渲染出来的元素）
 */
function blockTargetElements() {
    // 定义我们要处理的目标元素选择器：canvas 标签、img 标签，以及带有特定类名的元素
    const targetSelector = 'canvas, img, .quote-container, .stock__side, .stickyFixed, .editor-container, .ai-card-banner, .chart-container-box, .stock-links, .stock-name, .stock-issues, .stock-operate';
    
    // 步骤 1：立即清理页面中可能已经存在的目标元素
    removeElements(targetSelector);

    // 步骤 2：使用 MutationObserver 监听文档的动态变化
    const observer = new MutationObserver((mutations) => {
        let hasNewNodes = false;
        
        // 遍历所有的 DOM 变动记录
        for (const mutation of mutations) {
            // 如果发现有新节点被添加到 DOM 中
            if (mutation.addedNodes.length > 0) {
                hasNewNodes = true;
                break;
            }
        }
        
        // 如果有新节点添加，再次执行清理逻辑
        // 这种方式比逐个判断新节点是否匹配选择器更简单有效
        if (hasNewNodes) {
            removeElements(targetSelector);
        }
    });

    // 只有在 document.documentElement (即 <html> 标签) 存在时才启动监听
    if (document.documentElement) {
        // 监听子节点的变动，以及所有后代节点的变化
        observer.observe(document.documentElement, {
            childList: true,
            subtree: true
        });
    }
}

// 启动目标元素屏蔽功能
blockTargetElements();
