/* ==========================================================================
   INPUT UX ENGINE — OMEGA v4.0-atelier (WebAtelier Fase W6)
   Live Chilean thousands formatting (20.000), strict beforeinput digit guard,
   inputmode="numeric" enforcement, and zero hardcoded example values.
   ========================================================================== */

export function formatChileanInt(value) {
  const digits = String(value ?? '').replace(/\D+/g, '');
  if (!digits) return '';
  const clean = digits.replace(/^0+(?=\d)/, '');
  return clean.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function parseChileanInt(str) {
  const digits = String(str ?? '').replace(/\D+/g, '');
  if (!digits) return 0;
  const num = parseInt(digits, 10);
  return Number.isFinite(num) ? num : 0;
}

export function bindChileanNumericInput(inputEl, opts = {}) {
  if (!inputEl || inputEl.dataset.atelierNumericBound === '1') return;
  inputEl.dataset.atelierNumericBound = '1';

  const maxDigits = Number(opts.maxDigits || inputEl.dataset.maxDigits || 9);

  // Enforce WebAtelier W6: never type="number" for monetary/formatted numeric fields
  if (inputEl.type === 'number') {
    try { inputEl.type = 'text'; } catch {}
  }
  inputEl.setAttribute('inputmode', 'numeric');
  inputEl.setAttribute('autocomplete', 'off');
  inputEl.setAttribute('spellcheck', 'false');

  // Strict beforeinput interception: block letters, symbols, spaces & invalid paste
  inputEl.addEventListener('beforeinput', (e) => {
    const it = e.inputType || '';
    if (it.startsWith('delete') || it.startsWith('history') || it === 'insertLineBreak') {
      return;
    }
    const raw = typeof e.data === 'string'
      ? e.data
      : (e.dataTransfer ? e.dataTransfer.getData('text/plain') : '');

    if (!raw) return;

    if (it === 'insertFromPaste' || it === 'insertFromDrop') {
      const pastedDigits = raw.replace(/\D+/g, '');
      if (!pastedDigits) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      const start = inputEl.selectionStart ?? inputEl.value.length;
      const end = inputEl.selectionEnd ?? inputEl.value.length;
      const nextRaw = inputEl.value.slice(0, start) + pastedDigits + inputEl.value.slice(end);
      const nextDigits = nextRaw.replace(/\D+/g, '').slice(0, maxDigits);
      inputEl.value = formatChileanInt(nextDigits);
      inputEl.dispatchEvent(new Event('input', { bubbles: true }));
      return;
    }

    // Block any non-digit character on direct keystroke
    if (/[^\d]/.test(raw)) {
      e.preventDefault();
      return;
    }

    // Enforce max digit cap when no selection is being replaced
    const start = inputEl.selectionStart ?? inputEl.value.length;
    const end = inputEl.selectionEnd ?? inputEl.value.length;
    const currentDigits = inputEl.value.replace(/\D+/g, '');
    const selectedDigits = inputEl.value.slice(start, end).replace(/\D+/g, '');
    if (currentDigits.length - selectedDigits.length + raw.length > maxDigits) {
      e.preventDefault();
    }
  });

  // Live thousands formatting preserving right-aligned caret position
  inputEl.addEventListener('input', () => {
    const prev = inputEl.value;
    const caret = inputEl.selectionStart ?? prev.length;
    const digitsRightOfCaret = prev.slice(caret).replace(/\D+/g, '').length;

    const rawDigits = prev.replace(/\D+/g, '').slice(0, maxDigits);
    const formatted = formatChileanInt(rawDigits);

    if (formatted !== prev) {
      inputEl.value = formatted;
      let newPos = formatted.length;
      let seenDigits = 0;
      for (let i = formatted.length - 1; i >= 0; i--) {
        if (seenDigits === digitsRightOfCaret) {
          newPos = i + 1;
          break;
        }
        if (/\d/.test(formatted[i])) seenDigits++;
        if (i === 0) newPos = 0;
      }
      try {
        inputEl.setSelectionRange(newPos, newPos);
      } catch {}
    }

    if (typeof opts.onChange === 'function') {
      opts.onChange(parseChileanInt(formatted), formatted);
    }
  });
}

function bindRucSanitizer(inputEl) {
  if (!inputEl || inputEl.dataset.atelierRucBound === '1') return;
  inputEl.dataset.atelierRucBound = '1';
  inputEl.addEventListener('beforeinput', (e) => {
    const it = e.inputType || '';
    if (it.startsWith('delete') || it.startsWith('history')) return;
    if (typeof e.data === 'string' && /[^0-9kK-]/.test(e.data)) {
      e.preventDefault();
    }
  });
  inputEl.addEventListener('input', () => {
    const clean = inputEl.value.toUpperCase().replace(/[^0-9K-]/g, '').slice(0, 14);
    if (clean !== inputEl.value) inputEl.value = clean;
  });
}

function scanAndBindInputs(root = document) {
  root.querySelectorAll('input[data-clp-input], input[data-numeric-cl]').forEach(el => {
    bindChileanNumericInput(el);
  });
  const rucEl = root.getElementById ? root.getElementById('alertRuc') : root.querySelector('#alertRuc');
  if (rucEl) bindRucSanitizer(rucEl);
}

export function initInputUX() {
  scanAndBindInputs(document);
  if (typeof MutationObserver !== 'undefined' && document.body) {
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.addedNodes && m.addedNodes.length) {
          scanAndBindInputs(document);
          break;
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }
}
