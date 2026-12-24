document.addEventListener('DOMContentLoaded', () => {
    const copyBtn = document.getElementById('copy-tag-btn');
    const toast = document.getElementById('toast');

    if (copyBtn && toast) {
        copyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText('@WewelsOff').then(() => {
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 2200);
            });
        });
    }
});
