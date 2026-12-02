/**
 * Toàn bộ chữ của landing page. Sửa nội dung ở đây, không sửa trong component.
 * Mọi con số phải có nguồn kiểm chứng trong repo TeamLens (ghi ở comment bên cạnh).
 */

export const links = {
  github: 'https://github.com/MakitJenamin/TeamLens',
  issues: 'https://github.com/MakitJenamin/TeamLens/issues',
  guidePdf: '/HUONG_DAN_SU_DUNG_TEAMLENS.pdf',
}

export const nav = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'features', label: 'Tính năng' },
  { id: 'how', label: 'Cách hoạt động' },
  { id: 'privacy', label: 'Quyền riêng tư' },
  { id: 'start', label: 'Bắt đầu' },
]

export const hero = {
  label: 'TeamLens • Self-hosted • AI Coding Coach',
  titleLines: ['Xem team', 'làm việc với'],
  titleAccent: 'AI coding agent',
  description:
    'Nền tảng tự host giúp leader thấy thành viên làm việc với Claude Code và Codex thế nào, chấm điểm theo 5 nhóm kỹ năng và kèm cặp đúng chỗ.',
  tags: ['Tự host', 'Che secret ngay trên máy', 'Ghi lại mọi lượt xem'],
  primaryCta: 'Xem cách cài đặt',
  secondaryCta: 'Khám phá tính năng',
  stats: [
    { value: '5', label: 'Nhóm kỹ năng được chấm' }, // overview.json, RULES.md
    { value: '24', label: 'Quy tắc chấm có sẵn' }, // apps/web/messages/vi/ruleNames.json
    { value: '2', label: 'Agent: Claude Code, Codex' }, // README.md
  ],
}

export const about = {
  label: '01 / Giới thiệu',
  titleTop: 'Thấy nguyên nhân,',
  titleBottom: 'không chỉ kết quả.',
  intro:
    'Leader thấy task trễ hay code kém, nhưng không thấy vì sao: prompt mơ hồ, thiếu context, sa vào vòng sửa lỗi, nhận code mà không kiểm tra. TeamLens làm quá trình đó hiện ra.',
  pillars: [
    {
      tag: 'Leader',
      title: 'Kèm cặp đúng chỗ',
      body: 'Xem session, điểm và thói quen của cả nhóm; ghi chú ngay tại lượt có vấn đề.',
    },
    {
      tag: 'Thành viên',
      title: 'Tự biết cần sửa gì',
      body: 'Xem điểm, lời khuyên và session của chính mình bằng lệnh tl open.',
    },
    {
      tag: 'Dữ liệu của nhóm',
      title: 'Nằm trên server của bạn',
      body: 'Leader cấu hình mẫu che secret, thời gian giữ dữ liệu và xem nhật ký truy cập.',
    },
  ],
  facts: [
    {
      value: 'Server của nhóm',
      label: 'Chỉ gửi tới nhà cung cấp AI khi người dùng chủ động bấm nút AI',
    },
    { value: 'Không ghi phím', label: 'Không chụp màn hình, không ghi phím bấm' },
    { value: '90 ngày', label: 'Giữ nội dung chi tiết theo mặc định, leader đổi được' }, // retention mặc định
  ],
}

export const features = {
  label: '02 / Tính năng',
  titleTop: 'Mọi thứ leader cần',
  titleBottom: 'để kèm cặp bằng dữ liệu.',
  aside: 'Code bằng Claude Code hay Codex như thường. Session tự lên dashboard.',
  items: [
    { tag: 'Session', title: 'Xem lại từng session', body: 'Prompt, câu trả lời, lệnh agent đã chạy, code đã sửa.' },
    { tag: 'Score', title: 'Chấm điểm tự động', body: '24 quy tắc phát hiện thói quen chưa tốt, quy ra 5 nhóm kỹ năng.' },
    { tag: 'Team', title: 'Tổng quan nhóm', body: 'Điểm theo tuần, token, chi phí ước tính, lỗi phổ biến.' },
    {
      tag: 'Rank',
      title: 'Bảng xếp hạng',
      body: 'Leader xem đầy đủ tên. Thành viên chỉ xem khi leader bật công khai, và khi đó tên người khác được ẩn.',
    },
    { tag: 'Skill', title: 'Skill Finder', body: 'Gom các prompt lặp lại, AI soạn sẵn file SKILL.md.' },
    { tag: 'Library', title: 'Thư viện prompt', body: 'Prompt hay nhất của nhóm, leader duyệt từng mục.' },
    { tag: 'AI', title: 'Nút AI', body: 'Tóm tắt session, báo cáo tuần. Chỉ chạy khi bấm, bằng API key của người bấm.' },
    { tag: 'MCP', title: 'Hỏi thẳng trợ lý AI', body: '"Session hôm qua của tôi có lỗi gì?" ngay trong Claude Code, Codex.' },
  ],
}

