// Select-only combobox (WAI-ARIA APG pattern) on top of a radio group. The radios keep the value and
// the form logic; the combobox only checks one of them. Focus stays on the combobox while the list is
// open (aria-activedescendant), so closing the list always leaves focus where it was.

const CHEVRON =
  '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';

export function setupComboboxes() {
  document.querySelectorAll<HTMLFieldSetElement>('fieldset[data-combo]').forEach((group, n) => build(group, n));
}

function build(group: HTMLFieldSetElement, n: number) {
  const radios = Array.from(group.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
  const choices = group.querySelector<HTMLElement>('.choices');
  const legend = group.querySelector('legend');
  if (!radios.length || !choices || !legend) return;
  const base = `combo-${n}`;
  const labels = radios.map((r) => r.closest('label')?.querySelector('.choice-text')?.textContent?.trim() ?? r.value);

  const combo = document.createElement('div');
  combo.className = 'combo';
  const box = document.createElement('div');
  box.className = 'combo-input';
  box.id = `${base}-input`;
  box.tabIndex = 0;
  box.setAttribute('role', 'combobox');
  box.setAttribute('aria-haspopup', 'listbox');
  box.setAttribute('aria-expanded', 'false');
  box.setAttribute('aria-controls', `${base}-list`);
  box.setAttribute('aria-labelledby', `${legend.id} ${box.id}`);
  const described = group.getAttribute('aria-describedby');
  if (described) box.setAttribute('aria-describedby', described);
  box.setAttribute('aria-required', 'true');
  const value = document.createElement('span');
  value.className = 'combo-value';
  box.append(value);
  box.insertAdjacentHTML('beforeend', CHEVRON);

  const list = document.createElement('div');
  list.className = 'combo-list';
  list.id = `${base}-list`;
  list.setAttribute('role', 'listbox');
  list.setAttribute('aria-labelledby', legend.id);
  list.tabIndex = -1;
  list.hidden = true;
  const options = labels.map((label, i) => {
    const o = document.createElement('div');
    o.className = 'combo-option';
    o.id = `${base}-opt-${i}`;
    o.setAttribute('role', 'option');
    o.textContent = label;
    list.append(o);
    return o;
  });
  combo.append(box, list);
  choices.hidden = true;
  choices.after(combo);

  let active = Math.max(0, radios.findIndex((r) => r.checked));
  let typed = '';
  let typedAt = 0;
  const selected = () => radios.findIndex((r) => r.checked);
  const paint = () => {
    const sel = selected();
    value.textContent = sel >= 0 ? labels[sel] : group.dataset.placeholder ?? '';
    value.classList.toggle('is-placeholder', sel < 0);
    options.forEach((o, i) => {
      o.setAttribute('aria-selected', String(i === sel));
      o.classList.toggle('is-active', i === active);
    });
  };
  const isOpen = () => box.getAttribute('aria-expanded') === 'true';
  const setActive = (i: number) => {
    active = Math.min(options.length - 1, Math.max(0, i));
    box.setAttribute('aria-activedescendant', options[active].id);
    paint();
    const o = options[active];
    if (o.offsetTop < list.scrollTop) list.scrollTop = o.offsetTop;
    else if (o.offsetTop + o.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = o.offsetTop + o.offsetHeight - list.clientHeight;
  };
  const open = (to?: number) => {
    list.hidden = false;
    box.setAttribute('aria-expanded', 'true');
    setActive(to ?? Math.max(0, selected()));
  };
  const close = () => {
    list.hidden = true;
    box.setAttribute('aria-expanded', 'false');
    box.removeAttribute('aria-activedescendant');
  };
  const choose = (i: number) => {
    const radio = radios[i];
    if (!radio.checked) {
      radio.checked = true;
      radio.dispatchEvent(new Event('change', { bubbles: true }));
    }
    active = i;
    paint();
  };
  const match = (key: string) => {
    const now = Date.now();
    typed = now - typedAt > 600 ? key : typed + key;
    typedAt = now;
    const lower = typed.toLocaleLowerCase();
    const start = isOpen() ? active + (typed.length === 1 ? 1 : 0) : Math.max(0, selected());
    for (let k = 0; k < options.length; k += 1) {
      const i = (start + k) % options.length;
      if (labels[i].toLocaleLowerCase().startsWith(lower)) return i;
    }
    return -1;
  };

  box.addEventListener('click', () => (isOpen() ? close() : open()));
  box.addEventListener('keydown', (e) => {
    const { key, altKey } = e;
    if (!isOpen()) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' ', 'Home', 'End'].includes(key)) {
        e.preventDefault();
        if (key === 'Home') open(0);
        else if (key === 'End') open(options.length - 1);
        else open();
        return;
      }
    } else {
      switch (key) {
        case 'ArrowDown':
          e.preventDefault();
          return setActive(active + 1);
        case 'ArrowUp':
          e.preventDefault();
          if (altKey) {
            choose(active);
            return close();
          }
          return setActive(active - 1);
        case 'Home':
          e.preventDefault();
          return setActive(0);
        case 'End':
          e.preventDefault();
          return setActive(options.length - 1);
        case 'PageDown':
          e.preventDefault();
          return setActive(active + 10);
        case 'PageUp':
          e.preventDefault();
          return setActive(active - 10);
        case 'Enter':
        case ' ':
          e.preventDefault();
          choose(active);
          return close();
        case 'Escape':
          e.preventDefault();
          e.stopPropagation();
          return close();
        case 'Tab':
          choose(active);
          return close();
      }
    }
    if (key.length === 1 && !e.ctrlKey && !e.metaKey && !altKey && key !== ' ') {
      const i = match(key);
      if (i >= 0) {
        if (!isOpen()) open(i);
        else setActive(i);
      }
    }
  });
  box.addEventListener('blur', (e) => {
    if (!list.contains(e.relatedTarget as Node)) close();
  });
  // A pointer press on an option keeps focus on the combobox.
  list.addEventListener('pointerdown', (e) => e.preventDefault());
  options.forEach((o, i) =>
    o.addEventListener('click', () => {
      choose(i);
      close();
      box.focus();
    }),
  );
  radios.forEach((r) => r.addEventListener('change', paint));
  paint();
}
