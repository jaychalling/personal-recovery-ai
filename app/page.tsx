'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CheckCircle, AlertCircle, XCircle, Calculator, FileText, Users, Building2, Loader2, ArrowLeft, ArrowRight } from 'lucide-react';

interface FormData {
  // Step 1: 소득 정보
  monthlyIncome: string;
  incomeType: string;
  employmentStatus: string;
  
  // Step 2: 부채 정보  
  unsecuredDebt: string;
  securedDebt: string;
  debtTypes: string[];
  
  // Step 3: 재산 정보
  realEstate: string;
  vehicles: string;
  deposits: string;
  
  // Step 4: 가족 정보
  dependents: string;
  dependentDetails: string;
}

interface AnalysisResult {
  qualification: boolean;
  possibility: 'high' | 'medium' | 'low';
  possibilityPercent: number;
  estimatedPayment: number;
  estimatedPeriod: number;
  estimatedDischarge: number;
  reasons: string[];
  nextSteps: string[];
  aiExplanation?: string;
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    monthlyIncome: '',
    incomeType: '',
    employmentStatus: '',
    unsecuredDebt: '',
    securedDebt: '',
    debtTypes: [],
    realEstate: '',
    vehicles: '',
    deposits: '',
    dependents: '0',
    dependentDetails: '',
  });
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const debtTypeOptions = [
    '신용카드',
    '은행대출', 
    '저축은행/캐피탈',
    '사채/개인돈',
    '통신비/공과금',
    '세금체납',
  ];

  const handleDebtTypeToggle = (type: string) => {
    setFormData(prev => ({
      ...prev,
      debtTypes: prev.debtTypes.includes(type)
        ? prev.debtTypes.filter(t => t !== type)
        : [...prev.debtTypes, type]
    }));
  };

  const analyzeRecovery = async () => {
    setIsAnalyzing(true);
    
    try {
      const income = parseInt(formData.monthlyIncome) || 0;
      const unsecuredDebt = parseInt(formData.unsecuredDebt) || 0;
      const securedDebt = parseInt(formData.securedDebt) || 0;
      const totalDebt = unsecuredDebt + securedDebt;
      const totalAssets = (parseInt(formData.realEstate) || 0) + 
                         (parseInt(formData.vehicles) || 0) + 
                         (parseInt(formData.deposits) || 0);
      const dependents = parseInt(formData.dependents) || 0;

      // 개인회생 자격 요건 확인
      const qualification = 
        unsecuredDebt <= 1000000000 && // 무담보 10억 이하
        (unsecuredDebt + securedDebt) <= 1500000000 && // 담보포함 15억 이하  
        income > 0; // 정기소득 존재

      // 가용소득 계산
      const minLiving = 1200000 + (dependents * 400000); // 최저생계비
      const disposableIncome = Math.max(0, income - minLiving);
      
      // 예상 변제금 계산
      const estimatedPayment = Math.round(disposableIncome * 0.7);
      
      // 변제기간 결정
      const debtToIncomeRatio = totalDebt / (income * 12);
      const estimatedPeriod = debtToIncomeRatio > 5 ? 5 : 3;
      
      // 총 변제금액
      const totalPayment = estimatedPayment * 12 * estimatedPeriod;
      
      // 청산가치 보장원칙 적용
      const minPaymentByAssets = totalAssets;
      const finalPayment = Math.max(totalPayment, minPaymentByAssets);
      
      // 예상 탕감액
      const estimatedDischarge = Math.max(0, totalDebt - finalPayment);

      // 가능성 판단 로직 개선
      let possibility: 'high' | 'medium' | 'low';
      let possibilityPercent: number;
      const reasons: string[] = [];

      if (!qualification) {
        possibility = 'low';
        possibilityPercent = 20;
        reasons.push('개인회생 법정 요건에 미달합니다.');
      } else if (disposableIncome < 200000) {
        possibility = 'low';  
        possibilityPercent = 30;
        reasons.push('가용소득이 부족하여 변제계획 수립이 어려울 수 있습니다.');
      } else if (totalAssets > totalDebt * 0.7) {
        possibility = 'medium';
        possibilityPercent = 45;
        reasons.push('재산이 많아 청산가치 보장원칙에 따라 변제금이 높아질 수 있습니다.');
      } else if (debtToIncomeRatio < 3) {
        possibility = 'medium';
        possibilityPercent = 40;
        reasons.push('소득 대비 부채가 적어 개인회생이 꼭 필요하지 않을 수 있습니다.');
      } else if (debtToIncomeRatio > 10) {
        possibility = 'medium';
        possibilityPercent = 55;
        reasons.push('부채가 매우 많아 개인파산이 더 적합할 수 있습니다.');
      } else {
        possibility = 'high';
        possibilityPercent = 85;
        reasons.push('소득 대비 부채 비율이 개인회생에 적합합니다.');
      }

      // 추가 요인 반영
      if (formData.debtTypes.includes('세금체납')) {
        possibilityPercent -= 5;
        reasons.push('세금 체납분은 면책되지 않으므로 별도 처리가 필요합니다.');
      }

      if (formData.employmentStatus === '무직') {
        possibilityPercent -= 15;
        reasons.push('안정적인 소득이 없으면 변제계획 인가가 어려울 수 있습니다.');
      }

      const nextSteps = [
        '정확한 채권자별 부채 목록 작성',
        '최근 3개월간 소득증명 서류 준비',  
        '부동산, 차량 등 재산 목록 및 평가',
        '법무사/변호사 상담을 통한 정확한 검토',
      ];

      const analysisResult: AnalysisResult = {
        qualification,
        possibility,
        possibilityPercent: Math.max(10, Math.min(95, possibilityPercent)),
        estimatedPayment,
        estimatedPeriod,
        estimatedDischarge,
        reasons,
        nextSteps,
      };

      // OpenAI 설명 생성 요청
      try {
        const response = await fetch('/api/explain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            qualification,
            monthlyIncome: income,
            unsecuredDebt,
            securedDebt,
            assets: totalAssets,
            dependents,
            estimatedPayment,
            possibilityPercent: analysisResult.possibilityPercent
          })
        });

        if (response.ok) {
          const { explanation } = await response.json();
          analysisResult.aiExplanation = explanation;
        }
      } catch (error) {
        console.error('AI explanation failed:', error);
      }

      setResult(analysisResult);
      setStep(5); // 결과 페이지로
      
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const formatMoney = (value: number) => {
    return new Intl.NumberFormat('ko-KR').format(value);
  };

  const progressValue = step <= 4 ? (step / 4) * 100 : 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              <span className="text-blue-600">회생가능할까</span>
            </h1>
            <div className="text-sm text-gray-500">
              30초 만에 확인하는 나의 회생 가능성
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Progress Bar */}
        {step <= 4 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">진행률</span>
              <span className="text-sm text-gray-600">{step}/4</span>
            </div>
            <Progress value={progressValue} className="h-2" />
          </div>
        )}

        {/* Step 1: 소득 정보 */}
        {step === 1 && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="text-blue-600" />
                소득 정보
              </CardTitle>
              <CardDescription>
                현재 월 소득과 고용 상태를 입력해주세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="monthlyIncome">월 소득 (세전)</Label>
                <div className="relative">
                  <Input
                    id="monthlyIncome"
                    type="number"
                    value={formData.monthlyIncome}
                    onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                    placeholder="3000000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">원</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="employmentStatus">고용 상태</Label>
                <Select value={formData.employmentStatus} onValueChange={(value) => setFormData({ ...formData, employmentStatus: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="고용 상태를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="정규직">정규직</SelectItem>
                    <SelectItem value="계약직">계약직</SelectItem>
                    <SelectItem value="프리랜서">프리랜서</SelectItem>
                    <SelectItem value="자영업">자영업</SelectItem>
                    <SelectItem value="무직">무직</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="incomeType">소득 유형</Label>
                <Select value={formData.incomeType} onValueChange={(value) => setFormData({ ...formData, incomeType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="주요 소득원을 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="급여">급여 소득</SelectItem>
                    <SelectItem value="사업">사업 소득</SelectItem>
                    <SelectItem value="기타">기타 소득</SelectItem>
                    <SelectItem value="없음">소득 없음</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                onClick={() => setStep(2)}
                disabled={!formData.monthlyIncome || !formData.employmentStatus}
                className="w-full"
                size="lg"
              >
                다음 단계 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Step 2: 부채 정보 */}
        {step === 2 && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="text-blue-600" />
                부채 정보
              </CardTitle>
              <CardDescription>
                현재 보유하고 있는 부채 현황을 입력해주세요.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="unsecuredDebt">무담보 부채 (신용카드, 신용대출 등)</Label>
                <div className="relative">
                  <Input
                    id="unsecuredDebt"
                    type="number"
                    value={formData.unsecuredDebt}
                    onChange={(e) => setFormData({ ...formData, unsecuredDebt: e.target.value })}
                    placeholder="50000000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">원</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="securedDebt">담보 부채 (주택담보대출, 자동차할부 등)</Label>
                <div className="relative">
                  <Input
                    id="securedDebt"
                    type="number"
                    value={formData.securedDebt}
                    onChange={(e) => setFormData({ ...formData, securedDebt: e.target.value })}
                    placeholder="100000000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">원</span>
                </div>
                <p className="text-sm text-gray-500">없으면 0을 입력하세요</p>
              </div>

              <div className="space-y-2">
                <Label>부채 종류 (복수 선택 가능)</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {debtTypeOptions.map((type) => (
                    <Button
                      key={type}
                      variant={formData.debtTypes.includes(type) ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleDebtTypeToggle(type)}
                      className="justify-start"
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(1)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> 이전
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!formData.unsecuredDebt}
                  className="flex-1"
                  size="lg"
                >
                  다음 단계 <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 3: 재산 정보 */}
        {step === 3 && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="text-blue-600" />
                재산 정보
              </CardTitle>
              <CardDescription>
                보유하고 있는 재산을 입력해주세요. (청산가치 보장원칙 적용)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="realEstate">부동산 (집, 땅 등의 시가)</Label>
                <div className="relative">
                  <Input
                    id="realEstate"
                    type="number"
                    value={formData.realEstate}
                    onChange={(e) => setFormData({ ...formData, realEstate: e.target.value })}
                    placeholder="200000000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">원</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="vehicles">차량 (현재 시가)</Label>
                <div className="relative">
                  <Input
                    id="vehicles"
                    type="number"
                    value={formData.vehicles}
                    onChange={(e) => setFormData({ ...formData, vehicles: e.target.value })}
                    placeholder="15000000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">원</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="deposits">예금/적금/주식 등</Label>
                <div className="relative">
                  <Input
                    id="deposits"
                    type="number"
                    value={formData.deposits}
                    onChange={(e) => setFormData({ ...formData, deposits: e.target.value })}
                    placeholder="5000000"
                    className="pr-12"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">원</span>
                </div>
                <p className="text-sm text-gray-500">해당 재산이 없으면 0을 입력하세요</p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(2)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> 이전
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  className="flex-1"
                  size="lg"
                >
                  다음 단계 <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 4: 가족 정보 */}
        {step === 4 && (
          <Card className="w-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="text-blue-600" />
                가족 정보
              </CardTitle>
              <CardDescription>
                부양가족 정보를 입력해주세요. (최저생계비 계산에 반영)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="dependents">부양가족 수 (본인 제외)</Label>
                <Select value={formData.dependents} onValueChange={(value) => setFormData({ ...formData, dependents: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="부양가족 수를 선택하세요" />
                  </SelectTrigger>
                  <SelectContent>
                    {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                      <SelectItem key={n} value={n.toString()}>{n}명</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {parseInt(formData.dependents) > 0 && (
                <div className="space-y-2">
                  <Label htmlFor="dependentDetails">부양가족 관계 (선택사항)</Label>
                  <Input
                    id="dependentDetails"
                    value={formData.dependentDetails}
                    onChange={(e) => setFormData({ ...formData, dependentDetails: e.target.value })}
                    placeholder="예: 배우자, 자녀 2명"
                  />
                </div>
              )}

              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>안내:</strong> 부양가족이 많을수록 최저생계비가 높아져서 
                  가용소득이 줄어들고, 결과적으로 변제금이 낮아질 수 있습니다.
                </p>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={() => setStep(3)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" /> 이전
                </Button>
                <Button
                  onClick={analyzeRecovery}
                  disabled={isAnalyzing}
                  className="flex-1"
                  size="lg"
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      분석 중...
                    </>
                  ) : (
                    '🔍 무료 분석하기'
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 5: 분석 결과 */}
        {step === 5 && result && (
          <div className="space-y-6">
            {/* 가능성 카드 */}
            <Card className={`border-2 ${
              result.possibility === 'high' ? 'border-green-500 bg-green-50' :
              result.possibility === 'medium' ? 'border-yellow-500 bg-yellow-50' :
              'border-red-500 bg-red-50'
            }`}>
              <CardHeader className="text-center pb-2">
                <div className="text-6xl mb-4">
                  {result.possibility === 'high' ? (
                    <CheckCircle className="text-green-500 mx-auto" size={80} />
                  ) : result.possibility === 'medium' ? (
                    <AlertCircle className="text-yellow-500 mx-auto" size={80} />
                  ) : (
                    <XCircle className="text-red-500 mx-auto" size={80} />
                  )}
                </div>
                <CardTitle className="text-3xl">
                  개인회생 가능성: {result.possibility === 'high' ? '높음' : result.possibility === 'medium' ? '보통' : '낮음'}
                </CardTitle>
                <div className={`text-6xl font-bold ${
                  result.possibility === 'high' ? 'text-green-600' :
                  result.possibility === 'medium' ? 'text-yellow-600' :
                  'text-red-600'
                }`}>
                  {result.possibilityPercent}%
                </div>
              </CardHeader>
            </Card>

            {/* AI 설명 */}
            {result.aiExplanation && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">💡 AI 분석 설명</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-700 leading-relaxed">{result.aiExplanation}</p>
                </CardContent>
              </Card>
            )}

            {/* 예상 변제 정보 */}
            <Card>
              <CardHeader>
                <CardTitle>💵 예상 변제 정보</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 rounded-xl p-6 text-center">
                    <p className="text-gray-600 mb-2">예상 월 변제금</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {formatMoney(result.estimatedPayment)}원
                    </p>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-6 text-center">
                    <p className="text-gray-600 mb-2">예상 변제기간</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {result.estimatedPeriod}년
                    </p>
                  </div>
                  <div className="bg-green-50 rounded-xl p-6 text-center">
                    <p className="text-gray-600 mb-2">예상 탕감액</p>
                    <p className="text-3xl font-bold text-green-600">
                      {formatMoney(result.estimatedDischarge)}원
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 분석 이유 */}
            <Card>
              <CardHeader>
                <CardTitle>📋 분석 상세</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {result.reasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">{reason}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* 다음 단계 */}
            <Card>
              <CardHeader>
                <CardTitle>🚀 다음 단계</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {result.nextSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span className="text-gray-700">{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* CTA */}
            <Card className="bg-gradient-to-r from-blue-600 to-blue-500 text-white">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-white">전문가 무료 상담</CardTitle>
                <CardDescription className="text-blue-100">
                  정확한 가능성 판단을 위해 개인회생 전문 법무사 상담을 추천드립니다.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button 
                  size="lg" 
                  className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-3"
                >
                  무료 상담 신청하기 →
                </Button>
                <p className="text-sm text-blue-100 mt-3">
                  * 상담 연결 시 추가 비용이 발생하지 않습니다.
                </p>
              </CardContent>
            </Card>

            {/* 다시하기 */}
            <Button
              onClick={() => {
                setStep(1);
                setResult(null);
                setFormData({
                  monthlyIncome: '',
                  incomeType: '',
                  employmentStatus: '',
                  unsecuredDebt: '',
                  securedDebt: '',
                  debtTypes: [],
                  realEstate: '',
                  vehicles: '',
                  deposits: '',
                  dependents: '0',
                  dependentDetails: '',
                });
              }}
              variant="outline"
              className="w-full"
              size="lg"
            >
              다시 분석하기
            </Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-100 py-8 px-4 mt-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
            <h3 className="font-bold text-yellow-800 mb-2">⚠️ 중요한 안내사항</h3>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• 본 서비스는 <strong>참고용 정보 제공</strong> 목적이며, 법률 자문이 아닙니다.</li>
              <li>• 실제 개인회생 가능 여부는 <strong>개별 상황과 법원 판단</strong>에 따라 달라집니다.</li>
              <li>• 정확한 판단을 위해 반드시 <strong>전문가 상담</strong>을 받으시기 바랍니다.</li>
              <li>• 입력하신 정보는 서버에 저장되지 않으며, 분석 후 자동 삭제됩니다.</li>
            </ul>
          </div>
          
          <div className="text-center text-gray-600 text-sm">
            <p className="mb-2">
              회생가능할까 | 개인회생 가능성 사전 확인 서비스
            </p>
            <p>
              <a href="/privacy" className="text-blue-600 hover:underline">개인정보처리방침</a>
              {' • '}
              <a href="/terms" className="text-blue-600 hover:underline">이용약관</a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}