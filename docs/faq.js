for (const figure of document.querySelectorAll('.diagram')) {
    const button = figure.querySelector('button');
    const variants = [...figure.querySelectorAll('.diagram-frame a')];
    figure.classList.add('enhanced');
    button.hidden = false;
    variants[1].hidden = true;
    button.addEventListener('click', () => {
        const measured = button.getAttribute('aria-pressed') !== 'true';
        button.setAttribute('aria-pressed', String(measured));
        variants.forEach((variant, index) => { variant.hidden = index !== Number(measured); });
    });
}
if (navigator.clipboard && window.isSecureContext) {
    for (const pre of document.querySelectorAll('pre')) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'copy';
        button.textContent = 'Copy';
        button.setAttribute('aria-label', 'Copy code example');
        button.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(pre.querySelector('code').textContent);
                button.textContent = 'Copied';
            } catch { button.textContent = 'Select and copy manually'; }
            setTimeout(() => { button.textContent = 'Copy'; }, 2000);
        });
        pre.append(button);
    }
}

// Header height can change with zoom, font size, and narrow layouts.
const faqHeader = document.querySelector('body > header');
if (faqHeader) {
    const updateHeaderHeight = () => {
        document.documentElement.style.setProperty('--faq-header-height', `${faqHeader.getBoundingClientRect().height}px`);
    };
    updateHeaderHeight();
    new ResizeObserver(updateHeaderHeight).observe(faqHeader);
}
