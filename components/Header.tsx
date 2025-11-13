import { Settings, Instagram } from 'lucide-react'

type HeaderProps = {
  onResetStyle: () => void
}

export default function Header({ onResetStyle }: HeaderProps) {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-instagram-gradient rounded-xl flex items-center justify-center shadow-lg">
            <Instagram className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">ReplyFlow</h1>
            <p className="text-xs text-gray-500">인스타그램 답글 생성기</p>
          </div>
        </div>
        
        <button
          onClick={onResetStyle}
          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <Settings className="w-4 h-4" />
          <span className="hidden sm:inline">스타일 재설정</span>
        </button>
      </div>
    </header>
  )
}
