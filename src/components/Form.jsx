import { useState } from 'react';
import site from '../site.js';
import { accessKey, endpoint, isConfigured, provider } from '../formConfig.js';

export default function Form({ data }) {
  const cfg = site.form;
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [error, setError] = useState('');
  const ready = isConfigured();

  async function onSubmit(e) {
    e.preventDefault();
    if (!ready) return;
    setStatus('sending');
    setError('');
    const fd = new FormData(e.currentTarget);
    let url = endpoint;
    if (provider === 'web3forms') {
      url = 'https://api.web3forms.com/submit';
      fd.append('access_key', accessKey);
      fd.append('subject', `${cfg.subject} — ${site.name}`);
      fd.append('from_name', site.name);
    } else {
      fd.append('_subject', `${cfg.subject} — ${site.name}`);
    }
    try {
      const res = await fetch(url, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success !== false) {
        setStatus('success');
        e.currentTarget.reset();
      } else {
        throw new Error(json.message || (json.errors && json.errors[0]?.message) || 'The form service rejected the message.');
      }
    } catch (err) {
      setError(err.message || 'Could not reach the form service.');
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="form-box" role="status">
        <h3>{cfg.successTitle}</h3>
        <p>{cfg.successText}</p>
        <button className="btn" onClick={() => setStatus('idle')}>Send another</button>
      </div>
    );
  }

  return (
    <form className="form-box" onSubmit={onSubmit} noValidate={false}>
      {!ready && (
        <div className="notice" role="note">
          <strong>Form not connected yet.</strong> This form sends nothing until a {provider === 'web3forms' ? 'Web3Forms access key' : 'Formspree endpoint'} is
          set. See DEPLOYMENT.md, section “Connect the contact form”.
        </div>
      )}
      <div className="fields">
        {cfg.fields.map((f) => (
          <div key={f.name} className={`field ${f.wide ? 'wide' : ''}`}>
            <label htmlFor={`f-${f.name}`}>{f.label}{f.required ? '' : ' (optional)'}</label>
            {f.type === 'textarea' ? (
              <textarea id={`f-${f.name}`} name={f.name} rows={5} required={f.required} />
            ) : f.type === 'select' ? (
              <select id={`f-${f.name}`} name={f.name} required={f.required} defaultValue="">
                <option value="" disabled>Choose one</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input id={`f-${f.name}`} name={f.name} type={f.type || 'text'} required={f.required} autoComplete={f.autoComplete} min={f.min} />
            )}
          </div>
        ))}
        {/* honeypot: hidden from people, catches bots */}
        <input type="text" name={provider === 'web3forms' ? 'botcheck' : '_gotcha'} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      </div>
      {status === 'error' && <p className="form-error" role="alert">Message not sent: {error} Please try again or email {site.contact.email}.</p>}
      <button className="btn" type="submit" disabled={!ready || status === 'sending'}>
        {status === 'sending' ? 'Sending…' : cfg.submit}
      </button>
    </form>
  );
}
