/**
 * Toàn bộ chữ của landing page. Sửa nội dung ở đây, không sửa trong component.
 * Viết cho người không rành kỹ thuật: câu ngắn, từ đời thường, thuật ngữ giải thích ngay lần đầu.
 * Mọi con số phải có nguồn kiểm chứng trong repo TeamLens (ghi ở comment bên cạnh).
 */

export const links = {
  github: 'https://github.com/MakitJenamin/TeamLens',
  issues: 'https://github.com/MakitJenamin/TeamLens/issues',
  guidePdf: '/HUONG_DAN_SU_DUNG_TEAMLENS.pdf',
}

export const nav = {
  items: [
    { id: 'how', label: 'Cách hoạt động' },
    { id: 'screens', label: 'Giao diện' },
    { id: 'features', label: 'Tính năng' },
    { id: 'privacy', label: 'Riêng tư' },
    { id: 'start', label: 'Bắt đầu' },
  ],
  cta: 'Bắt đầu',
}

export const hero = {
  eyebrow: 'Dành cho nhóm lập trình dùng AI',
  titleTop: 'Biết nhóm đang dùng AI viết code ra sao,',
  titleAccent: 'và ai cần được chỉ thêm.',
  description:
    'TeamLens đọc các cuộc trò chuyện giữa thành viên và trợ lý AI (Claude Code, Codex), tự chấm điểm, rồi chỉ cho trưởng nhóm thấy chỗ cần kèm cặp. Mật khẩu được xóa ngay trên máy từng người.',
  leaderCta: 'Tôi là trưởng nhóm',
  memberCta: 'Tôi là thành viên',
  shotAlt: 'Trang Tổng quan của TeamLens: điểm 5 kỹ năng theo tuần và các thói quen cần sửa của cả nhóm',
  shotCaption: 'Ảnh chụp từ dữ liệu mẫu',
  trust: [
    { title: 'Chỉ đọc dự án của nhóm', body: 'Việc riêng ở nơi khác không bị gửi đi.' },
    { title: 'Không chụp màn hình, không ghi phím', body: 'Chỉ đọc nhật ký trò chuyện với AI.' },
    { title: 'Dữ liệu ở máy chủ của nhóm', body: 'Không qua máy chủ của bên thứ ba.' },
  ],
}

export const problem = {
  label: 'Vấn đề',
  titleTop: 'Thấy kết quả thì dễ.',
  titleBottom: 'Thấy nguyên nhân mới khó.',
  beforeTitle: 'Khi chưa có TeamLens',
  before: [
    'Việc trễ, code lỗi, nhưng không biết vì sao.',
    'Không ai thấy yêu cầu mơ hồ hay AI phải sửa đi sửa lại.',
    'Kèm cặp dựa vào cảm giác, khó chỉ ra đúng chỗ.',
  ],
  afterTitle: 'Với TeamLens',
  after: [
    'Xem lại từng cuộc trò chuyện với AI.',
    'Điểm 5 kỹ năng, kèm thói quen cần sửa của từng người.',
    'Góp ý ngay tại đoạn có vấn đề.',
  ],
}

export const how = {
  label: 'Cách hoạt động',
  titleTop: '4 bước.',
  titleBottom: 'Không ai phải đổi cách làm việc.',
  steps: [
    {
      who: 'Trưởng nhóm',
      title: 'Cài máy chủ',
      body: 'Làm một lần, khoảng 30 phút. Nếu chưa quen, nhờ người kỹ thuật.',
    },
    {
      who: 'Thành viên',
      title: 'Tham gia nhóm',
      body: 'Cài chương trình nhỏ tên tl trên Windows và dán link mời. Khoảng 3 phút.',
    },
    {
      who: 'Thành viên',
      title: 'Làm việc như thường',
      body: 'Dùng Claude Code hoặc Codex như mọi ngày. tl chạy ngầm và tự gửi.',
    },
    {
      who: 'Cả nhóm',
      title: 'Xem điểm, kèm cặp',
      body: 'Trưởng nhóm mở đúng đoạn cần góp ý. Thành viên xem điểm của chính mình.',
    },
  ],
  footnote: 'Không chụp màn hình, không ghi phím. Chỉ session trong dự án của nhóm.',
  sessionHint: 'Session là một lần làm việc liên tục với trợ lý AI, từ lúc mở đến lúc đóng.',
}

