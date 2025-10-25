export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center">
            <span className="text-xl font-bold text-gray-900">PHORI</span>
          </div>

          <p className="text-gray-600 text-center">© 2025 PHORI Esports. Всі права захищені.</p>

          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com/phori_cybersport"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-cyan-600 transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://t.me/berlogarozdumiv"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-cyan-600 transition-colors"
            >
              Telegram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
