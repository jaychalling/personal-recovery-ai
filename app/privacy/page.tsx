import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Shield } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <h1 className="text-2xl font-bold text-gray-900">
                <span className="text-blue-600">회생가능할까</span>
              </h1>
            </Link>
            <Link href="/">
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                홈으로
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Shield className="text-blue-600" />
              개인정보처리방침
            </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <div className="space-y-8 text-gray-700">
              
              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">1. 개인정보처리방침 개요</h2>
                <p>
                  회생가능할까(이하 "서비스")는 사용자의 개인정보를 중요하게 생각하며, 
                  「개인정보 보호법」, 「정보통신망 이용촉진 및 정보보호 등에 관한 법률」 등 
                  관련 법령을 준수하고 있습니다.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mt-4">
                  <p className="text-green-800 font-semibold">
                    <strong>핵심 원칙:</strong> 본 서비스는 사용자가 입력하는 재정 정보를 
                    <strong> 서버에 저장하지 않습니다</strong>. 모든 계산은 브라우저에서 
                    실시간으로 처리되며, 분석 완료 후 자동으로 삭제됩니다.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">2. 개인정보 수집 현황</h2>
                
                <h3 className="text-lg font-semibold mb-2">2-1. 수집하지 않는 정보</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>월 소득, 부채 금액, 재산 정보 (클라이언트 측에서만 처리)</li>
                  <li>개인 식별 정보 (이름, 주민등록번호, 주소 등)</li>
                  <li>연락처 정보 (전화번호, 이메일 등)</li>
                  <li>로그인 정보 (회원가입 없는 서비스)</li>
                </ul>

                <h3 className="text-lg font-semibold mb-2 mt-4">2-2. 자동 수집 정보</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>웹사이트 방문 통계 (익명화된 접속 통계만 수집)</li>
                  <li>브라우저 정보, IP 주소 (서비스 개선 목적)</li>
                  <li>쿠키 및 유사 기술 사용 여부</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">3. 개인정보 처리 목적</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>서비스 제공:</strong> 개인회생 가능성 분석 및 결과 제공</li>
                  <li><strong>서비스 개선:</strong> 웹사이트 성능 향상 및 사용자 경험 개선</li>
                  <li><strong>법적 의무:</strong> 관련 법령에서 정한 의무 이행</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">4. 개인정보 보유 및 이용기간</h2>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <ul className="space-y-2">
                    <li><strong>재정 정보:</strong> 즉시 삭제 (서버 저장 안 함)</li>
                    <li><strong>웹사이트 로그:</strong> 수집일로부터 1년</li>
                    <li><strong>쿠키:</strong> 브라우저 종료 시 또는 사용자 삭제 시까지</li>
                  </ul>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">5. 개인정보 제3자 제공</h2>
                <p>
                  본 서비스는 원칙적으로 사용자의 개인정보를 제3자에게 제공하지 않습니다. 
                  다만, 다음의 경우에는 예외로 할 수 있습니다:
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                  <li>사용자의 동의가 있는 경우</li>
                  <li>법령의 규정에 의거하거나 수사목적으로 법령에 정해진 절차와 방법에 따라 요청이 있는 경우</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">6. 사용자의 권리</h2>
                <p>사용자는 언제든지 다음과 같은 권리를 행사할 수 있습니다:</p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                  <li>개인정보 처리현황 통지 요구</li>
                  <li>개인정보 처리정지 요구</li>
                  <li>손해배상 청구</li>
                </ul>
                <p className="mt-2">
                  다만, 본 서비스는 개인정보를 저장하지 않으므로, 
                  실질적으로는 브라우저 설정을 통해 쿠키를 관리하실 수 있습니다.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">7. 개인정보 보호책임자</h2>
                <div className="bg-gray-50 border rounded-lg p-4">
                  <p><strong>개인정보 보호책임자:</strong> 서비스 운영진</p>
                  <p><strong>연락처:</strong> admin@hoesaeng.kr</p>
                  <p className="text-sm text-gray-600 mt-2">
                    개인정보 처리와 관련하여 문의사항이 있으시면 언제든지 연락 주시기 바랍니다.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">8. 쿠키(Cookie) 사용</h2>
                <p>
                  본 서비스는 사용자 경험 개선을 위해 쿠키를 사용할 수 있습니다. 
                  쿠키는 웹사이트 방문 시 브라우저에 저장되는 작은 텍스트 파일로, 
                  다음 목적으로 사용됩니다:
                </p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                  <li>웹사이트 기능 개선</li>
                  <li>사용자 선호 설정 기억</li>
                  <li>익명 통계 분석</li>
                </ul>
                <p className="mt-2">
                  사용자는 브라우저 설정을 통해 쿠키 수집을 거부할 수 있습니다.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">9. 정책 변경</h2>
                <p>
                  본 개인정보처리방침은 법령·정책 또는 보안기술의 변경에 따라 
                  내용의 추가·삭제 및 수정이 있을 수 있습니다. 
                  개인정보처리방침이 변경되는 경우 웹사이트를 통해 공지하겠습니다.
                </p>
                <div className="bg-gray-50 border rounded-lg p-4 mt-4">
                  <p><strong>시행일자:</strong> 2026년 2월 16일</p>
                </div>
              </section>

              <div className="border-t pt-8 mt-8">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-bold text-blue-800 mb-3">💡 개인정보 보호 특징</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-semibold text-blue-700">✅ 안전한 점</h4>
                      <ul className="list-disc pl-4 text-blue-600 space-y-1">
                        <li>재정정보 서버 저장 안 함</li>
                        <li>회원가입 불필요</li>
                        <li>개인식별정보 수집 안 함</li>
                        <li>실시간 브라우저 처리</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-700">⚠️ 주의사항</h4>
                      <ul className="list-disc pl-4 text-blue-600 space-y-1">
                        <li>공공장소에서 사용 시 주의</li>
                        <li>분석 결과 화면 캡처 주의</li>
                        <li>브라우저 종료 시 정보 완전 삭제</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export async function generateMetadata() {
  return {
    title: '개인정보처리방침 - 회생가능할까',
    description: '회생가능할까 서비스의 개인정보 처리방침입니다. 사용자 정보 보호 정책을 확인하세요.',
  };
}