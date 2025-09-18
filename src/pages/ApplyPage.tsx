import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { createApplication, CreateApplicationPayload, ApiDebug } from '@/api/client';
import { getEnv } from '@/utils/env';

type FormState = CreateApplicationPayload;

const initialState: FormState = {
  first_name: '',
  middle_name: '',
  last_name: '',
  email: '',
  phone: '',
  annual_income: 0,
  employment_status: 'employed',
  product: 'GOLD',
  city: '',
  state: '',
  country: '',
  postal_code: '',
};

export function ApplyPage() {
  const navigate = useNavigate();
  const [search] = useSearchParams();
  const debugEnabled = search.get('debug') === '1';
  const { appVersion, apiBase } = getEnv();

  const [form, setForm] = useState<FormState>(initialState);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [debug, setDebug] = useState<ApiDebug | null>(null);
  const [sendMiddleNameNull, setSendMiddleNameNull] = useState(false);

  useEffect(() => {
    setError(null);
  }, [form]);

  const payload = useMemo<CreateApplicationPayload>(() => {
    const base: CreateApplicationPayload = { ...form };
    if (sendMiddleNameNull) {
      base.middle_name = null;
    }
    return base;
  }, [form, sendMiddleNameNull]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setError(null);
    const result = await createApplication(payload);
    setDebug(result.debug);
    setSending(false);
    if (result.ok && result.data?.id) {
      navigate(`/status/${encodeURIComponent(result.data.id)}${debugEnabled ? '?debug=1' : ''}`);
    } else {
      setError('Failed to submit application');
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Credit Card Application</h1>
        <form onSubmit={onSubmit} className="grid">
          <label>
            <span>First name</span>
            <input value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} required />
          </label>
          <label>
            <span>Middle name</span>
            <input value={form.middle_name ?? ''} onChange={(e) => setForm({ ...form, middle_name: e.target.value })} />
          </label>
          <label>
            <span>Last name</span>
            <input value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} required />
          </label>
          <label>
            <span>Email</span>
            <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </label>
          <label>
            <span>Phone</span>
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </label>
          <label>
            <span>Annual income</span>
            <input type="number" value={form.annual_income} onChange={(e) => setForm({ ...form, annual_income: Number(e.target.value) })} required />
          </label>
          <label>
            <span>Employment status</span>
            <select value={form.employment_status} onChange={(e) => setForm({ ...form, employment_status: e.target.value })}>
              <option value="employed">Employed</option>
              <option value="self_employed">Self-employed</option>
              <option value="student">Student</option>
              <option value="unemployed">Unemployed</option>
            </select>
          </label>
          <label>
            <span>Product</span>
            <select value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })}>
              <option value="GOLD">GOLD</option>
              <option value="PLATINUM">PLATINUM</option>
              <option value="STANDARD">STANDARD</option>
            </select>
          </label>
          <label>
            <span>City</span>
            <input value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} required />
          </label>
          <label>
            <span>State</span>
            <input value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} required />
          </label>
          <label>
            <span>Country</span>
            <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} required />
          </label>
          <label>
            <span>Postal code</span>
            <input value={form.postal_code} onChange={(e) => setForm({ ...form, postal_code: e.target.value })} required />
          </label>
          <div className="actions">
            <button type="submit" disabled={sending}>{sending ? 'Submitting…' : 'Submit'}</button>
          </div>
        </form>

        {error && <div className="error">{error}</div>}

        {debugEnabled && (
          <div className="debug">
            <h2>Debug Panel</h2>
            <label className="checkbox">
              <input type="checkbox" checked={sendMiddleNameNull} onChange={(e) => setSendMiddleNameNull(e.target.checked)} />
              <span>Send middle_name: null</span>
            </label>
            <div className="env">
              <div><strong>VITE_APP_VERSION:</strong> {appVersion}</div>
              <div><strong>VITE_API_BASE:</strong> {apiBase}</div>
            </div>
            {debug && <DebugPanel debug={debug} />}
          </div>
        )}
      </div>
    </div>
  );
}

function DebugPanel({ debug }: { debug: ApiDebug }) {
  return (
    <div className="debug-panel">
      <h3>Last Request</h3>
      <pre>{JSON.stringify(debug.request, null, 2)}</pre>
      <h3>Last Response</h3>
      <pre>{JSON.stringify(debug.response, null, 2)}</pre>
    </div>
  );
}


