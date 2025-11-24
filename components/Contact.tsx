import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import Button from './Button';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    type: 'general',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("문의가 접수되었습니다. 담당자가 곧 연락드리겠습니다.");
    setFormData({ name: '', email: '', type: 'general', message: '' });
  };

  return (
    <div className="w-full pt-20">
      {/* Header */}
      <section className="bg-navy-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-4">성공적인 파트너십의 시작</h1>
          <p className="text-gray-300 text-lg">
            언제든 열려 있습니다. 취재 제보, 광고 문의, 강연 요청을 환영합니다.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-2xl shadow-xl overflow-hidden">
            
            {/* Contact Info (Left) */}
            <div className="w-full lg:w-1/3 bg-navy-800 p-10 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold mb-8 text-gold-500">Contact Information</h3>
                <ul className="space-y-8">
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <MapPin className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase mb-1">Address</p>
                      <p className="text-gray-200">경상남도 창원시 성산구<br />중앙대로 123, KNANA 빌딩 5층</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <Phone className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase mb-1">Phone / Fax</p>
                      <p className="text-gray-200">055-123-4567</p>
                      <p className="text-gray-400 text-sm">Fax: 055-123-4568</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <Mail className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase mb-1">Email</p>
                      <p className="text-gray-200">press@knana.com</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-lg">
                      <Clock className="text-gold-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 font-bold uppercase mb-1">Business Hours</p>
                      <p className="text-gray-200">Mon - Fri: 09:00 - 18:00</p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="mt-12 pt-8 border-t border-white/10">
                 <p className="text-gray-400 text-sm">
                   CEO 직접 문의가 필요하신 경우, 제목에 [CEO 문의]를 표기해 주세요.
                 </p>
              </div>
            </div>

            {/* Form (Right) */}
            <div className="w-full lg:w-2/3 p-10 lg:p-16">
              <h3 className="text-2xl font-bold text-navy-900 mb-6">문의하기</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">이름</label>
                    <input 
                      type="text" 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition-all"
                      placeholder="홍길동"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">이메일</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition-all"
                      placeholder="example@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">문의 유형</label>
                  <select 
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="general">일반 문의</option>
                    <option value="report">취재/제보</option>
                    <option value="ad">광고/제휴</option>
                    <option value="speech">강연/인터뷰 요청</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">내용</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-navy-800 focus:border-transparent outline-none transition-all resize-none"
                    placeholder="문의하실 내용을 상세히 적어주세요."
                  ></textarea>
                </div>

                <div className="pt-4">
                  <Button type="submit" variant="primary" className="w-full md:w-auto">
                    문의하기 <Send className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-12 bg-white rounded-xl shadow-sm border border-gray-200 p-4 h-80 relative overflow-hidden">
            <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center text-gray-400 rounded-lg">
               <MapPin size={48} className="mb-2 text-gray-300" />
               <p className="font-bold">Google Maps / Kakao Maps Area</p>
               <p className="text-sm">실제 지도 API 연동 영역입니다.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;