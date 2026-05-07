(function () {
  'use strict';

  var STORAGE_KEY = 'aod-lang';
  var currentLang = localStorage.getItem(STORAGE_KEY) || 'zh';

  var translations = {
    zh: {
      // Header section
      '沙漠風情': '沙漠風情',

      // Hero poem lines
      '有 一 天 心 出 走 了': '有 一 天 心 出 走 了',
      '心 看 到 了 山': '心 看 到 了 山',
      '心 看 到 了 海': '心 看 到 了 海',
      '心 好 快 樂': '心 好 快 樂',

      // Tagline
      '台東花蓮之間 沙漠屋坐落無名海灘': '台東花蓮之間 沙漠屋坐落無名海灘',

      // Nav links
      '交通指引 ✚': '交通指引 ✚',
      '房型 ✚': '房型 ✚',
      '訂房 ✚': '訂房 ✚',
      '民宿系列 ✚': '民宿系列 ✚',
      '雙濱在地文化 ✚': '雙濱在地文化 ✚',

      // Footer
      'Copyright © 2026 沙漠風情官網': 'Copyright © 2026 沙漠風情官網',
      '保留一切權利': '保留一切權利',
    },
    en: {
      // Header section
      '沙漠風情': 'Art of Desert',

      // Hero poem lines
      '有 一 天 心 出 走 了': 'One day, the heart wandered away',
      '心 看 到 了 山': 'The heart saw mountains',
      '心 看 到 了 海': 'The heart saw the sea',
      '心 好 快 樂': 'The heart was overjoyed',

      // Tagline
      '台東花蓮之間 沙漠屋坐落無名海灘': 'Between Taitung and Hualien, the Desert House sits on a nameless beach',

      // Nav links
      '交通指引 ✚': 'Location / Directions ✚',
      '房型 ✚': 'Room Types ✚',
      '訂房 ✚': 'Reservations ✚',
      '民宿系列 ✚': 'Accommodation Series ✚',
      '雙濱在地文化 ✚': 'Shuangbin Local Culture ✚',

      // Footer
      'Copyright © 2026 沙漠風情官網': 'Copyright © 2026 Art of Desert',
      '保留一切權利': 'All Rights Reserved',
    }
  };

  function getTextMap(lang) {
    var map = {};
    var zhKeys = Object.keys(translations.zh);
    for (var i = 0; i < zhKeys.length; i++) {
      var zhText = translations.zh[zhKeys[i]];
      var enText = translations.en[zhKeys[i]];
      if (lang === 'en') {
        map[zhText] = enText;
      } else {
        map[enText] = zhText;
      }
    }
    return map;
  }

  function translateNode(node, map) {
    if (node.nodeType === Node.TEXT_NODE) {
      var trimmed = node.textContent.trim();
      if (trimmed && map[trimmed] !== undefined) {
        node.textContent = node.textContent.replace(trimmed, map[trimmed]);
      }
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      // Skip our own toggle button
      if (node.id === 'aod-lang-toggle') return;
      for (var i = 0; i < node.childNodes.length; i++) {
        translateNode(node.childNodes[i], map);
      }
    }
  }

  function translatePage(lang) {
    var map = getTextMap(lang);
    var containers = document.querySelectorAll('.elementor-widget-container, .ast-footer-copyright');
    for (var i = 0; i < containers.length; i++) {
      translateNode(containers[i], map);
    }
    // Also handle anchor text in nav sections
    var anchors = document.querySelectorAll('a');
    for (var j = 0; j < anchors.length; j++) {
      translateNode(anchors[j], map);
    }
  }

  function createToggleButton() {
    var btn = document.createElement('button');
    btn.id = 'aod-lang-toggle';
    btn.setAttribute('aria-label', 'Switch language');
    btn.textContent = currentLang === 'zh' ? 'EN' : '中';
    btn.addEventListener('click', function () {
      currentLang = currentLang === 'zh' ? 'en' : 'zh';
      localStorage.setItem(STORAGE_KEY, currentLang);
      btn.textContent = currentLang === 'zh' ? 'EN' : '中';
      // Re-run full translation from scratch by reloading page with stored pref
      location.reload();
    });
    return btn;
  }

  function injectButton() {
    var section = document.querySelector('[data-id="aeacba3"]');
    if (!section) return;
    var container = section.querySelector('.elementor-container');
    if (!container) return;

    container.classList.add('aod-header-row');

    var btn = createToggleButton();
    container.appendChild(btn);
  }

  function init() {
    injectButton();
    if (currentLang === 'en') {
      translatePage('en');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
