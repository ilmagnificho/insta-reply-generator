'use client'

import { useState } from 'react'
import { Send, Loader2, Instagram } from 'lucide-react'

type CommentInputProps = {
  onGenerate: (comment: string) => void
  isGenerating: boolean
}

export default function CommentInput({ onGenerate, isGenerating }: CommentInputProps) {
  const [comment, setComment] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (comment.trim() && !isGenerating) {
      onGenerate(comment)
    }
  }

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText()
      setComment(text)
    } catch (err) {
      console.error('클립보드 읽기 실패:', err)
    }
  }

  const exampleComments = [
    '언니 너무 예뻐요 ❤️❤️',
    '이 옷 어디서 샀어요?',
    '오늘도 멋진 하루 보내세요!',
  ]

  const handleExampleClick = (example: string) => {
    setComment(example)
  }

  return (
    <form onSubmit={handleSubmit} className="card mb-8 shadow-lg">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-10 h-10 bg-instagram-gradient rounded-full flex items-center justify-center shadow-md">
          <Instagram className="w-5 h-5 text-white" />
        </div>
        <div>
          <label htmlFor="comment" className="block text-sm font-bold text-gray-900">
            팔로워 댓글
          </label>
          <p className="text-xs text-gray-500">인스타그램에서 받은 댓글을 입력하세요</p>
        </div>
      </div>

      <div className="relative">
        <textarea
          id="comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="예시:&#10;• 언니 오늘 영상 너무 좋아요! 다음엔 뭐 올려주실 거예요?&#10;• 이 립스틱 컬러 정보 알려주세요 ❤️&#10;• 항상 영상 잘 보고 있어요! 응원합니다"
          className="textarea min-h-[140px] text-base"
          disabled={isGenerating}
          maxLength={500}
        />
        
        {/* 붙여넣기 버튼 */}
        <button
          type="button"
          onClick={handlePaste}
          className="absolute top-3 right-3 text-sm text-purple-600 hover:text-purple-700 font-semibold hover:bg-purple-50 px-3 py-1 rounded-lg transition-colors"
          disabled={isGenerating}
        >
          📋 붙여넣기
        </button>
      </div>

      {/* 예시 댓글 */}
      {!comment && (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-gray-500 font-medium">빠른 예시:</span>
          {exampleComments.map((example, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleExampleClick(example)}
              className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-full transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-5 pt-5 border-t border-gray-200">
        <div className="text-sm text-gray-500">
          <span className={comment.length > 450 ? 'text-orange-500 font-semibold' : ''}>
            {comment.length}
          </span>
          <span className="text-gray-400"> / 500자</span>
        </div>
        
        <button
          type="submit"
          disabled={!comment.trim() || isGenerating}
          className="btn-primary flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              생성 중...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              답글 생성하기
            </>
          )}
        </button>
      </div>
    </form>
  )
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  )
}
