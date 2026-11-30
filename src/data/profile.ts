export interface SocialLink {
  label: string;
  href: string;
  key: 'scholar' | 'github' | 'email';
}

export interface EducationItem {
  period: string;
  institution: string;
  department: string;
  degree: string;
  tag: string;
  accent: string;
}

export interface NewsItem {
  date: string;
  category: 'PAPER' | 'PATENT' | 'AWARD' | 'UPDATE';
  content: string;
  highlight?: string;
}

export interface CompetitionItem {
  year: string;
  title: string;
  track?: string;
  award: string;
  level: 'NATIONAL' | 'PROVINCIAL' | 'SCHOOL';
}

export interface PublicationItem {
  id: string;
  date: string;
  title: string;
  authors: string[];
  venueShort: string;
  venueFull: string;
  url: string;
  tags: string[];
  bibtex: string;
}

export interface PatentItem {
  date: string;
  title: string;
  number: string;
  authors: string[];
}

export type DetailSectionKey = 'news' | 'competitions' | 'publications' | 'patents';

export const profile = {
  name: '徐晟壹',
  nameEn: 'Shengyi Xu',
  role: '本科在读',
  affiliation: '长沙理工大学 · 计算机学院',
  email: '202301150505@csust.edu.cn',
  avatar: '/avatar2.jpg',
  bio: '目前从事机器学习、计算机视觉与图神经网络方向的研究，同时对 AI for 生物交叉领域充满兴趣。致力于将前沿算法理论与实际应用结合，探索人工智能在科学计算与生命科学中的潜在价值。',
  interests: [
    'Machine Learning',
    'Computer Vision',
    'Graph Neural Networks',
    'AI for Biology',
  ],
  links: [
    {
      key: 'scholar',
      label: 'Google Scholar',
      href: 'https://scholar.google.com.hk/citations?user=iN4_mT8AAAAJ&hl=zh-CN',
    },
    {
      key: 'github',
      label: 'GitHub',
      href: 'https://github.com/mrstone4',
    },
    {
      key: 'email',
      label: '202301150505@csust.edu.cn',
      href: 'mailto:202301150505@csust.edu.cn',
    },
  ] as SocialLink[],
};

export const education: EducationItem[] = [
  {
    period: '2027.09 – 未来',
    institution: '北京航空航天大学',
    department: '杭州国际创新研究院',
    degree: '硕士研究生（推免录取）',
    tag: 'INCOMING',
    accent: '#e43f6f',
  },
  {
    period: '2023.09 – 2027.06',
    institution: '长沙理工大学',
    department: '计算机学院',
    degree: '本科在读',
    tag: 'B.ENG',
    accent: '#1fa39c',
  },
];

// 仅保留 2026.06 之后的新闻动态
export const newsList: NewsItem[] = [
  {
    date: '2026.10',
    category: 'AWARD',
    highlight: '国家奖学金',
    content: '获得本科生国家奖学金。',
  },
  {
    date: '2026.09',
    category: 'UPDATE',
    highlight: '推免录取',
    content: '成功保研至北京航空航天大学杭州国际创新研究院。',
  },
  {
    date: '2026.08',
    category: 'PAPER',
    highlight: 'ISBRA 2026',
    content:
      '第一作者论文 DuoDR（面向药物重定位的双流协同对比学习）被第 22 届生物信息学研究与应用国际会议 ISBRA 2026 收录。',
  },
  {
    date: '2026.07',
    category: 'PAPER',
    highlight: 'ICIC 2026',
    content:
      '第一作者论文 PMGENet（解耦细节与连续性的轻量化路面裂缝分割网络）被国际智能计算会议 ICIC 2026 收录。',
  },
];

export const competitions: CompetitionItem[] = [
  {
    year: '2025.12',
    title: '第七届全球校园人工智能算法精英大赛全国总决赛',
    track: '算法挑战赛道',
    award: '全国一等奖',
    level: 'NATIONAL',
  },
  {
    year: '2025.12',
    title: '第七届全球校园人工智能算法精英大赛全国总决赛',
    track: '算法创新赛道',
    award: '全国三等奖',
    level: 'NATIONAL',
  },
];

