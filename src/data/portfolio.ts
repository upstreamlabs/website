// Editorial order, reviewed 2026-11-30 against releases and active development branches.
const projects = [
  {
    title: 'Octos',
    repo: 'octos-org/octos',
    tags: { en: ['Rust', 'AI agents'], cn: ['Rust', 'AI 智能体'] },
    category: 'infrastructure',
    logo: 'octos.svg',
    github: 'https://github.com/octos-org',
    website: 'https://www.octosai.org/',
    summary: {
      en: 'A Rust runtime that connects AI agents to tools, Slack, and Lark, with approval controls for sensitive actions.',
      cn: '可嵌入应用的 Rust 运行时，让智能体接入工具、Slack 和飞书，并由用户审批敏感操作。',
    },
    en: 'An embeddable Rust runtime for AI agents. Connect a model to Slack or Lark, give it tools, and manage which actions need your approval.',
    cn: '可嵌入应用的 Rust 智能体运行时。开发者可以把模型接入 Slack 或飞书，为它配置工具，并决定哪些操作需要用户审批。',
  },
  {
    title: 'Hagency',
    repo: 'hagency-org/hagency',
    tags: { en: ['Matrix', 'Collaboration'], cn: ['Matrix', '协作'] },
    category: 'application',
    logo: 'hagency.svg',
    github: 'https://github.com/hagency-org',
    website: 'https://hagency.org/en/',
    summary: {
      en: 'A Matrix workspace where teams and coding agents share project rooms and review tool calls.',
      cn: '基于 Matrix 的协作空间。团队可以与编程智能体共享项目聊天室，并审批工具调用。',
    },
    en: 'A Matrix workspace for teams and coding agents. Work in shared project rooms and use the desktop app to manage local agents and approve tool calls.',
    cn: '基于 Matrix 的人机协作工作台。团队可以在项目聊天室里与编程智能体协作，通过桌面客户端管理本地智能体、审批工具调用。',
  },
  {
    title: 'Dora',
    repo: 'dora-rs/dora',
    tags: { en: ['Robotics', 'Rust', 'ROS 2'], cn: ['机器人', 'Rust', 'ROS 2'] },
    category: 'infrastructure',
    logo: 'dora.png',
    github: 'https://github.com/dora-rs/dora',
    website: 'https://dora-rs.ai/',
    summary: {
      en: 'Connect sensors, models, and controllers in a robotics dataflow with Rust, Python, and ROS 2.',
      cn: '用 Rust、Python 和 ROS 2 将传感器、模型和控制器连接成机器人数据流。',
    },
    en: 'Connect robot sensors, models, and controllers in a dataflow. The ROS 2 bridge lets Rust and Python nodes read and adjust parameters on another node.',
    cn: '将机器人传感器、模型和控制器连接成数据流。通过 ROS 2 桥接，Rust 和 Python 节点可以读取、调整其他节点的参数。',
  },
  {
    title: 'Palpo',
    repo: 'palpo-im/palpo',
    tags: { en: ['Matrix', 'Rust', 'PostgreSQL'], cn: ['Matrix', 'Rust', 'PostgreSQL'] },
    category: 'application',
    logo: 'palpo.png',
    github: 'https://github.com/palpo-im/palpo',
    website: 'https://palpo.im/',
    summary: {
      en: 'A Matrix homeserver built with Rust and PostgreSQL for messaging across independently hosted servers.',
      cn: '以 Rust 和 PostgreSQL 构建的 Matrix 服务器，让独立部署的聊天服务互通消息。',
    },
    en: 'A Matrix homeserver built with Rust and PostgreSQL. Version 0.6 improves message sync and interoperability between independently hosted servers.',
    cn: '用 Rust 和 PostgreSQL 构建的 Matrix 服务器。0.6 版改进了消息同步，也让独立部署的服务器之间能更可靠地通信。',
  },
  {
    title: 'Makepad',
    repo: 'makepad/makepad',
    tags: { en: ['Rust', 'GPU'], cn: ['Rust', 'GPU'] },
    category: 'infrastructure',
    logo: 'makepad.png',
    github: 'https://github.com/makepad/makepad',
    website: 'https://makepad.dev/',
    summary: {
      en: 'A Rust UI framework for GPU-rendered native apps, including Robrix and Moly.',
      cn: '支持 GPU 渲染的 Rust 原生界面框架，Robrix 和 Moly 都用它构建应用。',
    },
    en: 'A Rust UI framework for building native apps with GPU rendering. Its widget and platform libraries power applications such as Robrix and Moly.',
    cn: '支持 GPU 渲染的跨平台 Rust UI 框架。Robrix 和 Moly 都使用它的界面组件和平台库来构建原生应用。',
  },
  {
    title: 'OminiX',
    repo: 'OminiX-ai/OminiX-MLX',
    tags: { en: ['MLX', 'Apple Silicon'], cn: ['MLX', 'Apple 芯片'] },
    category: 'infrastructure',
    logo: 'ominix.svg',
    github: 'https://github.com/OminiX-ai',
    website: 'https://www.ominix.ai/',
    summary: {
      en: 'Run language, speech, and image models locally, with an MLX backend for Apple Silicon.',
      cn: '在本地运行语言、语音和图像模型，并通过 MLX 支持 Apple 芯片。',
    },
    en: 'Run language, speech, and image models on local hardware. On Apple Silicon, the MLX backend also detects and locates lines of text in images with PaddleOCR.',
    cn: '在本地硬件上运行语言、语音和图像模型。在 Apple 芯片上，MLX 后端还可以通过 PaddleOCR 识别图片中的文字，并标出每一行的位置。',
  },
  {
    title: 'Robrix',
    repo: 'project-robius/robrix',
    tags: { en: ['Matrix', 'Encryption'], cn: ['Matrix', '加密'] },
    category: 'application',
    logo: 'robrix.png',
    github: 'https://github.com/project-robius/robrix',
    website: 'https://robrix.app/',
    summary: {
      en: 'An encrypted Matrix chat client for desktop and mobile, built with Makepad.',
      cn: '用 Makepad 构建的 Matrix 聊天客户端，支持桌面、移动设备和端到端加密。',
    },
    en: 'A native Matrix chat client for desktop and mobile. It supports end-to-end encryption and can follow the light or dark theme set on your device.',
    cn: '面向桌面和移动设备的原生 Matrix 聊天客户端，支持端到端加密，并能跟随系统切换深浅色主题。',
  },
  {
    title: 'MoFA',
    repo: 'mofa-org/mofa',
    tags: { en: ['Rust', 'AI agents'], cn: ['Rust', 'AI 智能体'] },
    category: 'application',
    logo: 'mofa.png',
    github: 'https://github.com/mofa-org/mofa',
    website: 'https://mofa.ai/',
    summary: {
      en: 'A modular Rust framework for AI agents with human approval steps and a record of each decision.',
      cn: '模块化 Rust 智能体框架，支持在工作流中加入人工审批并记录决策。',
    },
    en: 'A modular Rust framework for building AI agents. Developers can add human approval steps to a workflow and keep a verifiable record of those decisions.',
    cn: '用于构建 AI 智能体的模块化 Rust 框架。开发者可在工作流中加入人工审批环节，并保留可核验的决策记录。',
  },
  {
    title: 'Project Robius',
    repo: 'project-robius/robius',
    tags: { en: ['Rust', 'Android'], cn: ['Rust', 'Android'] },
    category: 'infrastructure',
    logo: 'robius.png',
    github: 'https://github.com/project-robius',
    website: 'https://robius.rs/',
    summary: {
      en: 'Rust libraries that give native apps access to platform features such as Android file sharing.',
      cn: '为 Rust 原生应用提供跨平台系统接口，支持 Android 文件分享等功能。',
    },
    en: 'Rust libraries for native platform features. Apps can share files on Android and respond to system appearance changes across desktop and mobile.',
    cn: '为 Rust 应用提供跨平台系统接口，支持 Android 文件分享，以及在桌面和移动设备上监听系统外观变化。',
  },
  {
    title: 'Rapier',
    repo: 'dimforge/rapier',
    tags: { en: ['Rust', 'Physics'], cn: ['Rust', '物理仿真'] },
    category: 'infrastructure',
    // Square mark from dimforge/rapier, website/static/img/favicon.png.
    logo: 'rapier.png',
    github: 'https://github.com/dimforge/rapier',
    website: 'https://rapier.rs/',
    summary: {
      en: 'A Rust physics engine for rigid bodies and deformable materials in 2D and 3D simulations.',
      cn: '用于二维和三维仿真的 Rust 物理引擎，可模拟刚体和布料等可变形材料。',
    },
    en: 'A Rust physics engine for 2D and 3D games and simulations. It models rigid bodies as well as deformable materials such as cloth.',
    cn: '面向 2D 和 3D 游戏与仿真的 Rust 物理引擎，支持刚体，也能模拟布料等可变形材料。',
  },
  {
    title: 'Moly',
    repo: 'moly-ai/moly-ai',
    tags: { en: ['Local AI', 'Makepad'], cn: ['本地 AI', 'Makepad'] },
    category: 'application',
    logo: 'moly.webp',
    github: 'https://github.com/moly-ai/moly-ai',
    website: 'https://moly-ai.ai/',
    summary: {
      en: 'A native chat app for working with local AI models and cloud providers in one place.',
      cn: '在同一个原生聊天应用中使用本地模型和云端 AI 服务。',
    },
    en: 'A native AI chat client built with Makepad. Use local models and cloud providers from the same app on desktop or mobile.',
    cn: '基于 Makepad 的原生 AI 聊天客户端，可在桌面或移动设备上使用同一界面与本地模型或云端模型对话。',
  },
  {
    title: 'Moxin LLM',
    repo: 'moxin-org/Moxin-LLM',
    tags: { en: ['Language models', 'Training'], cn: ['语言模型', '训练'] },
    category: 'application',
    logo: 'moxin.png',
    github: 'https://github.com/moxin-org/Moxin-LLM',
    website: 'https://moxin-ai.org/products/moxin-lm/',
    summary: {
      en: 'Open language models with published weights, training code, and data preparation instructions.',
      cn: '开放语言模型，提供模型权重、训练代码及数据准备说明。',
    },
    en: 'A family of open language models. The project publishes model weights, training code, and data preparation instructions so others can reproduce its work.',
    cn: '一组可复现的开放语言模型。项目公开模型权重、训练代码和数据准备说明，方便研究者复现训练过程。',
  },
] as const;

export function getPortfolio(locale: 'en' | 'cn') {
  const cards = projects.map(({ title, category, repo, tags, logo, github, website, summary, en, cn }) => ({
    title,
    category,
    repo,
    github,
    website,
    tags: tags[locale],
    id: title.toLowerCase().replaceAll(' ', '-'),
    description: locale === 'cn' ? cn : en,
    summary: summary[locale],
    image: { src: `/images/project-logos/${logo}`, alt: '' },
    links: [
      { text: 'GitHub', href: github },
      { text: locale === 'cn' ? '官网' : 'Website', href: website },
    ],
  }));

  const byCategory = (items: typeof cards) => ({
    infrastructure: items.filter((item) => item.category === 'infrastructure'),
    applications: items.filter((item) => item.category === 'application'),
  });

  const featured = cards.slice(0, 6);
  return { cards, featured, ...byCategory(cards), more: byCategory(cards.slice(featured.length)) };
}

export type PortfolioProject = ReturnType<typeof getPortfolio>['cards'][number];
