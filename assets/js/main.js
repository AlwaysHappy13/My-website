(function () {
  'use strict';

  var cfg = window.SITE_CONFIG || {};
  var username = cfg.githubUsername || 'octocat';
  var email = cfg.email || 'hello@example.com';

  function escapeHtml(str) {
    return String(str == null ? '' : str).replace(/[&<>'"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c];
    });
  }

  function byId(id) { return document.getElementById(id); }

  function initLinks() {
    var mail = byId('email-link');
    var gh = byId('github-link');
    if (mail) mail.href = 'mailto:' + email;
    if (gh) gh.href = 'https://github.com/' + username;
  }

  function initTicker() {
    var skills = (cfg.skills || []).slice();
    var track = byId('ticker-track');
    if (!skills.length || !track) return;
    track.innerHTML = skills.concat(skills).map(function (s) {
      return '<span class="ticker-item">' + escapeHtml(s) + '</span>';
    }).join('');
  }

  function renderTerminalText(text) {
    return escapeHtml(text)
      .replace(/^\[ OK \]/gm, '<span class="ok">[ OK ]</span>')
      .replace(/^\[WARN\]/gm, '<span class="warn">[WARN]</span>')
      .replace(/欢迎来到我的赛博空间/g, '<span class="pink">欢迎来到我的赛博空间</span>');
  }

  function initTerminal() {
    var out = byId('terminal-output');
    if (!out) return;
    var lines = cfg.terminalLines || [];
    var lineIndex = 0;
    var charIndex = 0;
    var current = '';

    function tick() {
      if (lineIndex >= lines.length) return;
      var line = lines[lineIndex];
      if (charIndex < line.length) {
        current += line.charAt(charIndex);
        charIndex++;
        out.innerHTML = renderTerminalText(current);
        setTimeout(tick, 14);
      } else {
        out.innerHTML = renderTerminalText(current + '\n');
        current = '';
        charIndex = 0;
        lineIndex++;
        setTimeout(tick, 260);
      }
    }
    setTimeout(tick, 400);
  }

  function initCopy() {
    var btn = byId('copy-email');
    var note = byId('copy-note');
    if (!btn) return;
    btn.addEventListener('click', function () {
      function done() {
        if (note) note.textContent = '> 邮箱已复制到剪贴板';
        var span = btn.querySelector('span');
        if (span) span.textContent = '✓';
        setTimeout(function () {
          if (note) note.textContent = '';
          if (span) span.textContent = '⧉';
        }, 2200);
      }
      function fallback() {
        var input = document.createElement('textarea');
        input.value = email;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.appendChild(input);
        input.select();
        try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
        document.body.removeChild(input);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  }

  function observeReveals() {
    var nodes = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  function initYear() {
    var el = byId('year');
    if (el) el.textContent = new Date().getFullYear();
  }

  document.addEventListener('DOMContentLoaded', function () {
    initLinks();
    initTicker();
    initTerminal();
    initCopy();
    initYear();
    observeReveals();
  });
})();
