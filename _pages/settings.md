---
layout: page
title: Analytics settings
permalink: /settings/
---

<button type="button" id="analytics">Manage analytics consent</button>
<p id="consent-note" role="status"></p>
<script>
  document.getElementById('analytics').addEventListener('click', () => {
    const note = document.getElementById('consent-note');
    if (window.klaro && typeof window.klaro.show === 'function') {
      note.textContent = '';
      window.klaro.show(undefined, true);
    } else {
      note.textContent = 'The consent manager could not load. An ad blocker may be blocking Klaro. Try reloading this page.';
    }
  });
</script>

[Terms and privacy policy](/terms/)
