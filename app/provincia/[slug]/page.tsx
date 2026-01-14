import Link from 'next/link'
import { provinces, getPoliticiansByProvince, getAchievementTypeName } from '@/lib/data'
import { notFound } from 'next/navigation'

interface ProvincePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return provinces.map((province) => ({
    slug: province.slug,
  }))
}

export default async function ProvincePage({ params }: ProvincePageProps) {
  const { slug } = await params
  const province = provinces.find(p => p.slug === slug)

  if (!province) {
    notFound()
  }

  const politicians = getPoliticiansByProvince(slug)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Volver al mapa
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl font-bold text-blue-900 mb-2">
            {province.name}
          </h1>
          <p className="text-lg text-blue-700">
            {politicians.length} {politicians.length === 1 ? 'político' : 'políticos'} en esta provincia
          </p>
        </header>

        {politicians.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600">
              Aún no hay políticos registrados para esta provincia.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {politicians.map((politician) => {
              const verifiedCount = politician.achievements.filter(a => a.verified).length
              const totalCount = politician.achievements.length

              return (
                <Link
                  key={politician.id}
                  href={`/politico/${politician.id}`}
                  className="block bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900">
                          {politician.name}
                        </h2>
                        <p className="text-blue-600 font-medium">
                          {politician.position}
                        </p>
                        <p className="text-sm text-gray-500">
                          {politician.party}
                        </p>
                      </div>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {politician.bio}
                    </p>

                    <div className="border-t pt-4">
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">
                        Formación Académica:
                      </h3>
                      <div className="space-y-1">
                        {politician.achievements.slice(0, 3).map((achievement) => (
                          <div key={achievement.id} className="flex items-center text-sm">
                            <span className={`inline-block w-2 h-2 rounded-full mr-2 ${achievement.verified ? 'bg-green-500' : 'bg-yellow-500'}`} />
                            <span className="text-gray-700">
                              {getAchievementTypeName(achievement.type)}: {achievement.title}
                            </span>
                          </div>
                        ))}
                        {politician.achievements.length > 3 && (
                          <p className="text-sm text-blue-600 mt-2">
                            + {politician.achievements.length - 3} más
                          </p>
                        )}
                      </div>

                      <div className="mt-3 text-sm">
                        <span className="text-gray-600">
                          {verifiedCount} de {totalCount} verificados
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </main>
  )
}
