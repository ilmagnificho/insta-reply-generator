'use client'

import { useState } from 'react'
import { Copy, Check, Edit2, Instagram } from 'lucide-react'

type ReplyOptionsProps = {
  replies: string[]
  commentText: string
}

export default function ReplyOptions({ replies, commentText }: ReplyOptionsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [editingIndex, setEditingIndex] = useState<number | null>(null)
  const [editedReplies, setEditedReplies] = useState<string[]>(replies)

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (err) {
      console.error('복사 실패:', err)
    }
  }

  const handleEdit = (index: number) => {
    setEditingIndex(index)
  }

  const handleSaveEdit = (index: number) => {
    setEditingIndex(null)
  }

  const handleCancelEdit = (index: number) => {
    const newReplies = [...editedReplies]
    newReplies[index] = replies[index]
    setEditedReplies(newReplies)
    setEditingIndex(null)
  }

  const replyColors = [
    { border: 'border-purple-300', bg: 'bg-purple-50', badge: 'bg-purple-500' },
    { border: 'border-pink-300', bg: 'bg-pink-50', badge: 'bg-pink-500' },
    { border: 'border-orange-300', bg: 'bg-orange-50', badge: 'bg-orange-500' },
  ]

  return (
    <div className="space-y-6">
      {/* 원본 댓글 */}
      <div className="card bg-gradient-to-r from-gray-50 to-gray-100 border-2 border-gray-300 shadow-md">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center">
            <Instagram className="w-4 h-4 text-white" />
          </div>
          <h3 className="text-sm font-bold text-gray-700">
            팔로워 댓글
          </h3>
        </div>
        <p className="text-gray-900 leading-relaxed text-base">{commentText}</p>
      </div>

      {/* 생성된 답글들 */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <span className="gradient-text">생성된 답글</span>
            <span className="text-sm font-normal text-gray-500">(3가지 버전)</span>
          </h3>
        </div>
        
        {editedReplies.map((reply, index) => {
          const colors = replyColors[index]
          return (
            <div
              key={index}
              className={`card hover:shadow-xl transition-all border-2 ${colors.border} ${
                copiedIndex === index ? 'ring-4 ring-green-200' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className={`w-8 h-8 ${colors.badge} rounded-full flex items-center justify-center text-white text-sm font-bold shadow-md`}>
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold text-gray-700">
                    옵션 {index + 1}
                  </span>
                </div>
                
                <div className="flex gap-2">
                  {editingIndex !== index && (
                    <button
                      onClick={() => handleEdit(index)}
                      className="p-2.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
                      title="수정하기"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  )}
                  
                  <button
                    onClick={() => handleCopy(reply, index)}
                    className={`p-2.5 rounded-xl transition-all font-semibold text-sm ${
                      copiedIndex === index
                        ? 'bg-green-500 text-white shadow-lg'
                        : 'text-gray-500 hover:text-white hover:bg-instagram-gradient'
                    }`}
                    title="복사하기"
                  >
                    {copiedIndex === index ? (
                      <Check className="w-4 h-4" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {editingIndex === index ? (
                <div className="space-y-3">
                  <textarea
                    value={reply}
                    onChange={(e) => {
                      const newReplies = [...editedReplies]
                      newReplies[index] = e.target.value
                      setEditedReplies(newReplies)
                    }}
                    className="textarea min-h-[100px] text-base"
                    maxLength={500}
                  />
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => handleCancelEdit(index)}
                      className="btn-secondary text-sm py-2 px-4"
                    >
                      취소
                    </button>
                    <button
                      onClick={() => handleSaveEdit(index)}
                      className="btn-primary text-sm py-2 px-4"
                    >
                      저장
                    </button>
                  </div>
                </div>
              ) : (
                <div className={`p-4 ${colors.bg} rounded-xl`}>
                  <p className="text-gray-900 leading-relaxed whitespace-pre-wrap text-base font-medium">
                    {reply}
                  </p>
                </div>
              )}

              {copiedIndex === index && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-green-600 font-semibold text-sm">
                    <Check className="w-5 h-5" />
                    <span>클립보드에 복사되었습니다! 인스타그램에 붙여넣으세요</span>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* 사용 팁 */}
      <div className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 shadow-md">
        <h4 className="font-bold text-blue-900 mb-3 flex items-center gap-2 text-lg">
          <span>💡</span>
          <span>사용 가이드</span>
        </h4>
        <ul className="text-sm text-blue-800 space-y-2 font-medium">
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold mt-0.5">1.</span>
            <span>마음에 드는 답글을 선택하고 <strong>복사 버튼</strong>을 눌러주세요</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold mt-0.5">2.</span>
            <span><strong>수정 버튼</strong>으로 답글을 더 개인화할 수 있어요</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-blue-600 font-bold mt-0.5">3.</span>
            <span>인스타그램 앱으로 가서 댓글란에 <strong>붙여넣기</strong>하면 완료!</span>
          </li>
        </ul>
      </div>
    </div>
  )
}
