document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.code-copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const wrap = btn.closest('.code-block-wrap');
      const pre = wrap?.querySelector('pre');
      if (!pre) return;

      const text = pre.innerText.trim();
      const label = btn.querySelector('.code-copy-btn-label');

      try {
        await navigator.clipboard.writeText(text);
        btn.classList.add('copied');
        if (label) label.textContent = 'Copied';
        setTimeout(() => {
          btn.classList.remove('copied');
          if (label) label.textContent = 'Copy';
        }, 2000);
      } catch {
        if (label) label.textContent = 'Failed';
        setTimeout(() => {
          if (label) label.textContent = 'Copy';
        }, 2000);
      }
    });
  });

  // Side-by-side comparison carousels
  document.querySelectorAll('[data-compare-carousel]').forEach((carousel) => {
    const slides = Array.from(carousel.querySelectorAll('.compare-slide'));
    const label = carousel.querySelector('.compare-label');
    let index = 0;

    const show = (i) => {
      index = (i + slides.length) % slides.length;
      slides.forEach((slide, n) => {
        slide.hidden = n !== index;
        slide.classList.toggle('is-active', n === index);
      });
      if (label) label.textContent = `${slides[index].dataset.label} (${index + 1} / ${slides.length})`;
    };

    carousel.querySelector('[data-compare-prev]')?.addEventListener('click', () => show(index - 1));
    carousel.querySelector('[data-compare-next]')?.addEventListener('click', () => show(index + 1));
    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
    show(0);
  });

  // Click-to-zoom: click an image to enlarge it, click again (or press Escape) to close
  const zoomables = document.querySelectorAll('.compare-zoomable');
  if (zoomables.length) {
    const overlay = document.createElement('div');
    overlay.className = 'zoom-overlay';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = '<img alt=""><div class="zoom-overlay-caption"></div>';
    document.body.appendChild(overlay);
    const zoomImg = overlay.querySelector('img');
    const zoomCaption = overlay.querySelector('.zoom-overlay-caption');

    const close = () => {
      overlay.hidden = true;
      document.body.classList.remove('zoom-open');
    };

    zoomables.forEach((img) => {
      img.addEventListener('click', () => {
        zoomImg.src = img.currentSrc || img.src;
        zoomImg.alt = img.alt;
        zoomCaption.textContent = img.alt;
        overlay.hidden = false;
        document.body.classList.add('zoom-open');
      });
    });
    overlay.addEventListener('click', close);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !overlay.hidden) close();
    });
  }
});
