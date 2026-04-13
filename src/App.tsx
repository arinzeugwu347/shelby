import { AppProviders } from './components/AppProviders'
import { WalletConnection } from './components/WalletConnection'
import { FileUpload } from './components/FileUpload'
import { Toaster } from 'sonner' // Added import

function App() {
  return (
    <AppProviders>
      <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-indigo-500/30">
        <Toaster position="top-right" theme="dark" richColors /> {/* Added Toaster */}
        <header className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                  Shelby DApp
                </h1>
                <p className="text-[10px] text-indigo-400 font-mono uppercase tracking-widest leading-none">
                  Aptos Network
                </p>
              </div>
            </div>
            <WalletConnection />
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="relative">
            {/* Background decorative elements */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] -z-10"></div>
            <div className="absolute top-48 -right-24 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] -z-10"></div>

            <div className="text-center mb-16">
              <h2 className="text-4xl sm:text-5xl font-extrabold mb-4">
                Decentralized File Hosting
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                Seamlessly upload and store your files on the Shelby protocol.
                Secured by Aptos and optimized for the next generation of DApps.
              </p>
            </div>

            <FileUpload />
          </div>
        </main>

        <footer className="border-t border-white/5 py-12 mt-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-gray-500 text-sm">
              Built with Shelby React SDK & Tailwind CSS
            </p>
          </div>
        </footer>
      </div>
    </AppProviders>
  )
}

export default App