export const skills = {
  label: '03 / Kỹ năng',
  titleTop: '5 nhóm kỹ năng.',
  titleBottom: 'Một bức tranh rõ ràng.',
  note: 'Điểm là tín hiệu để mở session ra xem, không phải lời phán xét toàn bộ năng lực của một người.',
  items: [
    { title: 'Chất lượng prompt', body: 'Yêu cầu có rõ ràng, cụ thể, có tiêu chí hoàn thành không.' },
    { title: 'Cung cấp context', body: 'Có chỉ cho AI file liên quan, file hướng dẫn, tài liệu thiết kế không.' },
    { title: 'Vòng sửa lỗi', body: 'Có bị sa vào cảnh bắt AI sửa đi sửa lại mãi không.' },
    { title: 'Quản lý session', body: 'Session có quá dài, nhiều việc lẫn lộn, hay ngắt AI giữa chừng không.' },
    { title: 'Kiểm chứng kết quả', body: 'Có chạy test, có xem lại thay đổi trước khi chấp nhận không.' },
  ],
}

export const how = {
  label: '04 / Cách hoạt động',
  titleTop: '4 bước.',
  titleBottom: 'Không đổi cách làm việc.',
  steps: [
    { title: 'Dựng', body: 'Leader cài server lên VPS bằng một lệnh ./setup.sh.' },
    { title: 'Mời', body: 'Thành viên chạy tl join <link mời> và đồng ý.' },
    { title: 'Code', body: 'Làm việc với Claude Code, Codex như thường; tl chạy ngầm.' },
    { title: 'Kèm cặp', body: 'Xem điểm, mở session, ghi chú và theo dõi tiến bộ theo tuần.' },
  ],
  footnote: 'Không chụp màn hình, không ghi phím bấm. Chỉ session trong repo của dự án.',
}

export const privacy = {
  label: '05 / Quyền riêng tư',
  title: ['Private.', 'Masked.', 'Audited.'],
  intro: 'Dữ liệu là công việc của thành viên, nên quyền riêng tư được đặt lên đầu.',
  promises: [
    'Chỉ lấy session trong repo đã khai báo. Việc riêng không rời máy, kể cả metadata.',
    'Mật khẩu, key, đường dẫn cá nhân được che ngay trên máy trước khi gửi.',
    'Mỗi lần leader mở session đều được ghi lại, và chủ session xem được.',
    'Thành viên tạm dừng hoặc rút đồng ý bất cứ lúc nào.',
    'Dữ liệu lưu trên server của nhóm. Chỉ gửi tới nhà cung cấp AI khi người dùng chủ động bấm nút AI.',
  ],
}

export const start = {
  label: '06 / Bắt đầu',
  titleTop: 'Bắt đầu',
  titleBottom: 'trong 30 phút.',
  cards: [
    {
      role: 'Leader',
      title: 'Dựng server',
      note: 'Trên VPS Ubuntu 22.04/24.04 đã trỏ tên miền và mở cổng 80, 443.',
      commands: ['git clone https://github.com/MakitJenamin/TeamLens.git && cd TeamLens && ./setup.sh'],
    },
    {
      role: 'Thành viên',
      title: 'Tham gia nhóm',
      note: 'Trên Windows 10/11, mở PowerShell. Link mời do leader gửi.',
      commands: [
        'irm https://github.com/MakitJenamin/TeamLens/releases/latest/download/install.ps1 | iex',
        'tl join <link mời>',
      ],
    },
  ],
  existing: 'Đã có TeamLens? Mở địa chỉ dashboard của nhóm bạn, hoặc gõ tl open trên máy.',
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      q: 'TeamLens có chụp màn hình hay ghi phím bấm không?',
      a: 'Không. Nó chỉ đọc nhật ký cuộc trò chuyện của Claude Code, Codex trong các repo của dự án.',
    },
    {
      q: 'Mật khẩu lỡ dán vào cuộc trò chuyện có bị gửi đi không?',
      a: '35 loại mật khẩu, mã khóa phổ biến được thay bằng [REDACTED] ngay trên máy. Nội dung file nhạy cảm như .env bị che toàn bộ. Dùng tl preview để tự kiểm tra.',
    },
    {
      q: 'Dùng tính năng AI có mất tiền không?',
      a: 'Có, tính vào tài khoản AI của chính người bấm. TeamLens không tự chạy AI ngầm. Có thể dùng Ollama chạy miễn phí trên máy.',
    },
    {
      q: 'Có chạy trên Mac hoặc Linux không?',
      a: 'Chương trình tl hiện chỉ chạy trên Windows 10/11. Dashboard mở được trên mọi trình duyệt.',
    },
  ],
  issues: 'Hỏi đáp và báo lỗi trên GitHub Issues',
}

export const cta = {
  label: '07 / Sẵn sàng',
  titleTop: 'Sẵn sàng',
  titleBottom: 'kèm cặp đúng chỗ?',
  primary: 'Xem cách cài đặt',
  guide: 'Tải hướng dẫn (PDF)',
  github: 'GitHub',
}

export const footer = {
  tagline: 'Xem team làm việc với AI coding agent. Tự host, che secret trên máy.',
  note: 'Mã nguồn mở trên GitHub.',
}
