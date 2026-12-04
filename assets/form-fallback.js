// When a form cannot be sent, show a message with a ready-made email to sales@privify.io.
// A failed fetch (TypeError) usually means the visitor's network blocks the form service
// (TLS-inspecting proxy, content filter); an HTTP error means the service refused it.
window.PrivifyForms = (function () {
  var TO = 'sales@privify.io';

  function mailto(subject, fields) {
    var lines = [];
    Object.keys(fields).forEach(function (k) { if (fields[k]) lines.push(k + ': ' + fields[k]); });
    return 'mailto:' + TO + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  function show(anchor, subject, fields, err) {
    var blocked = err instanceof TypeError;
    var box = document.getElementById('formFallback');
    if (!box) {
      box = document.createElement('div');
      box.id = 'formFallback';
      box.setAttribute('role', 'alert');
      box.style.cssText = 'margin-top:12px;padding:12px 14px;border:1px solid var(--border,#888);border-radius:8px;font-size:0.875rem;line-height:1.5;text-align:left';
      anchor.insertAdjacentElement('afterend', box);
    }
    box.textContent = (blocked
      ? 'We could not reach our form service from this network. Some company networks block it, and the same form works from other networks. '
      : 'Something went wrong sending the form. ') + 'Please ';
    var a = document.createElement('a');
    a.href = mailto(subject, fields);
    a.textContent = 'email us at ' + TO;
    a.style.textDecoration = 'underline';
    box.appendChild(a);
    box.appendChild(document.createTextNode(' with the details you entered, and we will pick it up from there.'));
  }

  return { show: show, mailto: mailto };
})();
