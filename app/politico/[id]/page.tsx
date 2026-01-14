import Link from 'next/link'
import { politicians, getPoliticianById, getAchievementTypeName, provinces } from '@/lib/data'
import { notFound } from 'next/navigation'

interface PoliticianPageProps {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return politicians.map((politician) => ({
    id: politician.id,
  }))
}

export default async function PoliticianPage({ params }: PoliticianPageProps) {
  const { id } = await params
  const politician = getPoliticianById(id)

  if (!politician) {
    notFound()
  }

  const province = provinces.find(p => p.name === politician.province)
  const verifiedCount = politician.achievements.filter(a => a.verified).length
  const totalCount = politician.achievements.length

  const achievementsByType = politician.achievements.reduce((acc, achievement) => {
    if (!acc[achievement.type]) {
      acc[achievement.type] = []
    }
    acc[achievement.type].push(achievement)
    return acc
  }, {} as Record<string, typeof politician.achievements>)

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link
          href={province ? `/provincia/${province.slug}` : '/'}
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Volver a {province?.name || 'inicio'}
        </Link>

        <div className="bg-white rounded-lg shadow-xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold mb-2">{politician.name}</h1>
                <p className="text-xl text-blue-100 mb-1">{politician.position}</p>
                <p className="text-blue-200">{politician.party}</p>
                <p className="text-blue-200">{politician.province}</p>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="p-8 border-b">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">Biografía</h2>
            <p className="text-gray-700 leading-relaxed">{politician.bio}</p>
          </div>

          {/* Stats */}
          <div className="p-8 bg-blue-50 border-b">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm text-gray-600">Total de logros</p>
                <p className="text-3xl font-bold text-blue-600">{totalCount}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm text-gray-600">Verificados</p>
                <p className="text-3xl font-bold text-green-600">{verifiedCount}</p>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <p className="text-sm text-gray-600">Tasa de verificación</p>
                <p className="text-3xl font-bold text-blue-600">
                  {totalCount > 0 ? Math.round((verifiedCount / totalCount) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>

          {/* Academic Achievements */}
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Formación Académica y Logros
            </h2>

            <div className="space-y-6">
              {Object.entries(achievementsByType).map(([type, achievements]) => (
                <div key={type}>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mr-2">
                      {achievements.length}
                    </span>
                    {getAchievementTypeName(type as any)}
                  </h3>

                  <div className="space-y-3 ml-4">
                    {achievements.map((achievement) => (
                      <div
                        key={achievement.id}
                        className="border-l-4 border-blue-500 pl-4 py-2"
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">
                              {achievement.title}
                            </h4>
                            <p className="text-gray-600 text-sm mt-1">
                              {achievement.institution}
                            </p>
                            {achievement.description && (
                              <p className="text-gray-500 text-sm mt-1">
                                {achievement.description}
                              </p>
                            )}
                            <p className="text-gray-500 text-xs mt-2">
                              Año: {achievement.year}
                            </p>
                          </div>

                          <div className="ml-4">
                            {achievement.verified ? (
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                ✓ Verificado
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                ⏳ Pendiente
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="p-8 bg-gray-50 border-t">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  ¿Eres parte del gabinete de {politician.name}?
                </p>
                <Link
                  href="/admin"
                  className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center mt-1"
                >
                  Actualizar información →
                </Link>
              </div>

              <div className="text-right">
                <p className="text-xs text-gray-500">
                  Información actualizada
                </p>
                <p className="text-xs text-gray-500">
                  {new Date().toLocaleDateString('es-AR')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
