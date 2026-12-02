/**
 * Minh họa giao diện dashboard TeamLens, dựng bằng code.
 * TOÀN BỘ dữ liệu ở đây là bịa (tên người, repo, prompt). Không thay bằng ảnh chụp
 * hay dữ liệu session thật: trang này công khai.
 */

const scores = [
  { label: 'Chất lượng prompt', value: 78 },
  { label: 'Cung cấp context', value: 64 },
  { label: 'Vòng sửa lỗi', value: 85 },
  { label: 'Quản lý session', value: 71 },
  { label: 'Kiểm chứng kết quả', value: 58 },
]

const sessions = [
  { who: 'Lan Anh', agent: 'Claude Code', prompt: 'Thêm phân trang cho trang đơn hàng', type: 'Tính năng', flag: false },
  { who: 'Minh Quân', agent: 'Codex', prompt: 'vẫn lỗi, sửa lại đi', type: 'Sửa lỗi', flag: true },
  { who: 'Thu Hà', agent: 'Claude Code', prompt: 'Viết test cho hàm tính phí giao hàng', type: 'Kiểm thử', flag: false },
]

export default function DashboardMock() {
  return (
    <figure
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl"
      aria-label="Minh họa giao diện TeamLens với dữ liệu mẫu"
    >
      {/* Thanh tiêu đề cửa sổ */}
      <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 font-mono text-[10px] text-white/30">Tổng quan project · 4 tuần gần nhất</span>
      </div>

      <div className="space-y-5 p-5">
        {/* Điểm 5 nhóm kỹ năng */}
        <div className="space-y-2.5">
          {scores.map((s) => (
            <div key={s.label} className="flex items-center gap-3">
              <span className="w-36 shrink-0 text-[12px] text-white/60">{s.label}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/5">
                <div className="h-full rounded-full bg-indigo-400" style={{ width: `${s.value}%` }} />
              </div>
              <span className="w-7 text-right font-mono text-[12px] text-white/80">{s.value}</span>
            </div>
          ))}
        </div>

        {/* Danh sách session */}
        <div className="divide-y divide-white/5 rounded-xl border border-white/5">
          {sessions.map((s) => (
            <div key={s.prompt} className="flex items-center gap-3 px-3 py-2.5">
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] text-white/85">{s.prompt}</p>
                <p className="font-mono text-[10px] text-white/35">
                  {s.who} · {s.agent}
                </p>
              </div>
              <span className="shrink-0 rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/50">
                {s.type}
              </span>
              {s.flag && (
                <span className="shrink-0 rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] text-amber-300">
                  Prompt mơ hồ
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      <figcaption className="border-t border-white/5 px-5 py-2 font-mono text-[10px] text-white/30">
        Dữ liệu minh họa
      </figcaption>
    </figure>
  )
}
