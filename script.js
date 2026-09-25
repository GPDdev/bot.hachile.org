const status = document.querySelector('#copy-status');
let statusTimer;

document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      status.textContent = `已复制 QQ 号 ${button.dataset.copy}`;
    } catch {
      status.textContent = `复制失败，请手动记录 ${button.dataset.copy}`;
    }
    status.classList.add('visible');
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => status.classList.remove('visible'), 3000);
  });
});