export const screens = {
  label: 'Giao diện',
  titleTop: 'Xem trước',
  titleBottom: 'trang web của TeamLens.',
  caption: 'Ảnh chụp từ dữ liệu mẫu, không phải dữ liệu thật.',
  tabsLabel: 'Chọn màn hình',
  items: [
    { id: 'overview', title: 'Tổng quan', body: 'Điểm 5 kỹ năng theo tuần và thói quen cả nhóm hay mắc.', alt: 'Trang Tổng quan với điểm theo tuần' },
    { id: 'sessions', title: 'Danh sách session', body: 'Mọi cuộc trò chuyện với AI, lọc theo người, ngày, từ khóa.', alt: 'Danh sách session với bộ lọc' },
    { id: 'session', title: 'Chi tiết session', body: 'Xem lại từng lượt: yêu cầu, trả lời, lệnh đã chạy, code đã sửa.', alt: 'Trang chi tiết một session' },
    { id: 'members', title: 'Thành viên', body: 'Ai đang hoạt động, máy nào đang gửi dữ liệu.', alt: 'Trang Thành viên' },
    { id: 'profile', title: 'Hồ sơ cá nhân', body: 'Điểm của một người so với trung bình cả nhóm.', alt: 'Trang hồ sơ thành viên với biểu đồ kỹ năng' },
    { id: 'rules', title: 'Quy tắc chấm điểm', body: '24 quy tắc có sẵn, chỉnh được mức độ và ngưỡng.', alt: 'Trang chỉnh quy tắc chấm điểm' }, // apps/web/messages/vi/ruleNames.json
    { id: 'admin', title: 'Quản trị', body: 'Tạo link mời, chọn dự án cần theo dõi, xem nhật ký.', alt: 'Trang Quản trị, tab Project' },
    { id: 'ai', title: 'Cài đặt AI', body: 'Nhập API key của bạn để dùng các nút AI.', alt: 'Trang Cài đặt AI' },
  ],
}

export const features = {
  label: 'Tính năng',
  titleTop: 'Mọi thứ trưởng nhóm cần',
  titleBottom: 'để kèm cặp bằng số liệu.',
  groups: [
    {
      title: 'Xem lại',
      lead: 'Thấy chuyện gì đã xảy ra.',
      items: [
        { title: 'Từng cuộc trò chuyện', body: 'Yêu cầu, câu trả lời, lệnh AI đã chạy, code đã sửa.' },
        { title: 'Tổng quan nhóm', body: 'Điểm theo tuần, chi phí ước tính, lỗi cả nhóm hay mắc.' },
        { title: 'Hỏi thẳng trợ lý AI', body: '"Session hôm qua của tôi có lỗi gì?" ngay trong Claude Code hoặc Codex.' },
      ],
    },
    {
      title: 'Chấm điểm',
      lead: 'Biết ai cần giúp ở đâu.',
      items: [
        { title: 'Chấm điểm tự động', body: '24 quy tắc phát hiện thói quen chưa tốt, quy ra 5 kỹ năng.' },
        { title: 'Bảng xếp hạng', body: 'Trưởng nhóm xem đủ tên. Thành viên chỉ xem khi được bật, và tên người khác được ẩn.' },
        { title: 'Chỉnh quy tắc', body: 'Đổi mức độ, ngưỡng, rồi chấm lại dữ liệu cũ.' },
      ],
    },
    {
      title: 'Kèm cặp',
      lead: 'Biến số liệu thành hành động.',
      items: [
        { title: 'Ghi chú đúng chỗ', body: 'Góp ý ngay dưới lượt có vấn đề. Chủ session đọc được.' },
        { title: 'Thư viện prompt', body: 'Những yêu cầu viết tốt nhất của nhóm, trưởng nhóm duyệt từng mục.' },
        { title: 'Skill Finder', body: 'Gom các yêu cầu bị gõ lặp lại, nhờ AI soạn sẵn file hướng dẫn.' },
        { title: 'Nút AI', body: 'Tóm tắt session, viết báo cáo tuần. Chỉ chạy khi bấm, bằng API key của người bấm.' },
      ],
    },
  ],
}

export const skills = {
  label: '5 kỹ năng',
  titleTop: 'Điểm chia theo',
  titleBottom: '5 kỹ năng rõ ràng.',
  note: 'Điểm là gợi ý để mở session ra xem, không phải đánh giá năng lực của một người.',
  items: [
    { title: 'Chất lượng yêu cầu', body: 'Yêu cầu có rõ ràng, cụ thể, nói thế nào là xong không.' },
    { title: 'Cung cấp thông tin nền', body: 'Có chỉ cho AI file liên quan và tài liệu cần đọc không.' },
    { title: 'Vòng sửa lỗi', body: 'Có phải bắt AI sửa đi sửa lại mãi một chỗ không.' },
    { title: 'Quản lý session', body: 'Mỗi session có gọn một việc, không quá dài không.' },
    { title: 'Kiểm tra kết quả', body: 'Có chạy kiểm tra, xem lại thay đổi trước khi nhận không.' },
  ],
}

export const privacy = {
  label: 'Quyền riêng tư',
  titleTop: 'Việc riêng của bạn',
  titleBottom: 'ở lại trên máy bạn.',
  intro: 'Dữ liệu là công việc của thành viên, nên quyền riêng tư được đặt lên đầu.',
  columns: [
    {
      title: 'TeamLens lấy',
      tone: 'neutral',
      items: [
        'Session làm trong dự án nhóm đã khai báo.',
        'Nội dung đã được xóa mật khẩu, key, đường dẫn cá nhân.',
        'Điểm số và thống kê.',
      ],
    },
    {
      title: 'TeamLens không lấy',
      tone: 'neutral',
      items: [
        'Việc riêng ở thư mục khác, kể cả thông tin mô tả.',
        'Ảnh chụp màn hình, phím bạn bấm.',
        'Mật khẩu và key: bị xóa ngay trên máy, trước khi gửi.',
      ],
    },
    {
      title: 'Bạn kiểm soát',
      tone: 'accent',
      items: [
        'Xem ai đã mở dữ liệu của mình, vào lúc nào.',
        'Tạm dừng bất cứ lúc nào bằng lệnh tl pause.',
        'Xem trước dữ liệu sẽ gửi bằng lệnh tl preview.',
        'Dữ liệu chỉ tới nhà cung cấp AI khi bạn tự bấm nút AI.',
      ],
    },
  ],
}

