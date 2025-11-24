import { PenTool, Handshake, MonitorSmartphone } from 'lucide-react';
import { NavItem, Feature, Stat, Article } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'CEO Profile', path: '/about-ceo' },
  { label: 'About KNANA', path: '/company' },
  { label: 'Portfolio', path: '/highlights' },
  { label: 'Contact', path: '/contact' },
];

export const COLORS = {
  primary: '#1A365D',
  secondary: '#C5A059',
  textLight: '#F3F4F6',
  textDark: '#1F2937',
};

export const FEATURES: Feature[] = [
  {
    icon: PenTool,
    title: "날카로운 통찰",
    description: "단순 보도를 넘어 현상의 이면을 꿰뚫어 보는 칼럼과 심층 분석 기사를 제공하여 독자에게 새로운 시각을 제시합니다."
  },
  {
    icon: Handshake,
    title: "폭넓은 네트워크",
    description: "지자체, 지역 기업, 그리고 시민사회를 아우르는 KNANA만의 강력한 인적·물적 인프라로 연결의 가치를 실현합니다."
  },
  {
    icon: MonitorSmartphone,
    title: "디지털 혁신",
    description: "종이 신문의 물리적 한계를 넘어, 웹과 모바일에 최적화된 실시간 뉴스 큐레이션으로 언제 어디서나 소식을 전합니다."
  }
];

export const STATS: Stat[] = [
  { label: "설립 연차", value: "10+", description: "Years of Experience" },
  { label: "월간 독자", value: "50k+", description: "Monthly Readers" },
  { label: "파트너십", value: "120+", description: "Corporate Partners" },
];

export const PORTFOLIO_ITEMS: Article[] = [
  {
    id: 1,
    title: "[기획] 경남의 미래 산업, 현장을 가다",
    category: "Economy",
    date: "2023.10.15",
    image: "https://picsum.photos/800/600?random=1"
  },
  {
    id: 2,
    title: "지자체장에게 듣는다: 릴레이 인터뷰",
    category: "Politics",
    date: "2023.11.02",
    image: "https://picsum.photos/800/600?random=2"
  },
  {
    id: 3,
    title: "지역 소상공인 연합회 MOU 체결식",
    category: "Partnership",
    date: "2023.12.10",
    image: "https://picsum.photos/800/600?random=3"
  },
  {
    id: 4,
    title: "글로벌 미디어 포럼 개최: 뉴미디어의 미래",
    category: "Event",
    date: "2024.01.20",
    image: "https://picsum.photos/800/600?random=4"
  },
  {
    id: 5,
    title: "KNANA 선정 '올해의 혁신 기업' 시상식",
    category: "Award",
    date: "2024.02.15",
    image: "https://picsum.photos/800/600?random=5"
  },
  {
    id: 6,
    title: "지역 문화유산 탐방 시리즈: 숨겨진 보물을 찾아",
    category: "Culture",
    date: "2024.03.01",
    image: "https://picsum.photos/800/600?random=6"
  }
];