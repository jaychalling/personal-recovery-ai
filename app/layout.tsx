import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: '회생가능할까 - 30초 만에 확인하는 나의 개인회생 가능성',
    template: '%s | 회생가능할까'
  },
  description: '개인회생 자격 요건을 30초 만에 무료로 확인하세요. AI 기반 분석으로 예상 변제금과 탕감액까지 한번에! 개인정보 저장 없음, 즉시 결과 제공.',
  keywords: [
    '개인회생',
    '개인회생 가능성',
    '개인회생 자격',
    '개인회생 계산기',
    '변제금 계산',
    '채무 정리',
    '부채 해결',
    '개인회생 조건',
    '개인회생 신청',
    '무료 상담'
  ],
  authors: [{ name: '회생가능할까' }],
  creator: '회생가능할까',
  publisher: '회생가능할까',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://hoesaeng.kr',
    siteName: '회생가능할까',
    title: '회생가능할까 - 30초 만에 확인하는 나의 개인회생 가능성',
    description: '개인회생 자격 요건을 30초 만에 무료로 확인하세요. AI 기반 분석으로 예상 변제금과 탕감액까지 한번에!',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: '회생가능할까 - 개인회생 가능성 분석 서비스',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@hoesaeng_kr',
    creator: '@hoesaeng_kr',
    title: '회생가능할까 - 30초 만에 확인하는 나의 개인회생 가능성',
    description: '개인회생 자격 요건을 30초 만에 무료로 확인하세요. AI 기반 분석으로 예상 변제금과 탕감액까지 한번에!',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
    other: {
      'naver-site-verification': 'your-naver-verification-code',
    },
  },
  category: 'Legal Tech',
  classification: 'Business',
  alternates: {
    canonical: 'https://hoesaeng.kr',
  },
  other: {
    'application-name': '회생가능할까',
    'msapplication-TileColor': '#2563eb',
    'theme-color': '#2563eb',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <head>
        <link rel="canonical" href="https://hoesaeng.kr" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="회생가능할까" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="msapplication-config" content="/browserconfig.xml" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="theme-color" content="#2563eb" />
        
        {/* 구조화된 데이터 (JSON-LD) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: '회생가능할까',
              alternateName: 'CanIRecover',
              description: '개인회생 가능성을 30초 만에 무료로 확인할 수 있는 AI 분석 도구',
              url: 'https://hoesaeng.kr',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Any',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'KRW'
              },
              author: {
                '@type': 'Organization',
                name: '회생가능할까'
              },
              provider: {
                '@type': 'Organization',
                name: '회생가능할까',
                url: 'https://hoesaeng.kr'
              },
              inLanguage: 'ko-KR',
              availableLanguage: 'ko-KR',
              isAccessibleForFree: true,
              usageInfo: 'https://hoesaeng.kr/terms',
              privacyPolicy: 'https://hoesaeng.kr/privacy'
            })
          }}
        />
      </head>
      <body className={inter.className}>
        {children}
        
        {/* Google Analytics 또는 기타 분석 도구 */}
        {process.env.NODE_ENV === 'production' && (
          <>
            <script
              async
              src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'GA_MEASUREMENT_ID');
                `,
              }}
            />
          </>
        )}
      </body>
    </html>
  );
}