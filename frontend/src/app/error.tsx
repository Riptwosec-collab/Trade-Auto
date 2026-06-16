'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="apex-shell min-h-screen text-[#F4F8FF] flex items-center justify-center p-6">
      <div className="apex-card w-full max-w-md rounded-lg p-5">
        <div className="text-xs uppercase tracking-widest text-red-300 font-bold mb-2">Runtime Error</div>
        <h1 className="text-xl font-bold mb-2">ไม่สามารถแสดงหน้านี้ได้</h1>
        <p className="text-sm text-[#7A8FA6] leading-relaxed mb-4">
          เกิดข้อผิดพลาดในหน้าเว็บ แต่แอปจะไม่ค้างเป็นหน้าขาวแล้ว ลองโหลดส่วนนี้ใหม่อีกครั้ง
        </p>
        <pre className="apex-chip max-h-32 overflow-auto rounded-lg p-3 text-xs text-rose-200 mb-4">
          {error.message}
        </pre>
        <button
          onClick={reset}
          className="apex-primary w-full rounded-lg px-4 py-2 text-sm font-bold text-white transition-all"
        >
          ลองใหม่
        </button>
      </div>
    </main>
  )
}
