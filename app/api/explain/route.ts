import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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
      "분석이 완료되었습니다. 자세한 내용은 전문가 상담을 통해 확인해보세요.";

    return NextResponse.json({
      explanation,
      tokensUsed: completion.usage?.total_tokens || 0
    });

  } catch (error) {
    console.error('OpenAI API Error:', error);
    
    // 폴백 메시지
    return NextResponse.json({
      explanation: "현재 상황을 종합해보면, 개인회생 절차를 진행해볼 만한 조건으로 보입니다. 다만 개인별 상황에 따라 결과가 달라질 수 있으니, 정확한 판단을 위해 전문가 상담을 받아보시길 권합니다.",
      tokensUsed: 0
    });
  }
}