// Small progressive enhancements. Everything on the page works without this file.

const root = document.documentElement;

/* Theme ------------------------------------------------------------------ */
type Theme = 'light' | 'dark';
const themeButtons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');

function setTheme(theme: Theme, persist: boolean) {
  root.setAttribute('data-theme', theme);
  root.classList.toggle('dark', theme === 'dark');
  if (persist) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* storage can be unavailable (private mode); the choice then lasts for this page only */
    }
  }
  themeButtons.forEach((button) =>
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'),
  );
}

setTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
themeButtons.forEach((button) =>
  button.addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true)),
);

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (event) => {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem('theme');
  } catch {
    /* ignore */
  }
  if (!saved) setTheme(event.matches ? 'dark' : 'light', false);
});

/* Header hairline once the page scrolls ---------------------------------- */
const header = document.querySelector<HTMLElement>('[data-site-header]');
const onScroll = () => header?.toggleAttribute('data-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* Copy email -------------------------------------------------------------- */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((button) => {
  const label = button.querySelector<HTMLElement>('[data-copy-label]');
  const status = document.querySelector<HTMLElement>('[data-copy-status]');
  let timer: number | undefined;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy ?? '');
      if (label) label.textContent = 'Copied';
      if (status) status.textContent = 'Email address copied to the clipboard.';
    } catch {
      if (label) label.textContent = 'Copy failed';
      if (status) status.textContent = 'Could not copy. Select the email address and copy it manually.';
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => {
      if (label) label.textContent = 'Copy';
    }, 2200);
  });
});

/* Contact form (posts to a Google Apps Script that writes to a sheet) ------ */
const form = document.querySelector<HTMLFormElement>('#contact-form');

if (form) {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const fields = Array.from(form.querySelectorAll<HTMLElement>('[data-field]'));

  const control = (field: HTMLElement) => field.querySelector<HTMLInputElement | HTMLTextAreaElement>('input, textarea');

  // HeroUI styles invalid fields through data-invalid="true" and reveals .field-error with data-visible.
  function showError(field: HTMLElement, invalid: boolean) {
    const input = control(field);
    const error = field.querySelector<HTMLElement>('[data-error]');
    for (const el of [field, input]) {
      if (!el) continue;
      if (invalid) el.setAttribute('data-invalid', 'true');
      else el.removeAttribute('data-invalid');
    }
    input?.setAttribute('aria-invalid', String(invalid));
    error?.toggleAttribute('data-visible', invalid);
  }

  fields.forEach((field) => {
    const input = control(field);
    input?.addEventListener('input', () => {
      if (field.hasAttribute('data-invalid') && input.checkValidity()) showError(field, false);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (status) status.textContent = '';

    let firstInvalid: HTMLInputElement | HTMLTextAreaElement | null = null;
    for (const field of fields) {
      const input = control(field);
      if (!input) continue;
      input.value = input.value.trim();
      const invalid = !input.checkValidity();
      showError(field, invalid);
      if (invalid && !firstInvalid) firstInvalid = input;
    }
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = new FormData(form);
    if (data.get('honeypot')) return; // bots fill the hidden field
    data.delete('honeypot');
    data.append('formDataNameOrder', JSON.stringify(Array.from(data.keys())));
    data.append('formGoogleSheetName', 'responses');
    data.append('formGoogleSendEmail', form.dataset.email ?? '');

    if (submit) {
      submit.disabled = true;
      submit.textContent = 'Sending…';
    }

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new URLSearchParams(data as unknown as Record<string, string>),
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });
      if (!response.ok) throw new Error(`Request failed with ${response.status}`);
      form.reset();
      if (status) status.textContent = 'Message sent. I’ll reply by email.';
    } catch {
      if (status) status.textContent = `The message didn’t send. Email me at ${form.dataset.email} instead.`;
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.textContent = 'Send message';
      }
    }
  });
}
