'use client'

import { useState } from 'react'
import OnboardingModal from '@/components/OnboardingModal'
import CommentInput from '@/components/CommentInput'
import ReplyOptions from '@/components/ReplyOptions'
import Header from '@/components/Header'
import { MessageCircle, Sparkles, Instagram } from 'lucide-react'

export type StyleProfile = {
  tone: string // 친근한, 쿨한, 따뜻한, 유머러스한
  formality: string // 반말, 존댓말, 중립
  emoji: boolean
  length: string // 짧게, 보통
  engagement: string // 질문 유도, 감사 표현, 단순 응답
  customPhrase: string // 자주 사용하는 문구
}

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(true)
  const [styleProfile, setStyleProfile] = useState<StyleProfile | null>(null)
  const [commentText, setCommentText] = useState('')
  const [replies, setReplies] = useState<string[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const handleStyleComplete = (profile: StyleProfile) => {
    setStyleProfile(profile)
    setShowOnboarding(false)
  }

  const generateReplies = async (comment: string) => {
    if (!styleProfile) return

    setIsGenerating(true)
    setCommentText(comment)

    // 클라이언트 사이드 답글 생성
    setTimeout(() => {
      const generated = generateClientReplies(comment, styleProfile)
      setReplies(generated)
      setIsGenerating(false)
    }, 800)
  }

  const generateClientReplies = (comment: string, profile: StyleProfile): string[] => {
    // 댓글 감정 분석
    const isPositive = comment.includes('좋') || comment.includes('최고') || comment.includes('예쁘') || 
                       comment.includes('멋') || comment.includes('감사') || comment.includes('사랑') ||
                       comment.includes('❤️') || comment.includes('😍') || comment.includes('🔥')
    
    const isQuestion = comment.includes('?') || comment.includes('어디') || comment.includes('어떻게') || 
                       comment.includes('뭐') || comment.includes('언제')
    
    const isCompliment = comment.includes('예쁘다') || comment.includes('멋있') || comment.includes('이쁘') ||
                        comment.includes('잘생') || comment.includes('귀엽')

    const formality = profile.formality === '존댓말'
    const emoji = profile.emoji
    const customPhrase = profile.customPhrase || ''
    const isShort = profile.length === '짧게'

    const replies: string[] = []

    // 톤별 기본 표현
    const toneExpressions = {
      '친근한': {
        thanks: formality ? '감사합니다' : '고마워요',
        happy: formality ? '정말 기쁩니다' : '너무 기뻐요',
        love: formality ? '사랑합니다' : '사랑해요',
        ending: formality ? '응원해주세요' : '응원해줘요'
      },
      '쿨한': {
        thanks: formality ? '감사합니다' : '땡큐',
        happy: formality ? '좋네요' : '굿',
        love: formality ? '좋아합니다' : '조아',
        ending: formality ? '기대해주세요' : '기대해'
      },
      '따뜻한': {
        thanks: formality ? '진심으로 감사드려요' : '진짜 고마워요',
        happy: formality ? '너무 행복해요' : '너무너무 행복해',
        love: formality ? '정말 사랑해요' : '너무 사랑해',
        ending: formality ? '항상 응원할게요' : '항상 응원할게'
      },
      '유머러스한': {
        thanks: formality ? '감동입니다' : '감동이야',
        happy: formality ? '기분 좋네요' : '기분 좋다',
        love: formality ? '사랑스럽습니다' : '사랑스러워',
        ending: formality ? '기대하세요' : '기대해봐'
      }
    }

    const exp = toneExpressions[profile.tone as keyof typeof toneExpressions] || toneExpressions['친근한']

    // 긍정적 댓글에 대한 답글
    if (isPositive || isCompliment) {
      if (profile.tone === '친근한') {
        replies.push(
          `${customPhrase ? customPhrase + ' ' : ''}${exp.thanks}${emoji ? ' 🥰' : ''}${isShort ? '' : ` 이런 댓글이 정말 힘이 돼요${formality ? '' : ''}!`}`
        )
        replies.push(
          `${emoji ? '😊 ' : ''}${exp.happy}${formality ? '' : ''}!${isShort ? '' : ` ${customPhrase || '앞으로도'} 더 좋은 콘텐츠로 찾아올게요${formality ? '' : ''}!`}`
        )
        replies.push(
          `${customPhrase ? customPhrase + '! ' : ''}${exp.love}${emoji ? ' ❤️' : ''}${isShort ? '' : ` 계속 ${exp.ending}${formality ? '' : ''}!`}`
        )
      } else if (profile.tone === '쿨한') {
        replies.push(
          `${exp.thanks}${emoji ? ' 🔥' : ''}${isShort ? '' : ` ${customPhrase || '다음 포스팅도 기대해'}${formality ? '' : ''}`}`
        )
        replies.push(
          `${customPhrase ? customPhrase + ' ' : ''}${exp.happy}${emoji ? ' 👍' : ''}${isShort ? '' : ` 계속 올릴게${formality ? '' : ''}`}`
        )
        replies.push(
          `${emoji ? '💯 ' : ''}${exp.love}${isShort ? '' : ` ${customPhrase || '앞으로도'} 잘 부탁해${formality ? '' : ''}`}`
        )
      } else if (profile.tone === '따뜻한') {
        replies.push(
          `${customPhrase ? customPhrase + ' ' : ''}${exp.thanks}${emoji ? ' 🤗' : ''}${isShort ? '' : ` 이렇게 좋게 봐주셔서 정말 감사해요${formality ? '' : ''}`}`
        )
        replies.push(
          `${emoji ? '💕 ' : ''}${exp.happy}${isShort ? '' : ` 여러분 덕분에 ${customPhrase || '더 열심히 할 수 있어요'}${formality ? '' : ''}`}`
        )
        replies.push(
          `${exp.love}${emoji ? ' 😘' : ''}${isShort ? '' : ` ${customPhrase || '늘 건강하시고'} 행복하세요${formality ? '' : ''}!`}`
        )
      } else { // 유머러스한
        replies.push(
          `${exp.thanks}${emoji ? ' 😭' : ''}${isShort ? '' : ` ${customPhrase || '이런 댓글 보면 춤춰요'}${formality ? '' : ''}!`}`
        )
        replies.push(
          `${customPhrase ? customPhrase + ' ' : ''}헉${emoji ? ' 🤩' : ''}!${isShort ? '' : ` ${exp.happy}! 다음엔 더 대박으로 준비할게${formality ? '' : ''}!`}`
        )
        replies.push(
          `${emoji ? '🎉 ' : ''}${exp.love}!${isShort ? '' : ` ${customPhrase || '계속'} ${exp.ending}${formality ? '' : ''}!`}`
        )
      }
    }
    // 질문이 있는 댓글
    else if (isQuestion) {
      replies.push(
        `${customPhrase ? customPhrase + ' ' : ''}좋은 질문이에요${formality ? '' : ''}!${emoji ? ' 🤔' : ''} DM으로 자세히 알려드릴게요${formality ? '' : ''}!`
      )
      replies.push(
        `${emoji ? '💬 ' : ''}궁금하신 거 DM 주세요${formality ? '' : ''}! ${customPhrase ? customPhrase + ' ' : ''}친절하게 답해드릴게요${formality ? '' : ''}${emoji ? ' 😊' : ''}`
      )
      replies.push(
        `${customPhrase ? customPhrase + '! ' : ''}프로필 링크 확인해보세요${formality ? '' : ''}!${emoji ? ' 🔗' : ''}${isShort ? '' : ` 더 궁금한 건 DM으로${formality ? '' : ''}!`}`
      )
    }
    // 중립적 댓글
    else {
      replies.push(
        `${customPhrase ? customPhrase + ' ' : ''}${exp.thanks}${emoji ? ' 😊' : ''}!${isShort ? '' : ` 다음 포스팅도 ${exp.ending}${formality ? '' : ''}!`}`
      )
      replies.push(
        `${emoji ? '✨ ' : ''}댓글 ${exp.thanks}${formality ? '' : ''}!${isShort ? '' : ` ${customPhrase || '앞으로도 좋은 모습'} 보여드릴게요${formality ? '' : ''}!`}`
      )
      replies.push(
        `${customPhrase ? customPhrase + '! ' : ''}${exp.love}${emoji ? ' 💗' : ''}${isShort ? '' : ` 계속 함께해요${formality ? '' : ''}!`}`
      )
    }

    return replies
  }

  const resetOnboarding = () => {
    setShowOnboarding(true)
    setStyleProfile(null)
    setCommentText('')
    setReplies([])
  }

  if (showOnboarding) {
    return <OnboardingModal onComplete={handleStyleComplete} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      <Header onResetStyle={resetOnboarding} />
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* 히어로 섹션 */}
        {!commentText && (
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-instagram-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 shadow-lg">
              <Sparkles className="w-4 h-4" />
              스타일 설정 완료!
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="gradient-text">댓글에 답글</span>을 달아보세요
            </h1>
            <p className="text-lg text-gray-600">
              팔로워의 댓글을 복사해서 붙여넣으면, 당신만의 스타일로 답글 3개를 자동 생성합니다
            </p>
          </div>
        )}

        {/* 댓글 입력 */}
        <CommentInput 
          onGenerate={generateReplies}
          isGenerating={isGenerating}
        />

        {/* 생성된 답글들 */}
        {replies.length > 0 && (
          <ReplyOptions 
            replies={replies}
            commentText={commentText}
          />
        )}

        {/* 안내 카드 */}
        {!commentText && (
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <div className="card text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <MessageCircle className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">댓글 붙여넣기</h3>
              <p className="text-sm text-gray-600">
                인스타그램에서 받은 댓글을 복사해서 붙여넣어보세요
              </p>
            </div>
            
            <div className="card text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Sparkles className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">자동 생성</h3>
              <p className="text-sm text-gray-600">
                설정한 스타일에 맞춰 3가지 버전의 답글을 즉시 생성합니다
              </p>
            </div>
            
            <div className="card text-center hover:shadow-lg transition-shadow">
              <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Instagram className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2 text-lg">선택 & 복사</h3>
              <p className="text-sm text-gray-600">
                마음에 드는 답글을 선택해서 인스타그램에 바로 사용하세요
              </p>
            </div>
          </div>
        )}

        {/* 사용 예시 */}
        {!commentText && (
          <div className="mt-12 card bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              이런 분들께 추천해요
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">✓</span>
                <span>매일 수십 개의 댓글에 답변하느라 시간이 부족한 <strong>인플루언서</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">✓</span>
                <span>팬들과 진정성 있게 소통하고 싶은 <strong>크리에이터</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">✓</span>
                <span>브랜드 계정을 운영하는 <strong>SNS 마케터</strong></span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">✓</span>
                <span>일관된 톤앤매너를 유지하고 싶은 <strong>비즈니스 계정</strong></span>
              </li>
            </ul>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-4xl mx-auto px-4 py-8 mt-16 border-t border-gray-200">
        <p className="text-center text-sm text-gray-500">
          ReplyFlow - 인스타그램 댓글 답글 자동 생성 © 2025
        </p>
      </footer>
    </div>
  )
}
