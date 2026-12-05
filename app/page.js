'use client';
import { useState } from 'react';

export default function KavyronHome() {
  const [businessName, setBusinessName] = useState('');
  const [customerQuery, setCustomerQuery] = useState('');
  const [reply, setReply] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleGenerateReply(e) {
    e.preventDefault();
    if (!customerQuery.trim()) return;
    setLoading(true);
    setReply('');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ businessName, customerQuery }),
      });
      const data = await res.json();
      setReply(data.reply || data.error || 'No response received.');
    } catch {
      setReply('Network error while connecting to Kavyron AI.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: '880px', margin: '0 auto', padding: '40px 20px' }}>
      <header style={{ marginBottom: '36px' }}>
        <span style={{ color: '#38bdf8', fontWeight: 700, fontSize: '14px', letterSpacing: '1px' }}>
          KAVYRON AI
        </span>
        <h1 style={{ fontSize: '36px', marginTop: '8px', lineHeight: 1.2 }}>
          Automated Customer Service &amp; Business Growth
        </h1>
        <p style={{ color: '#94a3b8', marginTop: '10px', fontSize: '16px' }}>
          Instant AI responses for factories, local businesses, and global teams.
        </p>
      </header>

      <section
        style={{
          background: '#111827',
          border: '1px solid #1f2937',
          borderRadius: '14px',
          padding: '24px',
        }}
      >
        <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Try Live AI Response</h2>
        <form onSubmit={handleGenerateReply} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input
            type="text"
            placeholder="Your Business / Factory Name (optional)"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            style={{
              padding: '12px 14px',
              borderRadius: '8px',
              border: '1px solid #334155',
              background: '#090d16',
              color: '#f8fafc',
            }}
          />
          <textarea
            rows={4}
            placeholder="Paste a customer inquiry or support question..."
            value={customerQuery}
            onChange={(e) => setCustomerQuery(e.target.value)}
            required
            style={{
              padding: '12px 14px',
              borderRadius: '8px',
              border: '1px solid #334155',
              background: '#090d16',
              color: '#f8fafc',
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: '12px 20px',
              borderRadius: '8px',
              border: 'none',
              background: '#0284c7',
              color: '#ffffff',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            {loading ? 'Generating...' : 'Generate AI Reply'}
          </button>
        </form>

        {reply && (
          <div
            style={{
              marginTop: '20px',
              padding: '16px',
              borderRadius: '10px',
              background: '#090d16',
              border: '1px solid #1e293b',
              whiteSpace: 'pre-wrap',
            }}
          >
            <strong style={{ color: '#38bdf8', display: 'block', marginBottom: '6px' }}>
              AI Response:
            </strong>
            {reply}
          </div>
        )}
      </section>
    </main>
  );
}
