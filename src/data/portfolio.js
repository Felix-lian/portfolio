export const personalInfo = {
  name: '张三',
  title: '全栈开发工程师',
  tagline: '热爱创造优雅的数字体验',
  about: [
    '我是一名拥有 5 年经验的全栈开发工程师，专注于 React 生态和 Node.js 后端开发。毕业于某 985 高校计算机科学与技术专业，曾就职于多家互联网大厂。',
    '我热衷于将复杂的技术问题转化为简洁优雅的解决方案。无论是前端交互体验的打磨，还是后端架构的设计，我都追求极致的代码质量和用户感受。',
    '工作之余，我喜欢参与开源项目、撰写技术博客，并在技术社区进行分享。我相信技术的力量可以改变世界，哪怕只是一点点。',
  ],
  stats: [
    { value: 5, suffix: '+', label: '年经验' },
    { value: 30, suffix: '+', label: '完成项目' },
    { value: 15, suffix: '+', label: '合作客户' },
    { value: 1000, suffix: '+', label: '社区关注' },
  ],
  email: 'zhangsan@example.com',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
  wechat: 'zhangsan_wx',
};

export const skills = [
  {
    category: '前端开发',
    items: [
      { name: 'React', level: 95, color: '#00f0ff' },
      { name: 'TypeScript', level: 90, color: '#006eff' },
      { name: 'Vue.js', level: 85, color: '#00d48a' },
      { name: 'Tailwind CSS', level: 92, color: '#00b8d4' },
    ],
  },
  {
    category: '后端开发',
    items: [
      { name: 'Node.js', level: 88, color: '#00d48a' },
      { name: 'Python', level: 80, color: '#ffd700' },
      { name: 'Go', level: 75, color: '#00f0ff' },
      { name: 'PostgreSQL', level: 85, color: '#006eff' },
    ],
  },
  {
    category: 'DevOps',
    items: [
      { name: 'Docker', level: 82, color: '#006eff' },
      { name: 'AWS', level: 78, color: '#ff9900' },
      { name: 'CI/CD', level: 85, color: '#00d48a' },
      { name: 'Linux', level: 80, color: '#ffd700' },
    ],
  },
  {
    category: '设计工具',
    items: [
      { name: 'Figma', level: 75, color: '#ff00e5' },
      { name: 'Photoshop', level: 70, color: '#00f0ff' },
      { name: 'Blender', level: 60, color: '#ff9900' },
    ],
  },
];

export const projects = [
  {
    title: '电商平台',
    description: '基于 React + Node.js 的全栈电商解决方案，支持商品管理、购物车、订单系统、支付集成等功能，月活用户 10 万+。',
    tech: ['React', 'Node.js', 'MongoDB', 'Redis'],
    color: '#00f0ff',
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: '实时协作白板',
    description: '基于 WebSocket + Canvas 的实时协作白板应用，支持多人同时绘制、图形编辑、图层管理、撤销重做等功能。',
    tech: ['React', 'WebSocket', 'Canvas API', 'Express'],
    color: '#b400ff',
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: 'AI 智能客服系统',
    description: '集成 GPT 模型的智能客服系统，支持自然语言理解、多轮对话、知识库检索、人工转接等功能，已服务 50+ 企业客户。',
    tech: ['Python', 'FastAPI', 'React', 'PostgreSQL'],
    color: '#ff00e5',
    liveUrl: '#',
    codeUrl: '#',
  },
  {
    title: '数据可视化大屏',
    description: '企业级数据可视化大屏展示系统，支持实时数据流、多种图表类型、自适应分辨率、主题切换等功能。',
    tech: ['React', 'D3.js', 'WebSocket', 'TypeScript'],
    color: '#006eff',
    liveUrl: '#',
    codeUrl: '#',
  },
];

export const awards = [
  {
    year: '2025',
    title: '全国人工智能创新大赛一等奖',
    org: '中国人工智能学会',
    description: '凭借"基于深度学习的智能医疗影像诊断系统"获得大赛最高奖项。',
  },
  {
    year: '2024',
    title: '年度最佳开源贡献者',
    org: '开源中国社区',
    description: '在 GitHub 上累计获得 5000+ Star，为多个知名开源项目贡献核心代码。',
  },
  {
    year: '2023',
    title: '公司年度技术创新奖',
    org: '某互联网大厂',
    description: '主导的前端性能优化方案使核心页面加载速度提升 60%，获公司年度最高技术奖项。',
  },
  {
    year: '2022',
    title: 'ACM 程序设计竞赛银牌',
    org: 'ACM 中国区组委会',
    description: '在 ACM-ICPC 亚洲区域赛中取得银牌成绩，展现了扎实的算法功底。',
  },
  {
    year: '2021',
    title: '优秀毕业生',
    org: '某 985 高校',
    description: '以专业前 5% 的成绩毕业，毕设项目获评校级优秀毕业论文。',
  },
];
