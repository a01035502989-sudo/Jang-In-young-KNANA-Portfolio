import React from 'react';
import { ArrowRight, Quote } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Button from './Button';
import { FEATURES, STATS } from '../constants';

const chartData = [
  { name: '2020', readers: 12000 },
  { name: '2021', readers: 25000 },
  { name: '2022', readers: 38000 },
  { name: '2023', readers: 45000 },
  { name: '2024', readers: 52000 },
];

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center bg-navy-900 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070" 
            alt="Office Building" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/90 to-navy-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-block px-4 py-1.5 bg-gold-500/20 text-gold-500 font-medium text-sm tracking-widest uppercase rounded-full border border-gold-500/30">
                Digital Portfolio
              </div>
              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-white leading-tight">
                진실된 눈으로<br />
                세상을 읽고,<br />
                <span className="text-gold-500">사람과 지역을 잇습니다.</span>
              </h1>
              <p className="text-lg text-gray-300 max-w-lg leading-relaxed">
                경남뉴스통신(KNANA) 대표 장인영입니다.<br />
                정확한 보도와 깊이 있는 통찰로 새로운 미디어의 길을 만듭니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button to="/about-ceo" variant="primary">
                  CEO 프로필 보기
                </Button>
                <Button to="/contact" variant="secondary">
                  제휴/문의하기 <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </div>
            {/* Hero Image (Right) */}
            <div className="hidden lg:block relative h-[600px] w-full rounded-lg overflow-hidden shadow-2xl border-4 border-white/5">
               <img 
                src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?auto=format&fit=crop&q=80&w=1000" 
                alt="CEO Jang In-young" 
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <p className="text-white font-serif italic text-lg">"The pen is the compass of society."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-bold text-navy-900 mb-6">Why KNANA?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-16 leading-relaxed">
            정보의 홍수 속에서 <span className="text-navy-800 font-bold">'진짜 뉴스'</span>와 <span className="text-navy-800 font-bold">'신뢰할 수 있는 파트너'</span>를 찾기 어렵지 않으신가요?
            KNANA는 팩트에 기반한 정론직필과 지역 사회에 대한 깊은 이해를 바탕으로, 비즈니스와 여론을 움직이는 확실한 나침반이 되어드립니다.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {FEATURES.map((feature, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-xl hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
                <div className="w-14 h-14 bg-navy-800 rounded-lg flex items-center justify-center mx-auto mb-6 group-hover:bg-gold-500 transition-colors duration-300">
                  <feature.icon className="text-white w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-navy-900 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof & Stats */}
      <section className="py-24 bg-navy-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Chart Area */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
              <h3 className="text-xl font-bold text-navy-900 mb-2">지속적인 성장 (Monthly Readers)</h3>
              <p className="text-sm text-gray-500 mb-6">지난 5년간의 온/오프라인 통합 독자 수 추이</p>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value/1000}k`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1A365D', color: '#fff', borderRadius: '8px', border: 'none' }}
                      cursor={{fill: '#f1f5f9'}}
                    />
                    <Bar dataKey="readers" radius={[4, 4, 0, 0]}>
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={index === 4 ? '#C5A059' : '#1A365D'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Content Area */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-navy-900 mb-8">
                숫자로 증명하는<br />영향력과 신뢰
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                {STATS.map((stat, idx) => (
                  <div key={idx} className="border-l-4 border-gold-500 pl-6 py-2">
                    <p className="text-4xl font-bold text-navy-900 mb-1">{stat.value}</p>
                    <p className="text-sm font-bold text-gray-800 uppercase tracking-wide">{stat.label}</p>
                    <p className="text-xs text-gray-500 mt-1">{stat.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white p-6 rounded-lg border border-gray-200 relative">
                <Quote className="absolute top-4 left-4 text-gold-500/20 w-10 h-10" />
                <p className="text-gray-700 italic relative z-10 mb-4 pl-4">
                  "장인영 대표님은 지역 현안에 대한 남다른 식견을 가진 분입니다. KNANA와의 협업은 언제나 신뢰할 수 있으며, 결과물은 기대를 뛰어넘습니다."
                </p>
                <div className="flex items-center gap-3 pl-4">
                  <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                    <img src="https://picsum.photos/100/100?random=10" alt="Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-navy-900">김철수</p>
                    <p className="text-xs text-gray-500">경남 지역 기업협회장</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-navy-900 text-center px-4">
        <h2 className="text-3xl font-serif font-bold text-white mb-6">함께 성장하는 파트너가 되겠습니다</h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">KNANA와 함께 경남의 새로운 미래를 그려나가세요.</p>
        <Button to="/contact" variant="secondary" className="px-10">
          지금 바로 문의하기
        </Button>
      </section>
    </div>
  );
};

export default Home;