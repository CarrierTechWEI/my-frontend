/**
 * my-frontend —— 原生 JavaScript 入口
 *
 * 两个小功能：
 *   1. 计数器：点击加一，数值存进 localStorage，刷新后仍然保留。
 *   2. 主题切换：亮色 / 深色，同样会被记住，并跟随系统偏好作为初始值。
 */

(function () {
  "use strict";

  // ---------------------------------------------------------------------------
  // 工具函数
  // ---------------------------------------------------------------------------

  /** 安全地读取 localStorage：隐私模式下可能抛异常，这里兜底返回 null。 */
  function readStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  /** 安全地写入 localStorage。 */
  function writeStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      /* 忽略：存储不可用时功能降级为「仅本次会话有效」 */
    }
  }

  // ---------------------------------------------------------------------------
  // 功能一：计数器
  // ---------------------------------------------------------------------------

  const COUNT_KEY = "my-frontend:count";
  const countButton = document.getElementById("count-button");
  const countOutput = document.getElementById("count-output");
  const resetButton = document.getElementById("reset-button");

  /** 从存储中读出计数，非法值一律归零。 */
  function loadCount() {
    const stored = Number.parseInt(readStorage(COUNT_KEY) ?? "", 10);
    return Number.isFinite(stored) && stored >= 0 ? stored : 0;
  }

  let count = loadCount();

  /** 把当前计数渲染到页面，并播放一次缩放动画。 */
  function renderCount() {
    countOutput.textContent = String(count);

    countOutput.classList.remove("bump");
    // 强制回流，让同一个动画可以连续触发
    void countOutput.offsetWidth;
    countOutput.classList.add("bump");
  }

  if (countButton && countOutput) {
    countOutput.textContent = String(count);

    countButton.addEventListener("click", function () {
      count += 1;
      writeStorage(COUNT_KEY, String(count));
      renderCount();
    });
  }

  if (resetButton) {
    resetButton.addEventListener("click", function () {
      count = 0;
      writeStorage(COUNT_KEY, "0");
      renderCount();
    });
  }

  // ---------------------------------------------------------------------------
  // 功能二：主题切换
  // ---------------------------------------------------------------------------

  const THEME_KEY = "my-frontend:theme";
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  /** 决定初始主题：优先用户上次的选择，其次跟随系统。 */
  function initialTheme() {
    const saved = readStorage(THEME_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    return darkQuery.matches ? "dark" : "light";
  }

  /** 应用主题，同时更新按钮外观与无障碍标签。 */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (themeToggle) {
      const isDark = theme === "dark";
      themeToggle.firstElementChild.textContent = isDark ? "☀️" : "🌙";
      themeToggle.setAttribute("aria-label", isDark ? "切换亮色模式" : "切换深色模式");
      themeToggle.title = themeToggle.getAttribute("aria-label");
    }
  }

  applyTheme(initialTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      writeStorage(THEME_KEY, next);
    });
  }

  // 用户没有手动选择过主题时，跟随系统设置的实时变化
  darkQuery.addEventListener("change", function (event) {
    if (!readStorage(THEME_KEY)) {
      applyTheme(event.matches ? "dark" : "light");
    }
  });
})();
