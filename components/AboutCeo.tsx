import React from 'react';
import { Quote } from 'lucide-react';
import Button from './Button';

const AboutCeo: React.FC = () => {
  return (
    <div className="w-full pt-20">
      {/* CEO Hero */}
      <section className="relative bg-white py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            
            {/* Image Side */}
            <div className="w-full lg:w-1/2 relative">
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl aspect-[3/4] lg:aspect-[4/5]">
                <img 
                  src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=1000" 
                  alt="CEO Portrait" 
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decoration Element */}
              <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 bg-navy-50 rounded-full -z-0"></div>
              <div className="absolute -top-10 -left-10 w-1/3 h-1/3 border-[20px] border-gold-500/10 rounded-full -z-0"></div>
            </div>

            {/* Text Side */}
            <div className="w-full lg:w-1/2 pt-10">
              <h1 className="text-4xl lg:text-5xl font-serif font-bold text-navy-900 mb-2">장인영</h1>
              <p className="text-xl text-gold-600 font-medium mb-8">KNANA 대표이사 / 발행인</p>
              
              <div className="space-y-6 text-gray-600 leading-relaxed mb-10">
                <p>
                  <span className="text-2xl font-serif text-navy-800 float-left mr-2 mt-[-6px]">"</span>
                  안녕하십니까, 장인영입니다. 미디어 환경이 급변하고 정보가 범람하는 시대입니다. 
                  하지만 시대가 변해도 변하지 않는 가치는 '진실'입니다. 저는 지난 15년간 현장을 누비며, 
                  단순한 사실 전달을 넘어 그 이면의 의미를 찾는 데 주력해왔습니다.
                </p>
                <p>
                  저널리스트로서의 치열함과 경영인으로서의 유연함을 겸비하여, 
                  경남뉴스통신을 단순한 언론사가 아닌 지역 사회의 발전을 견인하는 
                  지적 플랫폼으로 성장시키고자 합니다.
                </p>
              </div>

              {/* Philosophy Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                <div className="bg-navy-900 p-6 rounded-lg text-white">
                  <h3 className="text-gold-500 font-bold mb-2 text-lg">Fact-based</h3>
                  <p className="text-sm text-gray-300">확인되지 않은 사실은 보도하지 않습니다. 철저한 검증이 우리의 힘입니다.</p>
                </div>
                <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-sm">
                  <h3 className="text-navy-900 font-bold mb-2 text-lg">Human-centric</h3>
                  <p className="text-sm text-gray-600">기사 이전에 사람이 있습니다. 언제나 상생과 공존을 고민합니다.</p>
                </div>
              </div>

              {/* Career List */}
              <div className="border-t border-gray-200 pt-8">
                <h3 className="font-bold text-navy-900 mb-4 uppercase tracking-widest text-sm">Career Highlight</h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  <li className="flex gap-4">
                    <span className="font-bold min-w-[80px]">2020 - 現</span>
                    <span>경남뉴스통신(KNANA) 대표이사</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-bold min-w-[80px]">2015 - 2019</span>
                    <span>OO일보 정치부 부국장</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-bold min-w-[80px]">2010 - 2014</span>
                    <span>XX방송 보도국 사회부 팀장</span>
                  </li>
                  <li className="flex gap-4">
                    <span className="font-bold min-w-[80px]">Awards</span>
                    <span>2018 한국기자협회 '이달의 기자상' 수상</span>
                  </li>
                </ul>
              </div>

              <div className="mt-12">
                <Button to="/contact" variant="outline">
                  CEO에게 이메일 보내기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutCeo;