import type { ReactNode } from 'react'

export const inputCls = 'w-full border border-smoke bg-white px-3 py-3 outline-none focus:border-ink'

export default function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <span className="mb-1 block text-sm font-bold">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </div>
  )
}