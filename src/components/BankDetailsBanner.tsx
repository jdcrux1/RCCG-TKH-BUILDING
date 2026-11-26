'use client';

import { useState } from 'react';
import { Landmark, Copy, Check, MessageSquare, Info } from 'lucide-react';
import { useToast } from '@/components/Toast';

export default function BankDetailsBanner({ donorName, donorRefId }: { donorName?: string; donorRefId?: string }) {
  const { showToast } = useToast();
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const bankName = "HAGGAI MORTGAGE BANK";
  const accountNumber = "0130430547";
  const accountName = "RCCG The King's House";
  const uniqueId = donorRefId || "";

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    showToast(`${fieldName} copied to clipboard!`, 'success');
    setTimeout(() => setCopiedField(null), 2000);
  };

  const getWhatsAppLink = () => {
    const formattedDate = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
    const text = `Hello RCCG TKH Building Committee, I have just completed my manual bank transfer contribution. Details:\n\n- *Name*: ${donorName}\n- *Donor ID*: ${uniqueId}\n- *Amount*: ₦\n- *Bank Transferred From*: \n- *Date*: ${formattedDate}\n\nI have uploaded the claim in the portal. Please verify. Thank you!`;
    return `https://wa.me/2348052039445?text=${encodeURIComponent(text)}`;
  };

  const rowStyle: React.CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    background: 'rgba(255, 255, 255, 0.07)',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    padding: '12px 16px',
    borderRadius: '8px',
    gap: '12px',
  };

  const labelStyle: React.CSSProperties = {
    fontSize: '0.72rem',
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#FCD34D',
    margin: '0 0 4px 0',
  };

  const copyBtnStyle: React.CSSProperties = {
    background: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.25)',
    borderRadius: '6px',
    color: '#FFFFFF',
    padding: '8px',
    minWidth: '36px',
    minHeight: '36px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    flexShrink: 0,
  };

  return (
    <section
      style={{
        background: 'linear-gradient(135deg, #161b26 0%, #0f141e 100%)',
        border: '1px solid rgba(212, 175, 55, 0.45)',
        borderRadius: 'var(--radius-md, 14px)',
        padding: '1.5rem',
        color: '#FFFFFF',
        boxShadow: '0 14px 32px -8px rgba(0, 0, 0, 0.55)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              background: 'rgba(252, 211, 77, 0.14)',
              border: '1px solid rgba(252, 211, 77, 0.35)',
              borderRadius: '10px',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Landmark size={24} color="#FCD34D" />
          </div>
          <div>
            <h2 style={{ fontSize: '1.15rem', fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
              Official Bank Transfer Details
            </h2>
            <p style={{ fontSize: '0.85rem', color: '#CBD5E1', margin: '2px 0 0 0' }}>
              Use the details below for your manual contributions.
            </p>
          </div>
        </div>

        {donorName && donorRefId && (
          <a
            href={getWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              background: '#059669',
              color: '#FFFFFF',
              padding: '8px 16px',
              borderRadius: 'var(--radius-sm, 8px)',
              fontSize: '0.8rem',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              transition: 'all 0.2s',
              minHeight: 'auto',
              textDecoration: 'none',
            }}
          >
            <MessageSquare size={16} /> Instant WhatsApp Confirm
          </a>
        )}
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
          background: 'rgba(0, 0, 0, 0.28)',
          padding: '1rem',
          borderRadius: 'var(--radius-sm, 10px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Bank Name</p>
            <p style={{ fontWeight: 700, fontSize: '1.05rem', margin: 0, color: '#FFFFFF' }}>
              {bankName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(bankName, "Bank Name")}
            style={copyBtnStyle}
            title="Copy Bank Name"
            aria-label="Copy Bank Name"
          >
            {copiedField === "Bank Name" ? <Check size={16} color="#34D399" /> : <Copy size={16} color="#FFFFFF" />}
          </button>
        </div>

        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Account Name</p>
            <p style={{ fontWeight: 700, fontSize: '1.05rem', margin: 0, color: '#FFFFFF' }}>
              {accountName}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(accountName, "Account Name")}
            style={copyBtnStyle}
            title="Copy Account Name"
            aria-label="Copy Account Name"
          >
            {copiedField === "Account Name" ? <Check size={16} color="#34D399" /> : <Copy size={16} color="#FFFFFF" />}
          </button>
        </div>

        <div style={rowStyle}>
          <div>
            <p style={labelStyle}>Account Number</p>
            <p
              style={{
                fontWeight: 800,
                fontSize: '1.3rem',
                fontFamily: 'monospace',
                letterSpacing: '0.08em',
                margin: 0,
                color: '#FFFFFF',
              }}
            >
              {accountNumber}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(accountNumber, "Account Number")}
            style={copyBtnStyle}
            title="Copy Account Number"
            aria-label="Copy Account Number"
          >
            {copiedField === "Account Number" ? <Check size={16} color="#34D399" /> : <Copy size={16} color="#FFFFFF" />}
          </button>
        </div>
      </div>

      {uniqueId && (
        <div
          style={{
            background: 'rgba(217, 119, 6, 0.16)',
            padding: '1.1rem 1.2rem',
            borderRadius: 'var(--radius-sm, 10px)',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            border: '1.5px solid rgba(252, 211, 77, 0.8)',
            boxShadow: '0 0 18px rgba(252, 211, 77, 0.18)',
            animation: 'pulse-border 2.4s infinite',
          }}
        >
          <div
            style={{
              background: '#FCD34D',
              color: '#0F141E',
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Info size={20} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '8px' }}>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.45', margin: 0, color: '#FFFFFF', flex: 1 }}>
              <strong style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', marginBottom: '2px', color: '#FCD34D' }}>
                CRITICAL INSTRUCTION:
              </strong>
              Your Unique ID <span style={{ textDecoration: 'underline', fontWeight: 900 }}>MUST</span> be in the{' '}
              <strong>Narration/Description</strong>:{' '}
              <strong style={{ fontSize: '1.15rem', color: '#FCD34D', fontFamily: 'monospace' }}>{uniqueId}</strong>
            </p>
            <button
              type="button"
              onClick={() => handleCopy(uniqueId, "Donor ID")}
              style={{
                background: 'rgba(255, 255, 255, 0.16)',
                color: '#FFFFFF',
                padding: '8px 12px',
                borderRadius: '6px',
                fontSize: '0.78rem',
                fontWeight: 700,
                minWidth: 'auto',
                minHeight: 'auto',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                border: '1px solid rgba(255, 255, 255, 0.25)',
              }}
            >
              {copiedField === "Donor ID" ? <Check size={14} color="#34D399" /> : <Copy size={14} />} Copy ID
            </button>
          </div>
        </div>
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes pulse-border {
          0% { border-color: rgba(252, 211, 77, 0.9); }
          50% { border-color: rgba(252, 211, 77, 0.35); }
          100% { border-color: rgba(252, 211, 77, 0.9); }
        }
      `,
        }}
      />
    </section>
  );
}
