import { useApp } from '../../store/AppContext'

export function Toast() {
  const { toast } = useApp()
  return (
    <div
      style={{
        position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)',
        background: '#0b1220', color: '#fff', padding: '10px 16px', borderRadius: 10,
        fontSize: 13, zIndex: 60, transition: 'opacity .2s',
        opacity: toast.visible ? 1 : 0, pointerEvents: 'none',
      }}
    >
      {toast.msg}
    </div>
  )
}
