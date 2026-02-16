import { NextRequest, NextResponse } from 'next/server';

// OpenAI import를 조건부로 처리
let OpenAI: any = null;
let openai: any = null;

// API 키가 있을 때만 OpenAI 초기화
if (process.env.OPENAI_API_KEY) {
  try {
    OpenAI = require('openai').default;
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  } catch (error) {
    console.warn('OpenAI initialization failed:', error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const {
      qualification,
      monthlyIncome,
      unsecuredDebt,
      securedDebt,
      assets,
      dependents,
      estimatedPayment,
      possibilityPercent
    } = await request.json();

    // API 키가 없거나 OpenAI가 초기화되지 않은 경우 폴백 응답
    if (!openai || !process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        explanation: getFailbackExplanation(qualification, possibilityPercent, monthlyIncome, estimatedPayment),
        tokensUsed: 0
      });
    }

    const prompt = `
개인회생 가능성 분석 결과를 바탕으로 사용자에게 친근하고 이해하기 쉬운 설명을 작성해주세요.

**사용자 상황:**
- 월소득: ${monthlyIncome?.toLocaleString()}원
- 무담보 부채: ${unsecuredDebt?.toLocaleString()}원
- 담보 부채: ${securedDebt?.toLocaleString()}원  
- 총 재산: ${assets?.toLocaleString()}원
- 부양가족: ${dependents}명
- 개인회생 자격: ${qualification ? '충족' : '미충족'}
- 예상 변제금: 월 ${estimatedPayment?.toLocaleString()}원
- 가능성: ${possibilityPercent}%

**작성 가이드:**
1. 솔직하지만 따뜻한 톤으로 작성
2. 법률 용어는 쉽게 풀어서 설명
3. 2-3문장으로 간결하게
4. 장단점을 균형있게 언급
5. "~것 같습니다", "~로 보입니다" 등 가능성 표현 사용

예시 결과만 제공하고, "결과:" 등의 라벨은 제외하세요.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "당신은 개인회생 전문가입니다. 복잡한 법률 내용을 일반인이 이해하기 쉽게 설명합니다."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    const explanation = completion.choices[0]?.message?.content?.trim() || 
      getFailbackExplanation(qualification, possibilityPercent, monthlyIncome, estimatedPayment);

    return NextResponse.json({
      explanation,
      tokensUsed: completion.usage?.total_tokens || 0
    });

  } catch (error) {
    console.error('OpenAI API Error:', error);
    
    // 에러 발생 시 폴백 메시지 반환
    const {
      qualification,
      possibilityPercent,
      monthlyIncome,
      estimatedPayment
    } = await request.json();
    
    return NextResponse.json({
      explanation: getFailbackExplanation(qualification, possibilityPercent, monthlyIncome, estimatedPayment),
      tokensUsed: 0
    });
  }
}

// 폴백 설명 생성 함수
function getFailbackExplanation(
  qualification: boolean, 
  possibilityPercent: number, 
  monthlyIncome: number, 
  estimatedPayment: number
): string {
  if (!qualification) {
    return "현재 입력하신 정보로는 개인회생 법정 요건에 미달하는 것으로 보입니다. 정확한 판단을 위해 전문가 상담을 받아보시길 권합니다.";
  }
  
  if (possibilityPercent >= 70) {
    return `월소득 ${monthlyIncome?.toLocaleString()}원 기준으로 개인회생이 가능해 보입니다. 예상 변제금 ${estimatedPayment?.toLocaleString()}원으로 3-5년간 변제하시면 됩니다. 다만 개인별 상황에 따라 달라질 수 있으니 전문가 상담을 받아보세요.`;
  } else if (possibilityPercent >= 40) {
    return `현재 상황에서는 개인회생이 어려울 수도 있지만, 조건을 개선하면 가능할 수도 있습니다. 정확한 가능성 판단을 위해 개인회생 전문 법무사와 상담받아보시길 권합니다.`;
  } else {
    return `입력하신 조건으로는 개인회생보다 다른 채무 정리 방안이 더 적합할 수 있습니다. 개인파산이나 채무조정 등 다른 옵션도 검토해보시고, 전문가와 상담받아보세요.`;
  }
}