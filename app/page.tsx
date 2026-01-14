import ArgentinaMap from '@/components/ArgentinaMap'

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-blue-900 mb-2">
            ¿Qué Sabe Tu Político?
          </h1>
          <p className="text-lg text-blue-700">
            Conoce la formación académica y conocimiento de los políticos argentinos
          </p>
        </header>

        <div className="bg-white rounded-lg shadow-xl p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center">
            Selecciona una provincia
          </h2>
          <ArgentinaMap />
        </div>

        <footer className="mt-8 text-center text-sm text-blue-600">
          <p>Transparencia en la información política de Argentina</p>
        </footer>
      </div>
    </main>
  )
}