export const publications: PublicationItem[] = [
  {
    id: 'duodr',
    date: '2026',
    title:
      'DuoDR: Dual-Stream Collaborative Contrastive Learning with Dual-Axis Neighborhood-Aware Refinement for Drug Repositioning',
    authors: [
      'Shengyi Xu',
      'Z. Guo',
      'T. Peng',
      'X. Meng',
      'R. Zheng',
      'W. Li',
      'J. Xiang',
    ],
    venueShort: 'ISBRA 2026',
    venueFull:
      'Bioinformatics Research and Applications: 22nd International Symposium (ISBRA 2026)',
    url: 'https://scholar.google.com.hk/citations?view_op=view_citation&hl=zh-CN&user=iN4_mT8AAAAJ&citation_for_view=iN4_mT8AAAAJ:UeHWp8X0CEIC',
    tags: ['AI for Bio', 'Drug Repositioning', 'Contrastive Learning'],
    bibtex: `@inproceedings{xu2026duodr,
  title={DuoDR: Dual-Stream Collaborative Contrastive Learning with Dual-Axis Neighborhood-Aware Refinement for Drug Repositioning},
  author={Xu, Shengyi and Guo, Z and Peng, T and Meng, X and Zheng, R and Li, W and Xiang, J},
  booktitle={Bioinformatics Research and Applications: 22nd International Symposium (ISBRA)},
  year={2026}
}`,
  },
  {
    id: 'pmgenet',
    date: '2026',
    title:
      'PMGENet: Decoupling Detail and Continuity for Lightweight Road Crack Segmentation',
    authors: [
      'Shengyi Xu',
      'J. Wang',
      'J. Zhang',
      'X. Guo',
      'A. Deng',
      'L. Xu',
      'Q. Li',
      'L. Hu',
    ],
    venueShort: 'ICIC 2026',
    venueFull:
      'International Conference on Intelligent Computing (ICIC 2026), pp. 91–103',
    url: 'https://scholar.google.com.hk/citations?view_op=view_citation&hl=zh-CN&user=iN4_mT8AAAAJ&citation_for_view=iN4_mT8AAAAJ:9yKSN-GCB0IC',
    tags: ['Semantic Segmentation', 'Lightweight'],
    bibtex: `@inproceedings{xu2026pmgenet,
  title={PMGENet: Decoupling Detail and Continuity for Lightweight Road Crack Segmentation},
  author={Xu, Shengyi and Wang, J and Zhang, J and Guo, X and Deng, A and Xu, L and Li, Q and Hu, L},
  booktitle={International Conference on Intelligent Computing (ICIC)},
  pages={91--103},
  year={2026}
}`,
  },
  {
    id: 'holo-track',
    date: '2026.03',
    title:
      'HOLO-Track: Scale-Adaptive Geometric Association with Redundant Initialization Suppression for Multi-Object Tracking',
    authors: ['Shengyi Xu', 'Jian Wang'],
    venueShort: 'RPIC 2026',
    venueFull:
      '2026 International Conference on Robot Perception and Intelligent Control (IEEE)',
    url: 'https://ieeexplore.ieee.org/abstract/document/11517938',
    tags: ['Multi-Object Tracking', 'IEEE'],
    bibtex: `@inproceedings{xu2026holotrack,
  title={HOLO-Track: Scale-Adaptive Geometric Association with Redundant Initialization Suppression for Multi-Object Tracking},
  author={Xu, Shengyi and Wang, Jian},
  booktitle={2026 International Conference on Robot Perception and Intelligent Control (RPIC)},
  year={2026},
  organization={IEEE}
}`,
  },
  {
    id: 'urmnet',
    date: '2026.01',
    title:
      'URMNet: An Lightweight Multi-Directional Fusion Network for Road Crack Segmentation',
    authors: ['Shengyi Xu'],
    venueShort: 'EEICAI 2026',
    venueFull:
      '2026 International Conference on Electrical Engineering, Intelligent Control and Artificial Intelligence (IEEE)',
    url: 'https://ieeexplore.ieee.org/abstract/document/11441881',
    tags: ['Semantic Segmentation', 'IEEE'],
    bibtex: `@inproceedings{xu2026urmnet,
  title={URMNet: An Lightweight Multi-Directional Fusion Network for Road Crack Segmentation},
  author={Xu, Shengyi},
  booktitle={2026 International Conference on Electrical Engineering, Intelligent Control and Artificial Intelligence (EEICAI)},
  year={2026},
  organization={IEEE}
}`,
  },
];

export const patents: PatentItem[] = [
  {
    date: '2026.05.29',
    title: '一种基于双流协同对比与双轴邻域强化的药物重定位方法及系统',
    number: 'CN122393016A',
    authors: ['项炬', '徐晟壹', '郭子豪', '彭天扬'],
  },
  {
    date: '2025.11.13',
    title: '一种基于直方图交互注意力的路面裂缝精确分割方法',
    number: 'CN121564336A',
    authors: ['熊兵', '徐晟壹', '王好', '王建新', '罗元盛', '赵锦元'],
  },
];
