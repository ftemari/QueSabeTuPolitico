'use client'

import Link from 'next/link'
import { provinces } from '@/lib/data'
import { useState } from 'react'

export default function ArgentinaMap() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProvinces = provinces.filter(province =>
    province.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="w-full">
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar provincia..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProvinces.map((province) => (
          <Link
            key={province.id}
            href={`/provincia/${province.slug}`}
            className="block p-4 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 transform hover:scale-105"
          >
            <h3 className="text-lg font-semibold">{province.name}</h3>
            <p className="text-sm text-blue-100 mt-1">Ver políticos →</p>
          </Link>
        ))}
      </div>

      {filteredProvinces.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          No se encontraron provincias con ese nombre
        </p>
      )}
    </div>
  )
}
