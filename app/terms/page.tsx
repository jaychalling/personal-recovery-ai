import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export default function TermsOfService() {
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
              <FileText className="text-blue-600" />
              서비스 이용약관
            </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <div className="space-y-8 text-gray-700">
              
              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제1조 (목적)</h2>
                <p>
                  본 약관은 회생가능할까(이하 "서비스")가 제공하는 개인회생 가능성 
                  사전 분석 서비스의 이용과 관련하여 서비스 제공자와 이용자 간의 
                  권리, 의무 및 책임사항을 규정함을 목적으로 합니다.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제2조 (용어의 정의)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li><strong>"서비스"</strong>라 함은 "회생가능할까"가 제공하는 개인회생 가능성 분석 도구를 의미합니다.</li>
                  <li><strong>"이용자"</strong>라 함은 본 약관에 따라 서비스를 이용하는 개인을 의미합니다.</li>
                  <li><strong>"분석 결과"</strong>라 함은 이용자가 입력한 정보를 바탕으로 생성된 개인회생 가능성 예측값을 의미합니다.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제3조 (서비스의 성격)</h2>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <h3 className="font-bold text-yellow-800 mb-3">⚠️ 중요: 서비스 제한사항</h3>
                  <ol className="list-decimal pl-6 space-y-2 text-yellow-700">
                    <li>본 서비스는 <strong>정보 제공 및 참고용 도구</strong>로서, 법률 자문이나 전문적인 법적 서비스가 아닙니다.</li>
                    <li>분석 결과는 <strong>예상치</strong>이며, 실제 개인회생 절차 결과와 다를 수 있습니다.</li>
                    <li>정확한 판단은 반드시 <strong>변호사, 법무사 등 전문가 상담</strong>을 통해 받으시기 바랍니다.</li>
                    <li>본 서비스는 <strong>대한변호사회가 정한 변호사법에 따른 법률 서비스가 아닙니다</strong>.</li>
                  </ol>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제4조 (서비스 이용)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>본 서비스는 무료로 제공되며, 별도의 회원가입이 필요하지 않습니다.</li>
                  <li>이용자는 정확한 정보를 입력하여야 하며, 허위 정보 입력으로 인한 결과에 대해서는 책임을 지지 않습니다.</li>
                  <li>서비스는 24시간 제공을 원칙으로 하나, 시스템 점검 등 불가피한 경우 일시 중단될 수 있습니다.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제5조 (정보의 정확성 및 책임 제한)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>
                    <strong>분석 결과의 한계:</strong> 본 서비스가 제공하는 분석 결과는 
                    일반적인 기준에 따른 예상치이며, 개별 상황의 특수성을 모두 
                    반영하지 못할 수 있습니다.
                  </li>
                  <li>
                    <strong>법적 효력 없음:</strong> 분석 결과는 법적 효력이 없으며, 
                    법원의 실제 판단과 다를 수 있습니다.
                  </li>
                  <li>
                    <strong>전문가 상담 권고:</strong> 모든 이용자는 중요한 결정을 내리기 전에 
                    반드시 전문가 상담을 받을 것을 권장합니다.
                  </li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제6조 (면책조항)</h2>
                <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                  <h3 className="font-bold text-red-800 mb-3">📋 면책 사항</h3>
                  <ol className="list-decimal pl-6 space-y-2 text-red-700">
                    <li>서비스 제공자는 이용자가 서비스를 이용하여 얻은 정보로 인한 직간접적인 손해에 대하여 책임을 지지 않습니다.</li>
                    <li>분석 결과를 바탕으로 한 이용자의 의사결정으로 인한 결과에 대해 책임을 지지 않습니다.</li>
                    <li>제3자가 제공하는 법률 서비스의 질이나 결과에 대해서는 책임을 지지 않습니다.</li>
                    <li>시스템 오류, 네트워크 장애 등 기술적 문제로 인한 서비스 중단에 대해서는 고의 또는 중대한 과실이 없는 한 책임을 지지 않습니다.</li>
                  </ol>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제7조 (개인정보보호)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>
                    <strong>정보 저장 안 함:</strong> 본 서비스는 이용자가 입력하는 
                    재정 정보를 서버에 저장하지 않습니다.
                  </li>
                  <li>
                    <strong>실시간 처리:</strong> 모든 계산은 이용자의 브라우저에서 
                    실시간으로 처리되며, 분석 완료 후 자동으로 삭제됩니다.
                  </li>
                  <li>
                    자세한 개인정보 처리 방침은 별도의 
                    <Link href="/privacy" className="text-blue-600 underline">개인정보처리방침</Link>에서 
                    확인할 수 있습니다.
                  </li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제8조 (서비스의 변경 및 중단)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>서비스 제공자는 운영상, 기술상의 필요에 따라 제공하는 서비스를 변경할 수 있습니다.</li>
                  <li>서비스의 전부 또는 일부를 중단하고자 하는 경우에는 사전에 홈페이지에 공지합니다.</li>
                  <li>무료 서비스의 특성상, 별도의 보상이나 예고 없이 중단될 수 있습니다.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제9조 (금지행위)</h2>
                <p>이용자는 다음과 같은 행위를 하여서는 안 됩니다:</p>
                <ul className="list-disc pl-6 space-y-1 mt-2">
                  <li>서비스의 안정적 운영을 방해하는 행위</li>
                  <li>다른 이용자의 개인정보를 수집, 저장, 공개하는 행위</li>
                  <li>서비스를 상업적 목적으로 무단 이용하는 행위</li>
                  <li>허위 정보를 의도적으로 입력하여 서비스를 오남용하는 행위</li>
                  <li>서비스의 소스코드를 무단으로 복제, 배포, 수정하는 행위</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제10조 (지적재산권)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>서비스에 사용된 콘텐츠, 디자인, 로고 등의 지적재산권은 서비스 제공자에게 있습니다.</li>
                  <li>이용자는 서비스를 이용하여 얻은 정보를 무단으로 복제, 배포, 상업적으로 이용할 수 없습니다.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제11조 (분쟁의 해결)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>본 서비스 이용과 관련하여 발생한 분쟁에 대해서는 대한민국 법을 적용합니다.</li>
                  <li>서비스 이용으로 발생한 분쟁에 대한 소송은 서비스 제공자의 본사 소재지를 관할하는 법원에서 진행합니다.</li>
                  <li>분쟁 발생 시 상호 협의를 통한 원만한 해결을 우선으로 합니다.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제12조 (약관의 개정)</h2>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>본 약관은 관련 법령의 변경이나 서비스 개선을 위해 변경될 수 있습니다.</li>
                  <li>약관이 변경되는 경우, 변경된 약관을 홈페이지에 공지합니다.</li>
                  <li>이용자가 변경된 약관에 동의하지 않는 경우, 서비스 이용을 중단할 수 있습니다.</li>
                </ol>
              </section>

              <section>
                <h2 className="text-xl font-bold mb-4 text-gray-900">제13조 (문의 및 연락처)</h2>
                <div className="bg-gray-50 border rounded-lg p-4">
                  <p><strong>서비스 관련 문의:</strong> admin@hoesaeng.kr</p>
                  <p><strong>기술 지원:</strong> 웹사이트 내 문의 기능 이용</p>
                  <p className="text-sm text-gray-600 mt-2">
                    서비스 이용 중 문제가 발생하거나 궁금한 사항이 있으시면 언제든지 연락해 주시기 바랍니다.
                  </p>
                </div>
              </section>

              <div className="border-t pt-8 mt-8">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="font-bold text-blue-800 mb-3">📜 약관 요약</h3>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <h4 className="font-semibold text-blue-700">✅ 이용자 권리</h4>
                      <ul className="list-disc pl-4 text-blue-600 space-y-1">
                        <li>무료 서비스 이용</li>
                        <li>개인정보 보호</li>
                        <li>언제든 이용 중단 가능</li>
                        <li>분쟁 시 협의 우선</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-700">⚠️ 이용자 주의사항</h4>
                      <ul className="list-disc pl-4 text-blue-600 space-y-1">
                        <li>참고용 정보임을 인지</li>
                        <li>전문가 상담 필수</li>
                        <li>정확한 정보 입력</li>
                        <li>법적 효력 없음 이해</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="text-center mt-6 pt-6 border-t">
                  <p className="text-gray-600">
                    <strong>시행일자:</strong> 2026년 2월 16일<br />
                    <strong>최종 수정:</strong> 2026년 2월 16일
                  </p>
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
    title: '서비스 이용약관 - 회생가능할까',
    description: '회생가능할까 서비스의 이용약관입니다. 서비스 이용 시 주의사항과 면책조항을 확인하세요.',
  };
}