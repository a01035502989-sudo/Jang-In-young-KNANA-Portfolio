import React from 'react';
import { Target, Eye, Users, Map, Layers, Video } from 'lucide-react';
import Button from './Button';

const AboutCompany: React.FC = () => {
  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section className="bg-navy-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-6">지역을 넘어 세계로, KNANA</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            경남뉴스통신은 가장 빠르고 정확한 뉴스로 독자의 알 권리를 충족시키며,<br className="hidden md:block"/>
            건전한 여론 형성을 주도합니다.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-10 rounded-xl border-t-4 border-navy-800">
              <div className="flex items-center gap-4 mb-6">
                <Target className="text-navy-800 w-8 h-8" />
                <h2 className="text-2xl font-bold text-navy-900">Mission</h2>
              </div>
              <p className="text-lg font-serif italic text-gray-700 mb-4">"공정한 보도, 건전한 여론 형성"</p>
              <p className="text-gray-600 leading-relaxed">
                우리는 어떤 외압에도 흔들리지 않는 객관성을 유지하며, 
                사회적 약자를 대변하고 정의를 수호하는 언론의 본령을 다합니다.
              </p>
            </div>
            <div className="bg-navy-800 p-10 rounded-xl border-t-4 border-gold-500 text-white">
              <div className="flex items-center gap-4 mb-6">
                <Eye className="text-gold-500 w-8 h-8" />
                <h2 className="text-2xl font-bold">Vision</h2>
              </div>
              <p className="text-lg font-serif italic text-gray-200 mb-4">"경남을 대표하는 No.1 디지털 미디어 플랫폼"</p>
              <p className="text-gray-300 leading-relaxed">
                단순한 뉴스 전달을 넘어, 데이터와 기술을 결합하여 
                지역 사회의 문제를 해결하는 솔루션 저널리즘을 지향합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Areas */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-navy-900">주요 보도 영역</h2>
            <div className="w-16 h-1 bg-gold-500 mx-auto mt-4"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <Map className="text-navy-800 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">정치 / 행정</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                시/도 의회 및 지자체의 정책을 심층 분석하고, 
                지역 발전을 위한 의제를 발굴하여 보도합니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-gold-100 rounded-lg flex items-center justify-center mb-6">
                <Layers className="text-gold-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">경제 / 산업</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                경남 지역의 핵심 산업 동향과 강소기업을 소개하며,
                지역 경제 활성화를 위한 가교 역할을 합니다.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <Video className="text-purple-700 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-3">문화 / 관광</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                지역 축제, 맛집, 여행 명소를 큐레이션하여
                경남의 아름다움을 국내외에 알립니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Organization */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-navy-900 mb-12 text-center">Organization</h2>
          
          <div className="flex flex-col items-center">
             {/* CEO Node */}
             <div className="bg-navy-900 text-white px-8 py-4 rounded-lg shadow-lg mb-8 text-center relative z-10 w-64">
                <span className="block text-sm text-gold-500 font-bold mb-1">CEO / 발행인</span>
                <span className="block text-xl font-bold">장인영</span>
             </div>

             {/* Connector Line */}
             <div className="w-px h-8 bg-gray-300 mb-8"></div>

             {/* Departments */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 w-full">
                <div className="flex flex-col items-center">
                  <div className="bg-white border-2 border-navy-800 text-navy-900 px-6 py-3 rounded-lg w-full text-center font-bold shadow-sm">
                    취재본부
                  </div>
                  <div className="w-px h-4 bg-gray-300"></div>
                  <div className="text-sm text-gray-500 text-center bg-gray-50 p-2 w-full rounded">
                    정치부 / 경제부 / 사회부
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="bg-white border-2 border-navy-800 text-navy-900 px-6 py-3 rounded-lg w-full text-center font-bold shadow-sm">
                    디지털뉴스국
                  </div>
                  <div className="w-px h-4 bg-gray-300"></div>
                  <div className="text-sm text-gray-500 text-center bg-gray-50 p-2 w-full rounded">
                    온라인편집팀 / SNS팀
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="bg-white border-2 border-navy-800 text-navy-900 px-6 py-3 rounded-lg w-full text-center font-bold shadow-sm">
                    경영기획실
                  </div>
                  <div className="w-px h-4 bg-gray-300"></div>
                  <div className="text-sm text-gray-500 text-center bg-gray-50 p-2 w-full rounded">
                    광고사업팀 / 총무팀
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section className="bg-navy-50 py-16 text-center">
         <p className="text-xl font-serif text-navy-800 mb-6">KNANA의 최신 소식이 궁금하신가요?</p>
         <Button to="/highlights" variant="primary">
            주요 활동 보러가기
         </Button>
      </section>
    </div>
  );
};

export default AboutCompany;