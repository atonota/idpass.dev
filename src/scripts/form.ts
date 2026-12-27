// Form checks, the subject a visitor brings along, and the topic dropdown. Form.astro loads this module,
// so a page without a form never fetches it.
import { setupComboboxes } from './combobox';

const fill = (text: string, vars: Record<string, string>) => text.replace(/\{(\w+)\}/g, (all, name) => vars[name] ?? all);

function setupForms() {
  for (const form of document.querySelectorAll<HTMLFormElement>('form[data-form]')) {
    form.noValidate = true;
    const data = form.dataset;
    const summary = form.querySelector<HTMLElement>('.error-summary');
    const summaryList = summary?.querySelector('ul');

    // Fields that belong to one contact intent show only for that intent.
    const syncIntent = () => {
      const chosen = form.querySelector<HTMLInputElement>('input[name="intent"]:checked')?.value;
      form.querySelectorAll<HTMLElement>('[data-intent]').forEach((el) => {
        el.hidden = el.dataset.intent !== chosen;
      });
      paintContext();
    };

    // The page the visitor came from passes its intent and record id in the address.
    const params = new URLSearchParams(location.search);
    const topics: Record<string, string> = JSON.parse(data.topics || '{}');
    const intents: Record<string, string> = JSON.parse(data.intents || '{}');
    const intent = params.get('intent');
    if (intent && intents[intent]) {
      const radio = form.querySelector<HTMLInputElement>(`input[name="intent"][value="${intent}"]`);
      if (radio) radio.checked = true;
    }
    let topic = '';
    form.querySelectorAll<HTMLInputElement>('[data-context-field]').forEach((input) => {
      const type = input.dataset.contextField ?? '';
      const value = params.get(`${type}_id`) ?? '';
      if (value && topics[`${type}:${value}`]) {
        input.value = value;
        topic = topics[`${type}:${value}`];
      }
    });
    function paintContext() {
      const box = form.querySelector<HTMLElement>('[data-context]');
      if (!box) return;
      const chosen = form.querySelector<HTMLInputElement>('input[name="intent"]:checked')?.value;
      const parts: string[] = [];
      if (chosen && intents[chosen]) parts.push(fill(data.contextIntent ?? '', { intent: intents[chosen] }));
      if (topic) parts.push(fill(data.contextTopic ?? '', { topic }));
      box.textContent = parts.join(' ');
      box.hidden = parts.length === 0;
    }
    form.querySelectorAll<HTMLInputElement>('input[name="intent"]').forEach((r) => r.addEventListener('change', syncIntent));
    syncIntent();

    const setError = (field: HTMLElement, message: string) => {
      const errorId = field.getAttribute('aria-describedby')?.split(' ').find((id) => id.endsWith('-error'));
      const box = errorId ? document.getElementById(errorId) : null;
      if (box) box.textContent = message;
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) field.setAttribute('aria-invalid', message ? 'true' : 'false');
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const errors: Array<{ target: HTMLElement; message: string }> = [];
      for (const group of form.querySelectorAll<HTMLFieldSetElement>('fieldset[data-required]')) {
        const checked = group.querySelector('input:checked');
        const message = checked ? '' : fill(data.errorChoice ?? '', { field: group.dataset.label ?? '' });
        setError(group, message);
        // A radio group shown as a combobox takes the focus and the invalid state there.
        const combo = group.querySelector<HTMLElement>('[role="combobox"]');
        combo?.setAttribute('aria-invalid', message ? 'true' : 'false');
        if (message) errors.push({ target: combo ?? (group.querySelector('input') as HTMLElement), message });
      }
      for (const field of form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[data-label], textarea[data-label]')) {
        if (field.closest<HTMLElement>('[data-intent]')?.hidden) continue;
        const value = field.value.trim();
        let message = '';
        if (field.required && !value) message = fill(data.errorRequired ?? '', { field: field.dataset.label ?? '' });
        else if (value && field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = data.errorEmail ?? '';
        setError(field, message);
        if (message) errors.push({ target: field, message });
      }
      const consent = form.querySelector<HTMLInputElement>('[data-consent]');
      if (consent) {
        const message = consent.checked ? '' : data.errorConsent ?? '';
        setError(consent, message);
        if (message) errors.push({ target: consent, message });
      }
      if (errors.length && summary && summaryList) {
        summaryList.replaceChildren(
          ...errors.map(({ target, message }) => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${target.id}`;
            a.textContent = message;
            a.addEventListener('click', (e) => {
              e.preventDefault();
              target.focus();
            });
            li.append(a);
            return li;
          }),
        );
        summary.hidden = false;
        summary.focus();
        return;
      }
      if (summary) summary.hidden = true;
      form.submit();
    });
  }
}

setupForms();
setupComboboxes();
