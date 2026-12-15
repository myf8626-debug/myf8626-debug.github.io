const contact = document.querySelector('#contact');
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
  for (const button of contact.querySelectorAll('[data-copy]')) {
    const field = document.getElementById(button.dataset.copy);
    const label = field.id === 'phone' ? '手机号' : '邮箱地址';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(field.textContent);
        statusText.textContent = label + '已复制';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(field);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        statusText.textContent = '已选中' + label + '，请手动复制';
      }
    });
  }
}
