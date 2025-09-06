document.addEventListener('DOMContentLoaded', () => {
  const getCellValue = (tr, idx) => tr.children[idx].innerText || tr.children[idx].textContent;

  const comparer = (idx, asc) => (a, b) => {
    const v1 = getCellValue(a, idx);
    const v2 = getCellValue(b, idx);

    if (idx === 0) {
      return (new Date(v1) - new Date(v2)) * (asc ? 1 : -1);
    }

    const num1 = parseFloat(v1.replace(/[^0-9.-]+/g,""));
    const num2 = parseFloat(v2.replace(/[^0-9.-]+/g,""));
    if (!isNaN(num1) && !isNaN(num2)) {
      return (num1 - num2) * (asc ? 1 : -1);
    }

    return v1.toString().localeCompare(v2) * (asc ? 1 : -1);
  };

  document.querySelectorAll('.data-grid th').forEach(th => {
    th.addEventListener('click', () => {
      const table = th.closest('table');
      const tbody = table.querySelector('tbody');
      const idx = Array.from(th.parentNode.children).indexOf(th);

      const isAsc = th.classList.contains('sorted-asc');
      const isDesc = th.classList.contains('sorted-desc');

      Array.from(table.querySelectorAll('th')).forEach(header => {
        header.classList.remove('sorted-asc', 'sorted-desc');
      });

      let asc;
      if (!isAsc && !isDesc) asc = true;
      else if (isAsc) asc = false;
      else asc = true;

      th.classList.toggle('sorted-asc', asc);
      th.classList.toggle('sorted-desc', !asc);

      Array.from(tbody.querySelectorAll('tr'))
        .sort(comparer(idx, asc))
        .forEach(tr => tbody.appendChild(tr));
    });
  });
});