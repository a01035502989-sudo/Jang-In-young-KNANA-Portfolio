import React from 'react';
import { Calendar, Tag, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_ITEMS } from '../constants';

const Portfolio: React.FC = () => {
  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold text-navy-900 mb-4">우리가 만들어온 발자취</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            KNANA와 장인영 대표가 함께한 주요 취재 현장과 협력 사례입니다.<br/>
            지역 사회의 변화를 이끄는 순간들을 기록합니다.
          </p>
        </div>
      </section>

      {/* Highlights Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PORTFOLIO_ITEMS.map((item) => (
              <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-navy-900 uppercase tracking-wide shadow-sm">
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-center text-gray-500 text-xs mb-3 space-x-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Tag size={14} />
                      News
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-navy-900 mb-3 line-clamp-2 group-hover:text-gold-600 transition-colors">
                    {item.title}
                  </h3>
                  <div className="pt-4 border-t border-gray-100 flex justify-end">
                    <span className="inline-flex items-center text-sm font-medium text-navy-800 hover:text-gold-600 transition-colors cursor-pointer">
                      자세히 보기 <ArrowUpRight size={16} className="ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="px-8 py-3 bg-white border border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 hover:text-navy-900 transition-colors">
              더 많은 기사 보기
            </button>
          </div>
        </div>
      </section>

      {/* MOU Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-navy-900 mb-10 text-center">Partnership Highlight</h2>
          <div className="bg-navy-900 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500 rounded-full blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-full md:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?auto=format&fit=crop&q=80&w=1000" 
                  alt="MOU Ceremony" 
                  className="rounded-lg shadow-2xl border-2 border-white/10"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div className="inline-block px-3 py-1 bg-gold-500 text-navy-900 font-bold text-xs rounded">MOU 체결</div>
                <h3 className="text-3xl font-bold">지역 대학 산학협력 협약</h3>
                <p className="text-gray-300 leading-relaxed">
                  KNANA는 OO대학교와 함께 미디어 인재 양성을 위한 산학협력을 체결했습니다.
                  학생들에게 현장 실습 기회를 제공하고, 뉴미디어 트렌드를 공동 연구하여
                  지역 저널리즘의 미래를 밝힙니다.
                </p>
                <div className="pt-4">
                   <p className="font-serif italic text-gold-400">"교육이 미래다. 언론이 학교다."</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;