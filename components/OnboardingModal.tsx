'use client'

import { useState } from 'react'
import { StyleProfile } from '@/app/page'
import { ChevronRight, ChevronLeft, Sparkles, Instagram } from 'lucide-react'

type OnboardingModalProps = {
  onComplete: (profile: StyleProfile) => void
}

type Question = {
  id: keyof StyleProfile
  question: string
  description?: string
  options: { value: string; label: string; description?: string }[]
}

const questions: Question[] = [
  {
    id: 'tone',
    question: '당신의 답글 톤은 어떤가요?',
    description: '팔로워들과 어떤 느낌으로 소통하고 싶으신가요?',
    options: [
      { value: '친근한', label: '친근한 💛', description: '편안하고 따뜻하게' },
      { value: '쿨한', label: '쿨한 😎', description: '간결하고 세련되게' },
      { value: '따뜻한', label: '따뜻한 🤗', description: '포근하고 정겨운' },
      { value: '유머러스한', label: '유머러스한 😄', description: '재미있고 발랄하게' },
    ],
  },
  {
    id: 'formality',
    question: '어떤 말투를 사용하시나요?',
    description: '팔로워들에게 어떻게 말을 거시나요?',
    options: [
      { value: '존댓말', label: '존댓말', description: '정중하고 격식있게' },
      { value: '반말', label: '반말', description: '친근하고 편하게' },
      { value: '중립', label: '중립', description: '상황에 따라 유연하게' },
    ],
  },
  {
    id: 'emoji',
    question: '이모지를 자주 사용하시나요?',
    description: '감정 표현을 더 풍부하게 만들어줘요',
    options: [
      { value: 'true', label: '자주 사용해요 😊✨', description: '생동감 있게' },
      { value: 'false', label: '거의 안 써요', description: '텍스트만 깔끔하게' },
    ],
  },
  {
    id: 'length',
    question: '답글 길이는 보통 어느 정도인가요?',
    description: '짧고 간결한가요, 아니면 조금 길게 쓰시나요?',
    options: [
      { value: '짧게', label: '짧게', description: '1줄 정도로 간결하게' },
      { value: '보통', label: '보통', description: '2-3줄 정도로 적당하게' },
    ],
  },
  {
    id: 'engagement',
    question: '답글의 목적은 무엇인가요?',
    description: '어떤 방식으로 팔로워와 소통하고 싶으신가요?',
    options: [
      { value: '질문 유도', label: '질문 유도', description: '대화를 이어가고 싶어요' },
      { value: '감사 표현', label: '감사 표현', description: '고마움을 전하고 싶어요' },
      { value: '단순 응답', label: '단순 응답', description: '간단히 반응하고 싶어요' },
    ],
  },
  {
    id: 'customPhrase',
    question: '자주 사용하는 문구가 있나요?',
    description: '선택사항이에요. 특별히 자주 쓰는 말이 있다면 알려주세요!',
    options: [], // 텍스트 입력
  },
]

export default function OnboardingModal({ onComplete }: OnboardingModalProps) {
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<Partial<StyleProfile>>({})

  const currentQuestion = questions[currentStep]
  const isLastStep = currentStep === questions.length - 1
  const isFirstStep = currentStep === 0

  const handleSelectOption = (value: string) => {
    const newAnswers = {
      ...answers,
      [currentQuestion.id]: currentQuestion.id === 'emoji' ? value === 'true' : value,
    }
    setAnswers(newAnswers)

    if (!isLastStep && currentQuestion.id !== 'customPhrase') {
      setTimeout(() => setCurrentStep(currentStep + 1), 300)
    }
  }

  const handleCustomPhraseChange = (value: string) => {
    setAnswers({
      ...answers,
      customPhrase: value,
    })
  }

  const handleNext = () => {
    if (isLastStep) {
      onComplete(answers as StyleProfile)
    } else {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrev = () => {
    if (!isFirstStep) {
      setCurrentStep(currentStep - 1)
    }
  }

  const canProceed = answers[currentQuestion.id] !== undefined || currentQuestion.id === 'customPhrase'

  return (
    <div className="min-h-screen bg-instagram-gradient flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* 진행 바 */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Instagram className="w-5 h-5 text-white" />
              <span className="text-white text-sm font-semibold">
                {currentStep + 1} / {questions.length}
              </span>
            </div>
            <span className="text-white text-sm font-semibold">
              {Math.round(((currentStep + 1) / questions.length) * 100)}%
            </span>
          </div>
          <div className="h-2.5 bg-white/30 rounded-full overflow-hidden backdrop-blur-sm">
            <div
              className="h-full bg-white transition-all duration-300 rounded-full shadow-lg"
              style={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 질문 카드 */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
              <Sparkles className="w-4 h-4" />
              스타일 설정
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {currentQuestion.question}
            </h2>
            {currentQuestion.description && (
              <p className="text-gray-600 text-lg">
                {currentQuestion.description}
              </p>
            )}
          </div>

          {/* 옵션들 */}
          {currentQuestion.id === 'customPhrase' ? (
            <div className="space-y-4">
              <input
                type="text"
                className="input text-lg"
                placeholder='예: "항상 감사합니다", "사랑해요" 등'
                value={answers.customPhrase || ''}
                onChange={(e) => handleCustomPhraseChange(e.target.value)}
                maxLength={50}
              />
              <p className="text-sm text-gray-500">
                💡 선택사항입니다. 비워두시면 일반적인 답글로 생성됩니다.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentQuestion.options.map((option) => (
                <button
                  key={option.value}
                  onClick={() => handleSelectOption(option.value)}
                  className={`w-full text-left p-6 rounded-2xl border-2 transition-all ${
                    answers[currentQuestion.id] === (currentQuestion.id === 'emoji' ? (option.value === 'true') : option.value)
                      ? 'border-instagram-500 bg-gradient-to-r from-purple-50 to-pink-50 shadow-lg scale-[1.02]'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="font-bold text-gray-900 mb-1 text-lg">
                        {option.label}
                      </div>
                      {option.description && (
                        <div className="text-sm text-gray-600">
                          {option.description}
                        </div>
                      )}
                    </div>
                    {answers[currentQuestion.id] === (currentQuestion.id === 'emoji' ? (option.value === 'true') : option.value) && (
                      <div className="w-7 h-7 bg-instagram-gradient rounded-full flex items-center justify-center flex-shrink-0 ml-4 shadow-lg">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* 네비게이션 */}
          <div className="flex items-center justify-between mt-10 pt-8 border-t border-gray-200">
            <button
              onClick={handlePrev}
              disabled={isFirstStep}
              className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 disabled:opacity-0 disabled:cursor-not-allowed transition-all rounded-xl hover:bg-gray-100"
            >
              <ChevronLeft className="w-5 h-5" />
              <span className="font-medium">이전</span>
            </button>

            <button
              onClick={handleNext}
              disabled={!canProceed}
              className="btn-primary flex items-center gap-2"
            >
              <span className="font-semibold">{isLastStep ? '완료하기' : '다음'}</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 안내 */}
        <p className="text-center text-white text-sm mt-6 opacity-90 font-medium">
          ✨ 언제든 스타일을 변경할 수 있어요
        </p>
      </div>
    </div>
  )
}
