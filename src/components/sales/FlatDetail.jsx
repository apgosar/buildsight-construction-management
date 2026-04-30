import { createPortal } from 'react-dom'
import { fmtCr, fmtDate } from '../../utils/formatters'

const STATUS_CONFIG = {
  Sold:   { bg: '#fee2e2', border: '#dc2626', text: '#991b1b' },
  Unsold: { bg: '#dcfce7', border: '#16a34a', text: '#15803d' },
  Tenant: { bg: '#fef3c7', border: '#d97706', text: '#92400e' },
}

function Row({ label, value }) {
  if (value === null || value === undefined || value === '') return null
  return (
    <div className="flex justify-between py-2" style={{ borderBottom: '1px solid #e5e7eb' }}>
      <span className="text-sm" style={{ color: '#4b5563' }}>{label}</span>
      <span className="text-sm font-semibold text-right ml-4" style={{ maxWidth: '65%', wordBreak: 'break-word', color: '#111827' }}>{value}</span>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div className="mb-4">
      <div
        className="text-[11px] font-bold uppercase tracking-widest mb-2 pb-1"
        style={{ color: '#6b7280', borderBottom: '2px solid #e5e7eb' }}
      >
        {title}
      </div>
      {children}
    </div>
  )
}

export function FlatDetail({ unit, onClose }) {
  if (!unit) return null
  const sc = STATUS_CONFIG[unit.status] ?? STATUS_CONFIG.Unsold

  const modal = (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        background: 'rgba(0,0,0,0.55)',
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: '#ffffff',
          borderRadius: 16,
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
          width: '100%',
          maxWidth: 440,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div
          style={{
            background: sc.bg,
            borderBottom: `2px solid ${sc.border}`,
            padding: '16px 20px',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 12,
            flexShrink: 0,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 20, fontWeight: 900, color: '#111827' }}>{unit.flatNo}</span>
              <span
                style={{
                  background: sc.border,
                  color: '#fff',
                  padding: '2px 10px',
                  borderRadius: 999,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.04em',
                }}
              >
                {unit.status}
              </span>
            </div>
            <div style={{ fontSize: 12, marginTop: 4, color: '#555' }}>
              {unit.floorLabel} &nbsp;·&nbsp; {unit.type} &nbsp;·&nbsp; {unit.structure}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: 'rgba(0,0,0,0.08)',
              color: '#374151',
              fontSize: 20,
              fontWeight: 700,
              display: 'grid',
              placeItems: 'center',
              flexShrink: 0,
              cursor: 'pointer',
              border: 'none',
            }}
          >
            ×
          </button>
        </div>

        {/* Body — scrollable */}
        <div style={{ padding: '16px 20px', overflowY: 'auto', flex: 1 }}>
          {/* Area cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 20 }}>
            <div style={{ background: '#f9fafb', borderRadius: 12, padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b7280', marginBottom: 4 }}>Carpet Area</div>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#111827' }}>{unit.carpetAreaSqft?.toLocaleString('en-IN')} sqft</div>
              <div style={{ fontSize: 11, color: '#6b7280' }}>{unit.carpetAreaSqmt?.toLocaleString('en-IN')} sqmt</div>
            </div>
            <div style={{ background: '#f9fafb', borderRadius: 12, padding: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6b7280', marginBottom: 4 }}>Unit Share</div>
              <div style={{ fontWeight: 800, fontSize: 15, color: '#111827' }}>{unit.unitShare ?? '—'}</div>
              <div style={{ fontSize: 11, color: '#6b7280' }}>#{unit.flatNo}</div>
            </div>
          </div>

          {unit.customerName && (
            <Section title="Customer Details">
              <Row label="Name"         value={unit.customerName} />
              <Row label="Contact"      value={unit.contactNo} />
              <Row label="Booking Date" value={unit.bookingDate ? fmtDate(unit.bookingDate) : null} />
            </Section>
          )}

          {(unit.saleValue || unit.receivable) && (
            <Section title="Financial">
              <Row label="Sale Value"  value={unit.saleValue  ? fmtCr(unit.saleValue)  : null} />
              <Row label="Receivable"  value={unit.receivable ? fmtCr(unit.receivable) : null} />
            </Section>
          )}

          <Section title="Documentation">
            <Row label="Agreement" value={unit.agreementDone ? '✅ Done' : '⏳ Pending'} />
            <Row label="Home Loan" value={unit.homeLoan ? (unit.bankHL ? `Yes — ${unit.bankHL}` : 'Yes') : 'No'} />
          </Section>
        </div>

        {/* Footer */}
        <div style={{ padding: '12px 20px', flexShrink: 0, borderTop: '1px solid #e5e7eb' }}>
          <button
            onClick={onClose}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: 12,
              background: '#0f2a4a',
              color: '#fff',
              fontWeight: 700,
              fontSize: 14,
              cursor: 'pointer',
              border: 'none',
            }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
