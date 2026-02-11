// vHost.js - 移动端优化 + ESC关闭弹窗
(function () {
  if (window.VHost) return;

  class VHost {
    constructor() {
      this.debug = true;
      this.dragging = false;
      this.touchOffset = { x: 0, y: 0 };
      this.buttonPos = { right: 20, bottom: 80 };
      this.initialized = false;
      this.buttonVisible = false;
      this.init();
    }

    init() {
      const run = () => {
        this.injectStyles();
        this.createPanel();
        this.hookSPA();
        this.bindCloseEvents();
        this.initialized = true;
        this.log('VHost core initialized.');
      };

      if (document.body) {
        run();
      } else {
        window.addEventListener('DOMContentLoaded', run);
      }
    }

    /**
     * 显示悬浮按钮（Public API）
     * @public
     */
    show() {
      if (!this.initialized) {
        this.log('VHost not initialized yet, waiting...');
        if (document.body) {
          this.init();
        } else {
          window.addEventListener('DOMContentLoaded', () => this.show());
          return;
        }
      }

      if (this.buttonVisible) {
        this.log('Button already visible.');
        return;
      }

      if (!this.floatingButton) {
        this.createFloatingButton();
        this.loadButtonPos();
        this.observeBody();
      } else {
        this.floatingButton.style.display = '';
      }

      this.buttonVisible = true;
      this.log('VHost button shown.');
    }

    /**
     * 隐藏悬浮按钮（Public API）
     * @public
     */
    hide() {
      if (!this.buttonVisible || !this.floatingButton) {
        this.log('Button already hidden.');
        return;
      }

      // 如果面板正在显示，先关闭
      if (this.panel && this.panel.classList.contains('show')) {
        this.togglePanel();
      }

      this.floatingButton.style.display = 'none';
      this.buttonVisible = false;
      this.log('VHost button hidden.');
    }

    /**
     * 检查按钮是否可见（Public API）
     * @public
     * @returns {boolean}
     */
    isVisible() {
      return this.buttonVisible;
    }

    observeBody() {
      // 监听 body 子节点变化，如果图标被框架删除了，尝试找回
      if (!window.MutationObserver) return;
      if (this.bodyObserver) return; // 避免重复监听

      this.bodyObserver = new MutationObserver(() => {
        if (
          this.buttonVisible &&
          this.floatingButton &&
          !document.body.contains(this.floatingButton)
        ) {
          this.log('Floating button removed, re-appending...');
          document.body.appendChild(this.floatingButton);
          if (this.panel && !document.body.contains(this.panel)) {
            document.body.appendChild(this.panel);
          }
        }
      });
      this.bodyObserver.observe(document.body, { childList: true });
    }

    log(...args) {
      if (this.debug) console.log('[VHost]', ...args);
    }

    showToast(msg, duration = 1500) {
      const toast = document.createElement('div');
      toast.className = 'vhost-toast';
      toast.textContent = msg;
      document.body.appendChild(toast);

      // 强制回流以触发 transition
      void toast.offsetWidth;
      toast.classList.add('show');

      setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
      }, duration);
    }

    injectStyles() {
      // 检查是否已经注入样式，避免重复注入
      if (document.getElementById('vhost-styles')) return;

      const style = document.createElement('style');
      style.id = 'vhost-styles';
      style.innerHTML = `
          .vhost-btn {
            position: fixed;
            width: auto;
            min-width: 60px;
            height: 32px;
            padding: 0 12px;
            border-radius: 6px;
            right: ${this.buttonPos.right}px;
            bottom: ${this.buttonPos.bottom}px;
            background: rgba(255,105,180,0.2);
            backdrop-filter: blur(4px);
            display: flex;
            align-items: center;
            justify-content: center;
            color: rgba(255,255,255,0.7);
            font-size: 12px;
            font-weight: bold;
            z-index: 99999;
            cursor: pointer;
            transition: all 0.2s ease;
          }
          .vhost-btn:active { opacity: 1; background: rgba(255,105,180,0.8); color: #fff; }
          .vhost-panel {
            position: fixed;
            left: 0;
            top: -100%;
            width: 100%;
            max-height: 80vh;
            background: rgba(20,20,20,0.95);
            color: #fff;
            font-family: monospace;
            font-size: 12px;
            z-index: 99998;
            box-shadow: 0 2px 10px rgba(0,0,0,0.5);
            padding: 12px;
            padding-top: max(12px, env(safe-area-inset-top));
            transition: top 0.3s ease, opacity 0.3s ease;
            overflow-y: auto;
            -webkit-overflow-scrolling: touch;
            scroll-behavior: smooth;
          }
          .vhost-panel.show {
            top: 0;
            opacity: 1;
          }
          .vhost-panel input {
            width: 100%;
            margin: 5px 0;
            padding: 8px;
            background: #333;
            border: 1px solid #555;
            color: #fff;
            font-size: 16px;
            border-radius: 4px;
            -webkit-appearance: none;
            appearance: none;
            box-sizing: border-box;
          }
          .vhost-panel input:focus {
            outline: none;
            border-color: #667eea;
            background: #3a3a3a;
          }
          .vhost-panel label {
            display: flex;
            flex-direction: column;
            margin-bottom: 5px;
          }
          .vhost-panel button {
            padding: 6px 10px;
            margin: 4px 4px 4px 0;
            background: #444;
            border: none;
            color: #fff;
            cursor: pointer;
            font-size: 12px;
            border-radius: 4px;
          }
          .vhost-panel button.vhost-protocol-btn {
            padding: 8px 12px;
            margin: 0;
            background: #555;
            border: 2px solid #666;
            transition: all 0.2s ease;
          }
          .vhost-panel button.vhost-protocol-btn.active {
            background: #667eea;
            border-color: #764ba2;
            font-weight: bold;
          }
          .vhost-panel button.vhost-apply {
            width: 100%;
            padding: 10px;
            margin: 0;
            background: #667eea;
            font-size: 14px;
            font-weight: bold;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
            transition: all 0.3s ease;
          }
          .vhost-panel button.vhost-apply:active {
            transform: scale(0.98);
            box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
          }
          .vhost-error {
            color: #f33;
            font-size: 11px;
          }
          .vhost-tabs {
            display: flex;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            margin-bottom: 12px;
          }
          .vhost-tab {
            flex: 1;
            text-align: center;
            padding: 8px;
            font-size: 13px;
            color: #999;
            cursor: pointer;
            transition: all 0.2s;
          }
          .vhost-tab.active {
            color: #fff;
            font-weight: bold;
            border-bottom: 2px solid #667eea;
          }
          .vhost-tab-content {
            display: none;
          }
          .vhost-tab-content.active {
            display: block;
          }
          .vhost-current-info {
            overflow: hidden;
          }
          .vhost-current-info .vhost-current-url {
            display: inline;
            word-break: break-all;
            word-wrap: break-word;
            color: #4CAF50;
          }
          .vhost-mask {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 99997;
            pointer-events: auto;
            touch-action: none;
          }
          .vhost-toast {
            position: fixed;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%) scale(0.8);
            background: rgba(0, 0, 0, 0.8);
            color: #fff;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 13px;
            z-index: 100000;
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28);
            pointer-events: none;
            white-space: nowrap;
          }
          .vhost-toast.show {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        `;
      document.head.appendChild(style);
    }

    createFloatingButton() {
      const btn = document.createElement('div');
      btn.className = 'vhost-btn';
      btn.textContent = 'vHost';
      document.body.appendChild(btn);
      this.floatingButton = btn;

      // 使用命名函数，方便后续清理
      this.dragStartHandler = (e) => this.onDragStart(e);
      this.dragMoveHandler = (e) => this.onDragMove(e);
      this.dragEndHandler = (e) => this.onDragEnd(e);
      this.btnClickHandler = (e) => {
        // 阻止事件冒泡，避免影响页面其他元素
        e.stopPropagation();
        if (!this.dragging) {
          this.togglePanel();
        }
      };

      btn.addEventListener('touchstart', this.dragStartHandler, { passive: false });
      btn.addEventListener('touchmove', this.dragMoveHandler, { passive: false });
      btn.addEventListener('touchend', this.dragEndHandler);
      btn.addEventListener('click', this.btnClickHandler);
    }

    onDragStart(e) {
      this.dragging = true;
      const touch = e.touches[0];
      const rect = this.floatingButton.getBoundingClientRect();
      this.touchOffset.x = touch.clientX - rect.left;
      this.touchOffset.y = touch.clientY - rect.top;
      e.preventDefault();
    }

    onDragMove(e) {
      if (!this.dragging) return;
      const touch = e.touches[0];
      let left = touch.clientX - this.touchOffset.x;
      let top = touch.clientY - this.touchOffset.y;
      const maxLeft = window.innerWidth - this.floatingButton.offsetWidth;
      const maxTop = window.innerHeight - this.floatingButton.offsetHeight;
      left = Math.max(0, Math.min(left, maxLeft));
      top = Math.max(0, Math.min(top, maxTop));
      this.floatingButton.style.left = left + 'px';
      this.floatingButton.style.top = top + 'px';
      this.floatingButton.style.right = 'auto';
      this.floatingButton.style.bottom = 'auto';
      e.preventDefault();
    }

    onDragEnd() {
      if (!this.dragging) return;
      this.dragging = false;
      const rect = this.floatingButton.getBoundingClientRect();
      const leftDist = rect.left;
      const rightDist = window.innerWidth - rect.right;
      if (leftDist < rightDist) {
        this.floatingButton.style.left = '10px';
        this.floatingButton.style.right = 'auto';
      } else {
        this.floatingButton.style.right = '10px';
        this.floatingButton.style.left = 'auto';
      }
      this.floatingButton.style.bottom =
        Math.min(rect.top + rect.height / 2, window.innerHeight - 50) + 'px';
      this.saveButtonPos();
    }

    saveButtonPos() {
      const pos = {
        left: this.floatingButton.style.left,
        right: this.floatingButton.style.right,
        top: this.floatingButton.style.top,
        bottom: this.floatingButton.style.bottom,
      };
      localStorage.setItem('__vhost_btn_pos__', JSON.stringify(pos));
    }

    loadButtonPos() {
      try {
        const pos = JSON.parse(localStorage.getItem('__vhost_btn_pos__'));
        if (!pos) return;

        // 检查位置是否在屏幕可视区域内，防止分辨率变化导致图标“丢失”
        const isOutside = (p) => {
          if (!p) return true;
          const val = parseInt(p);
          return val < -20 || val > Math.max(window.innerWidth, window.innerHeight);
        };

        const isValid =
          !isOutside(pos.left) &&
          !isOutside(pos.top) &&
          !isOutside(pos.right) &&
          !isOutside(pos.bottom);

        if (isValid) {
          ['left', 'right', 'top', 'bottom'].forEach((k) => {
            if (pos[k]) this.floatingButton.style[k] = pos[k];
          });
        } else {
          this.log('Saved position is invalid or outside screen, using default.');
        }
      } catch (e) {
        this.log('Failed to load button position:', e);
      }
    }

    createPanel() {
      const panel = document.createElement('div');
      panel.className = 'vhost-panel';
      panel.innerHTML = `
          <div class="vhost-tabs">
            <div class="vhost-tab active" data-tab="host">Host</div>
            <div class="vhost-tab" data-tab="url">URL</div>
            <div class="vhost-tab" data-tab="setting">Setting</div>
          </div>

          <div class="vhost-tab-content active" data-content="host">
            <div style="margin-bottom: 12px;">
              <label style="margin-bottom: 5px; display: block;">Protocol(协议):</label>
              <div class="vhost-protocol-btns" style="display: flex; gap: 8px; margin-bottom: 8px;">
                <button class="vhost-protocol-btn" data-protocol="http:" style="flex: 1;">http</button>
                <button class="vhost-protocol-btn" data-protocol="https:" style="flex: 1;">https</button>
              </div>
              <div style="display: flex; gap: 8px;">
                <label style="flex: 7;">Host/IP (域名或ip): <input type="text" class="vhost-host" placeholder=" example.com or 127.0.0.1"/></label>
                <label style="flex: 3;">Port(端口): <input type="text" class="vhost-port" placeholder="8080"/></label>
              </div>
            </div>
          </div>

          <div class="vhost-tab-content" data-content="url">
            <div style="margin-bottom: 12px;">
              <label>完整 URL: 
                <input type="text" class="vhost-full-url" placeholder="http://127.0.0.1:8080/path?query=1"/>
              </label>
            </div>
          </div>

          <div class="vhost-tab-content" data-content="setting">
            <div style="margin-bottom: 12px; padding-top: 10px;">
              <button class="vhost-close-floating-btn" style="width: 100%; background-color: #f56c6c;">关闭悬浮按钮</button>
              <div style="margin-top: 8px; font-size: 10px; color: #999; text-align: center;">关闭后，刷新页面即可重新显示</div>
            </div>
          </div>

          <span class="vhost-error" style="display: block; margin-bottom: 8px;"></span>

          <div class="vhost-apply-container" style="margin-top:8px;">
            <button class="vhost-apply">应用</button>
          </div>

          <div class="vhost-current-info" style="margin-top:12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.1);">
            <div style="margin-bottom: 4px; font-size: 11px; color: #999;">当前信息:</div>
            <div style="font-size: 11px; line-height: 1.6;">
              <div>URL: <span class="vhost-current-url"></span></div>
            </div>
          </div>
          <div style="margin-top:8px;">
            <button class="vhost-copy-url">复制当前 URL</button>
            <button class="vhost-refresh">强制刷新</button>
            <button class="vhost-copy-ua">复制 UA</button>
          </div>
        `;
      document.body.appendChild(panel);
      this.panel = panel;

      this.updatePanelInfo();
      this.initProtocolButtons();
      this.initTabs();

      // 使用事件委托，避免影响页面其他元素
      panel.addEventListener('click', (e) => {
        const target = e.target;
        // 阻止事件冒泡到 document
        e.stopPropagation();

        if (target.classList.contains('vhost-apply')) {
          e.preventDefault();
          this.applyAction();
        } else if (target.classList.contains('vhost-copy-url')) {
          e.preventDefault();
          this.copyURL();
        } else if (target.classList.contains('vhost-refresh')) {
          e.preventDefault();
          this.refreshPage();
        } else if (target.classList.contains('vhost-copy-ua')) {
          e.preventDefault();
          this.copyUA();
        } else if (target.classList.contains('vhost-close-floating-btn')) {
          e.preventDefault();
          if (confirm('确定要关闭 VHost 悬浮按钮吗？')) {
            this.closeFloatingButton();
          }
        }
      });
    }

    initTabs() {
      const tabs = this.panel.querySelectorAll('.vhost-tab');
      const contents = this.panel.querySelectorAll('.vhost-tab-content');
      const applyContainer = this.panel.querySelector('.vhost-apply-container');

      tabs.forEach((tab) => {
        tab.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetTab = tab.getAttribute('data-tab');

          tabs.forEach((t) => t.classList.remove('active'));
          tab.classList.add('active');

          contents.forEach((content) => {
            if (content.getAttribute('data-content') === targetTab) {
              content.classList.add('active');
            } else {
              content.classList.remove('active');
            }
          });

          if (applyContainer) {
            applyContainer.style.display = targetTab === 'setting' ? 'none' : 'block';
          }

          // 切换 tab 时清除错误信息
          const errorEl = this.panel.querySelector('.vhost-error');
          if (errorEl) errorEl.textContent = '';
        });
      });
    }

    closeFloatingButton() {
      // 使用 public hide() 方法
      this.hide();
      this.showToast('vHost 悬浮按钮已隐藏，调用 vHostInstance.show() 可恢复');
    }

    applyAction() {
      const activeTab = this.panel.querySelector('.vhost-tab.active').getAttribute('data-tab');
      if (activeTab === 'host') {
        this.applyHost();
      } else {
        this.applyFullUrl();
      }
    }

    applyFullUrl() {
      const urlInput = this.panel.querySelector('.vhost-full-url');
      const url = urlInput.value.trim();
      const errorEl = this.panel.querySelector('.vhost-error');

      if (!url) {
        errorEl.textContent = '请输入完整的 URL';
        return;
      }

      try {
        new URL(url); // 验证 URL 格式
        errorEl.textContent = '';
      } catch (e) {
        errorEl.textContent = 'URL 格式不合法 (请包含协议, eg: http://...)';
        return;
      }

      // 保存表单数据到 localStorage
      this.saveFormData();

      this.log('Navigating to full URL:', url);
      this.showToast('正在跳转...');
      setTimeout(() => {
        location.href = url;
      }, 300);
    }

    initProtocolButtons() {
      const buttons = this.panel.querySelectorAll('.vhost-protocol-btn');

      buttons.forEach((btn) => {
        const protocol = btn.getAttribute('data-protocol');
        // 永远默认选择 http:
        if (protocol === 'http:') {
          btn.classList.add('active');
        }

        btn.addEventListener('click', (e) => {
          // 阻止事件冒泡
          e.stopPropagation();
          e.preventDefault();
          buttons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');
        });
      });
    }

    getSelectedProtocol() {
      const activeBtn = this.panel.querySelector('.vhost-protocol-btn.active');
      return activeBtn ? activeBtn.getAttribute('data-protocol') : location.protocol;
    }

    togglePanel() {
      const isShow = this.panel.classList.toggle('show');
      this.updatePanelInfo();
      this.updateMask(isShow);
      if (isShow) {
        // 弹窗打开时，恢复之前保存的表单数据
        this.restoreFormData();
        
        // 滚动到顶部，确保输入框可见
        setTimeout(() => {
          this.panel.scrollTop = 0;
        }, 100);
      }
    }

    updateMask(show) {
      let mask = document.querySelector('.vhost-mask');
      if (show) {
        // 打开时创建遮罩
        if (!mask) {
          mask = document.createElement('div');
          mask.className = 'vhost-mask';
          document.body.appendChild(mask);
          // 使用事件委托，确保点击遮罩时关闭面板
          mask.addEventListener('click', (e) => {
            // 只处理直接点击遮罩层，不处理子元素事件
            if (e.target === mask && this.panel.classList.contains('show')) {
              this.togglePanel();
            }
          });
        }
      } else {
        // 关闭时移除遮罩，确保不影响页面交互
        if (mask) {
          mask.remove();
        }
      }
    }

    updatePanelInfo() {
      this.panel.querySelector('.vhost-current-url').textContent = location.href;
    }

    /**
     * 保存表单数据到 localStorage
     */
    saveFormData() {
      try {
        const protocol = this.getSelectedProtocol();
        const host = this.panel.querySelector('.vhost-host').value.trim();
        const port = this.panel.querySelector('.vhost-port').value.trim();
        const fullUrl = this.panel.querySelector('.vhost-full-url').value.trim();

        const formData = {
          protocol,
          host,
          port,
          fullUrl,
          savedAt: Date.now(),
        };

        localStorage.setItem('__vhost_form_data__', JSON.stringify(formData));
        this.log('Form data saved to localStorage:', formData);
      } catch (e) {
        this.log('Failed to save form data:', e);
      }
    }

    /**
     * 从 localStorage 恢复表单数据
     */
    restoreFormData() {
      try {
        const savedData = localStorage.getItem('__vhost_form_data__');
        if (!savedData) {
          this.log('No saved form data found.');
          return;
        }

        const formData = JSON.parse(savedData);
        this.log('Restoring form data:', formData);

        // 恢复 protocol
        if (formData.protocol) {
          const buttons = this.panel.querySelectorAll('.vhost-protocol-btn');
          buttons.forEach((btn) => {
            if (btn.getAttribute('data-protocol') === formData.protocol) {
              btn.classList.add('active');
            } else {
              btn.classList.remove('active');
            }
          });
        }

        // 恢复 host 和 port
        if (formData.host) {
          const hostInput = this.panel.querySelector('.vhost-host');
          if (hostInput) hostInput.value = formData.host;
        }
        if (formData.port) {
          const portInput = this.panel.querySelector('.vhost-port');
          if (portInput) portInput.value = formData.port;
        }

        // 恢复 full URL
        if (formData.fullUrl) {
          const urlInput = this.panel.querySelector('.vhost-full-url');
          if (urlInput) urlInput.value = formData.fullUrl;
        }

        this.log('Form data restored successfully.');
      } catch (e) {
        this.log('Failed to restore form data:', e);
      }
    }

    isValidHost(host) {
      const ipRegex =
        /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
      const hostnameRegex = /^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/;
      return ipRegex.test(host) || hostnameRegex.test(host);
    }

    applyHost() {
      const protocol = this.getSelectedProtocol();
      const host = this.panel.querySelector('.vhost-host').value.trim();
      const port = this.panel.querySelector('.vhost-port').value.trim();
      const errorEl = this.panel.querySelector('.vhost-error');

      if (!this.isValidHost(host)) {
        errorEl.textContent = 'Host/IP 不合法';
        return;
      } else {
        errorEl.textContent = '';
      }

      let newUrl = `${protocol}//${host}`;
      if (port) newUrl += `:${port}`;
      newUrl += location.pathname + location.search + location.hash;

      // 保存表单数据到 localStorage
      this.saveFormData();

      this.log('Navigating to:', newUrl);
      this.showToast('正在切换 Host...');
      setTimeout(() => {
        location.href = newUrl;
      }, 100);
    }

    copyURL() {
      navigator.clipboard
        .writeText(location.href)
        .then(() => {
          this.log('URL copied to clipboard');
          this.showToast('URL 已复制');
        })
        .catch((err) => {
          this.log('Failed to copy URL:', err);
          this.showToast('复制失败');
        });
    }

    copyUA() {
      navigator.clipboard
        .writeText(navigator.userAgent)
        .then(() => {
          this.log('UA copied to clipboard');
          this.showToast('UA 已复制');
        })
        .catch((err) => {
          this.log('Failed to copy UA:', err);
          this.showToast('复制失败');
        });
    }

    refreshPage() {
      location.reload(true);
    }

    hookSPA() {
      // 只在面板显示时监听路由变化，避免影响原有路由逻辑
      const pushState = history.pushState;
      const replaceState = history.replaceState;
      const self = this;

      // 保存原始方法，确保可以正确调用
      const originalPushState = pushState.bind(history);
      const originalReplaceState = replaceState.bind(history);

      history.pushState = function (...args) {
        const result = originalPushState(...args);
        // 只在面板显示时更新信息
        if (self.panel && self.panel.classList.contains('show')) {
          self.onRouteChange(args[2]);
        }
        return result;
      };

      history.replaceState = function (...args) {
        const result = originalReplaceState(...args);
        // 只在面板显示时更新信息
        if (self.panel && self.panel.classList.contains('show')) {
          self.onRouteChange(args[2]);
        }
        return result;
      };

      // 使用命名函数，方便后续移除
      this.popstateHandler = () => {
        if (self.panel && self.panel.classList.contains('show')) {
          self.onRouteChange(location.href);
        }
      };
      window.addEventListener('popstate', this.popstateHandler);
    }

    onRouteChange(url) {
      this.log('Route change detected. Target URL:', url || location.href);
      this.updatePanelInfo();
      setTimeout(() => {
        if (location.href === url) {
          this.log('Page navigation may be intercepted by Native WebView');
        }
      }, 500);
    }

    bindCloseEvents() {
      // ESC 关闭弹窗，只在面板显示时处理
      document.addEventListener('keydown', (e) => {
        // 只在面板显示时处理 ESC，避免影响页面其他 ESC 功能
        if (
          e.key === 'Escape' &&
          this.panel &&
          this.panel.classList.contains('show') &&
          !e.defaultPrevented
        ) {
          this.togglePanel();
          e.stopPropagation(); // 阻止事件继续传播
        }
      });
    }
  }

  // 导出类到全局
  window.VHost = VHost;

  // 自动创建单例实例
  window.vHostInstance = new VHost();

  // 提供便捷的全局方法
  window.showVHost = function () {
    window.vHostInstance.show();
  };

  window.hideVHost = function () {
    window.vHostInstance.hide();
  };

  // 兼容旧的自动启用逻辑（可选）
  // 如果检测到开发环境，自动显示
  (function autoShow() {
    try {
      const urlParams = new URLSearchParams(location.search);
      if (urlParams.get('vhost') === '1') {
        // URL 参数强制开启
        window.vHostInstance.show();
        return;
      }

      const forceOpen = localStorage.getItem('__vhost_force_open__') === '1';

      if (forceOpen) {
        window.vHostInstance.show();
      }
    } catch (e) {
      // 静默失败，用户可以手动调用 window.showVHost()
    }
  })();
})();
