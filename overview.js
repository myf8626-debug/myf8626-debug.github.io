const contact = document.querySelector('#contact');
const email = document.querySelector('#address');
const statusText = contact.querySelector('[role=status]');
if (contact.showModal) {
  document.querySelector('[data-contact]').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    statusText.textContent = '';
    contact.showModal();
  });
  contact.addEventListener('click', event => {
    if (event.target !== contact) return;
    const rect = contact.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) contact.close();
  });
  document.querySelector('#copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email.textContent);
      statusText.textContent = '邮箱地址已复制';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      statusText.textContent = '已选中邮箱地址，请手动复制';
    }
  });
}
