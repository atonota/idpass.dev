// Tables on narrow screens (owner's decision, 25 December 2026): a table that does not fit its box is
// never scrolled sideways. Each body row becomes one item of a list. Tapping an item opens a sheet from
// the bottom that covers 80% of the screen and shows every column of that row.
// The table stays in the page, out of sight, so its width can still be measured. When the box grows
// wide enough the table comes back and the list goes away. Without script the table scrolls in its box.

const SHEET_ID = 'table-sheet';
// Safari does not focus a button on click, so the sheet remembers which item opened it.
let opener: HTMLElement | null = null;

function cellsOf(row: HTMLTableRowElement) {
  return Array.from(row.cells);
}

function headersOf(table: HTMLTableElement): string[] {
  const head = table.tHead?.rows[0] ?? table.rows[0];
  return head ? cellsOf(head).map((c) => c.textContent?.trim() ?? '') : [];
}

function bodyRowsOf(table: HTMLTableElement): HTMLTableRowElement[] {
  const bodies = Array.from(table.tBodies);
  const rows = bodies.flatMap((b) => Array.from(b.rows));
  return table.tHead ? rows : rows.slice(1);
}

function sheet(closeLabel: string) {
  let dialog = document.getElementById(SHEET_ID) as HTMLDialogElement | null;
  if (dialog) return dialog;
  dialog = document.createElement('dialog');
  dialog.id = SHEET_ID;
  dialog.className = 'table-sheet';
  dialog.setAttribute('aria-labelledby', `${SHEET_ID}-title`);
  dialog.innerHTML =
    `<div class="table-sheet__bar"><h2 class="table-sheet__title" id="${SHEET_ID}-title"></h2>` +
    `<button type="button" class="table-sheet__close" data-sheet-close></button></div>` +
    `<dl class="table-sheet__list"></dl>`;
  const close = dialog.querySelector<HTMLButtonElement>('[data-sheet-close]')!;
  close.textContent = closeLabel;
  const shut = () => {
    if (!dialog!.open || dialog!.classList.contains('is-closing')) return;
    dialog!.classList.remove('is-open');
    dialog!.classList.add('is-closing');
    const done = () => {
      dialog!.classList.remove('is-closing');
      dialog!.close();
      opener?.focus();
      opener = null;
    };
    const ms = parseFloat(getComputedStyle(dialog!).transitionDuration) * 1000 || 0;
    window.setTimeout(done, ms);
  };
  close.addEventListener('click', shut);
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    shut();
  });
  // A tap on the dimmed page above the sheet closes it.
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) shut();
  });
  document.body.append(dialog);
  return dialog;
}

function openSheet(dialog: HTMLDialogElement, title: string, headers: string[], row: HTMLTableRowElement, from: HTMLElement) {
  opener = from;
  dialog.querySelector('.table-sheet__title')!.textContent = title;
  const list = dialog.querySelector('.table-sheet__list')!;
  // The first cell names the row and becomes the title. It is shown again only when it holds more
  // than its name, such as the link and summary of a job.
  const cells = cellsOf(row);
  const first = cells[0];
  const shown = first.querySelector('a') || first.children.length > 1 ? cells : cells.slice(1);
  const offset = cells.length - shown.length;
  list.replaceChildren(
    ...shown.flatMap((cell, i) => {
      const dt = document.createElement('dt');
      dt.textContent = headers[i + offset] ?? '';
      const dd = document.createElement('dd');
      dd.append(...Array.from(cell.childNodes).map((n) => n.cloneNode(true)));
      return [dt, dd];
    }),
  );
  dialog.showModal();
  list.scrollTop = 0;
  requestAnimationFrame(() => dialog.classList.add('is-open'));
}

function buildList(box: HTMLElement, table: HTMLTableElement, dialog: HTMLDialogElement) {
  const headers = headersOf(table);
  const list = document.createElement('ul');
  list.className = 'table-list';
  list.setAttribute('role', 'list');
  const label = box.getAttribute('aria-label');
  if (label) list.setAttribute('aria-label', label);
  for (const row of bodyRowsOf(table)) {
    const cells = cellsOf(row);
    if (!cells.length) continue;
    const title = (cells[0].querySelector('a') ?? cells[0]).textContent?.trim() ?? '';
    const li = document.createElement('li');
    // Row data such as data-level follows the row, so filters that hide rows also hide items.
    Object.assign(li.dataset, row.dataset);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'table-list__item';
    button.setAttribute('aria-haspopup', 'dialog');
    button.innerHTML = '<span class="table-list__label"></span><span class="table-list__chevron" aria-hidden="true"></span>';
    button.querySelector('.table-list__label')!.textContent = title;
    button.addEventListener('click', () => openSheet(dialog, title, headers, row, button));
    li.append(button);
    list.append(li);
  }
  return list;
}

export function setupTableLists() {
  const boxes = Array.from(document.querySelectorAll<HTMLElement>('.table-wrap'));
  if (!boxes.length || !('ResizeObserver' in window) || !('HTMLDialogElement' in window)) return;
  const closeLabel = document.documentElement.dataset.tableClose ?? '';
  const dialog = sheet(closeLabel);
  const check = (box: HTMLElement) => {
    const table = box.querySelector('table');
    if (!table) return;
    const overflows = box.scrollWidth > box.clientWidth + 1;
    let list = box.previousElementSibling as HTMLElement | null;
    if (!list?.classList.contains('table-list')) list = null;
    if (overflows && !list) {
      list = buildList(box, table, dialog);
      box.before(list);
    }
    if (list) list.hidden = !overflows;
    box.classList.toggle('is-listed', overflows);
    box.toggleAttribute('inert', overflows);
    if (overflows) box.setAttribute('aria-hidden', 'true');
    else box.removeAttribute('aria-hidden');
  };
  const observer = new ResizeObserver((entries) => entries.forEach((e) => check(e.target as HTMLElement)));
  boxes.forEach((box) => {
    check(box);
    observer.observe(box);
  });
}