export const start = {
  label: 'Bắt đầu',
  titleTop: 'Chọn vai trò của bạn,',
  titleBottom: 'làm theo vài bước.',
  leader: {
    id: 'start-leader',
    role: 'Trưởng nhóm',
    title: 'Dựng máy chủ',
    meta: ['Làm một lần', 'Khoảng 30 phút'],
    needsTitle: 'Cần chuẩn bị',
    needs: [
      'Một máy chủ thuê (VPS) chạy Ubuntu 22.04 hoặc 24.04.',
      'Một tên miền đã trỏ về máy chủ.',
    ],
    help: 'Chưa từng thuê máy chủ? Nhờ người kỹ thuật làm bước này, sau đó bạn tự làm tiếp.',
    commandLabel: 'Dán lệnh này vào máy chủ',
    commands: ['git clone https://github.com/MakitJenamin/TeamLens.git && cd TeamLens && ./setup.sh'],
    after: 'Xong: mở tên miền của bạn, tạo tài khoản trưởng nhóm và dự án, rồi gửi link mời cho cả nhóm.',
  },
  member: {
    id: 'start-member',
    role: 'Thành viên',
    title: 'Tham gia nhóm',
    meta: ['Khoảng 3 phút', 'Windows 10 hoặc 11'],
    needsTitle: 'Cần chuẩn bị',
    needs: ['Link mời do trưởng nhóm gửi.'],
    steps: [
      { label: 'Mở PowerShell, dán lệnh cài rồi bấm Enter', command: 'irm https://github.com/MakitJenamin/TeamLens/releases/latest/download/install.ps1 | iex' },
      { label: 'Đóng PowerShell, mở cửa sổ mới, dán lệnh tham gia', command: 'tl join <link mời>' },
    ],
    after: 'Máy hỏi vài câu, cứ bấm Enter. Từ đó tl tự chạy ngầm.',
  },
  existing: 'Đã có TeamLens? Mở địa chỉ trang web của nhóm bạn, hoặc gõ tl open trên máy.',
  guide: 'Tải hướng dẫn từng bước (PDF)',
  faqTitle: 'Câu hỏi thường gặp',
  faq: [
    {
      q: 'TeamLens có chụp màn hình hay ghi phím bấm không?',
      a: 'Không. Nó chỉ đọc nhật ký cuộc trò chuyện của Claude Code, Codex trong các dự án của nhóm.',
    },
    {
      q: 'Lỡ dán mật khẩu vào cuộc trò chuyện thì có bị gửi đi không?',
      a: 'Không. 35 loại mật khẩu, mã khóa phổ biến được thay bằng [REDACTED] ngay trên máy bạn, trước khi gửi. Gõ tl preview để tự kiểm tra.',
    },
    {
      q: 'Trưởng nhóm có đọc được mọi thứ tôi làm không?',
      a: 'Chỉ session trong dự án của nhóm. Mỗi lần trưởng nhóm mở, bạn đều thấy trong mục Của tôi, phần Ai đã xem.',
    },
    {
      q: 'Điểm thấp có nghĩa là tôi làm việc kém?',
      a: 'Không hẳn. Điểm chỉ cho biết nên xem lại session nào, không đo toàn bộ chất lượng công việc.',
    },
    {
      q: 'Dùng các nút AI có mất tiền không?',
      a: 'Có, tính vào tài khoản AI của chính người bấm. TeamLens không tự chạy AI ngầm. Có thể dùng Ollama chạy miễn phí trên máy.',
    },
    {
      q: 'Có chạy trên Mac hoặc Linux không?',
      a: 'Chương trình tl hiện chỉ chạy trên Windows 10 và 11. Trang web mở được trên mọi trình duyệt.',
    },
  ],
  issues: 'Hỏi đáp và báo lỗi trên GitHub',
}

export const cta = {
  titleTop: 'Sẵn sàng',
  titleBottom: 'kèm cặp đúng chỗ?',
  primary: 'Xem cách bắt đầu',
  guide: 'Tải hướng dẫn (PDF)',
  github: 'GitHub',
}

export const mobileBar = {
  leader: 'Trưởng nhóm',
  member: 'Thành viên',
}

export const footer = {
  tagline: 'Xem nhóm làm việc với trợ lý AI. Dữ liệu ở máy chủ của bạn, mật khẩu được xóa trên máy.',
  note: 'Mã nguồn mở trên GitHub',
}
