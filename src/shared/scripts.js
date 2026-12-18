/* ==========================================================================
   DỰ ÁN LỊCH SỬ VIỆT NAM — LOGIC HỆ THỐNG DÙNG CHUNG (SHARED JS)
   ========================================================================== */

// ── Cấu hình Font chữ mở rộng cho Tailwind CDN ──
window.tailwind = window.tailwind || {};
window.tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        'sans': ['Be Vietnam Pro', 'system-ui', 'sans-serif'],
        'serif': ['Noto Serif', 'Georgia', 'serif'],
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', () => {
  
  // ── 1. Logic Thanh Tiến Trình Đọc (Reading Progress Bar) ──
  const bar = document.getElementById('progress-bar');
  if (bar) {
    const updateProgressBar = () => {
      const scrollTop = document.documentElement.scrollTop;
      const docH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      bar.style.width = docH > 0 ? (scrollTop / docH * 100) + '%' : '0%';
    };
    
    window.addEventListener('scroll', updateProgressBar, { passive: true });
    updateProgressBar(); // Chạy ngay lập tức để đồng bộ trạng thái khi tải trang
  }

  // ── 2. Logic IntersectionObserver cho Hiệu ứng Cuộn Xuất Hiện (Scroll Fade-In) ──
  const fadeElements = document.querySelectorAll('.fade-in, .fade-section');
  if (fadeElements.length > 0) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });

    fadeElements.forEach(el => io.observe(el));

    // Kích hoạt hiển thị ngay cho các phần tử đã xuất hiện trong khung nhìn ban đầu
    setTimeout(() => {
      fadeElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('visible');
        }
      });
    }, 100);
  }

  // ── 3. Logic Toggle Menu Hamburger trên Thiết bị Di Động ──
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const closeIcon = document.getElementById('close-icon');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        if (hamburgerIcon) hamburgerIcon.classList.replace('block', 'hidden');
        if (closeIcon) closeIcon.classList.replace('hidden', 'block');
      } else {
        mobileMenu.classList.add('hidden');
        if (hamburgerIcon) hamburgerIcon.classList.replace('hidden', 'block');
        if (closeIcon) closeIcon.classList.replace('block', 'hidden');
      }
    });

    // Tự động đóng menu khi click vào bất kỳ liên kết điều hướng nào
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        if (hamburgerIcon) hamburgerIcon.classList.replace('hidden', 'block');
        if (closeIcon) closeIcon.classList.replace('block', 'hidden');
      });
    });
  }

  // ── 4. Bố cục Đặc san Hướng A: Tự động tạo Mục lục nổi (Sticky TOC) + ScrollSpy cho trang Bài học & Nhân vật ──
  if (document.body.classList.contains('page-article')) {
    const main = document.querySelector('main');
    if (main) {
      const sections = Array.from(main.querySelectorAll(':scope > section'));
      if (sections.length >= 2) {
        const shell = document.createElement('div');
        shell.className = 'article-editorial-shell';

        const toc = document.createElement('aside');
        toc.className = 'article-toc';
        toc.setAttribute('aria-label', 'Mục lục bài viết');

        const tocHeading = document.createElement('div');
        tocHeading.className = 'article-toc-title';
        tocHeading.textContent = 'Trong bài này';
        toc.appendChild(tocHeading);

        const tocNav = document.createElement('nav');
        tocNav.className = 'article-toc-nav';

        const contentCol = document.createElement('div');
        contentCol.className = 'article-content-col';

        const tocLinks = [];
        const trackedSections = [];

        // Move everything after <header> into contentCol
        const header = main.querySelector(':scope > header');
        const nodesToMove = [];
        let node = header ? header.nextSibling : main.firstChild;
        while (node) {
          nodesToMove.push(node);
          node = node.nextSibling;
        }
        nodesToMove.forEach(n => contentCol.appendChild(n));

        sections.forEach((sec, idx) => {
          if (!sec.id) sec.id = `muc-${idx + 1}`;
          const eyebrow = sec.querySelector(':scope > div.uppercase, :scope > div.text-xs');
          const h2 = sec.querySelector('h2');
          let label = '';
          if (eyebrow && eyebrow.textContent.trim().length > 0 && eyebrow.textContent.trim().length < 48) {
            label = eyebrow.textContent.trim().replace(/\s*—\s*/g, ' · ');
          } else if (h2) {
            label = h2.textContent.trim();
          }
          if (!label) return;

          const a = document.createElement('a');
          a.href = `#${sec.id}`;
          a.className = 'article-toc-link' + (tocLinks.length === 0 ? ' is-active' : '');
          a.textContent = label;
          a.dataset.tocTarget = sec.id;
          tocNav.appendChild(a);
          tocLinks.push(a);
          trackedSections.push(sec);
        });

        if (tocLinks.length >= 2) {
          toc.appendChild(tocNav);
          shell.appendChild(toc);
          shell.appendChild(contentCol);
          main.appendChild(shell);

          // ScrollSpy tô đậm mục đang đọc
          if ('IntersectionObserver' in window) {
            const setActive = (id) => {
              tocLinks.forEach(link => {
                link.classList.toggle('is-active', link.dataset.tocTarget === id);
              });
            };
            const spy = new IntersectionObserver((entries) => {
              const visible = entries
                .filter(e => e.isIntersecting)
                .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
              if (visible.length) setActive(visible[0].target.id);
            }, { rootMargin: '-96px 0px -62% 0px', threshold: 0 });
            trackedSections.forEach(s => spy.observe(s));
          }
        }
      }
    }
  }
});
