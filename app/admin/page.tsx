'use client'

import Link from 'next/link'
import { useState } from 'react'
import { politicians, provinces, getAchievementTypeName } from '@/lib/data'

export default function AdminPage() {
  const [selectedPolitician, setSelectedPolitician] = useState('')
  const [achievementType, setAchievementType] = useState<'secondary' | 'university' | 'masters' | 'phd' | 'paper' | 'talk' | 'course'>('university')
  const [title, setTitle] = useState('')
  const [institution, setInstitution] = useState('')
  const [year, setYear] = useState('')
  const [description, setDescription] = useState('')
  const [certificate, setCertificate] = useState<File | null>(null)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // Simulate submission
    setTimeout(() => {
      setSubmitStatus('success')
      // Reset form
      setTitle('')
      setInstitution('')
      setYear('')
      setDescription('')
      setCertificate(null)

      setTimeout(() => setSubmitStatus('idle'), 3000)
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
        >
          ← Volver al inicio
        </Link>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">
              Panel de Administración
            </h1>
            <p className="text-gray-600">
              Carga o actualiza certificados y logros académicos
            </p>
          </header>

          {submitStatus === 'success' && (
            <div className="mb-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
              ✓ Certificado enviado exitosamente. Será revisado y verificado por nuestro equipo.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Politician Selection */}
            <div>
              <label htmlFor="politician" className="block text-sm font-medium text-gray-700 mb-2">
                Político *
              </label>
              <select
                id="politician"
                required
                value={selectedPolitician}
                onChange={(e) => setSelectedPolitician(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecciona un político</option>
                {politicians.map((pol) => (
                  <option key={pol.id} value={pol.id}>
                    {pol.name} - {pol.position} ({pol.province})
                  </option>
                ))}
              </select>
            </div>

            {/* Achievement Type */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de logro académico *
              </label>
              <select
                id="type"
                required
                value={achievementType}
                onChange={(e) => setAchievementType(e.target.value as any)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="secondary">Secundario</option>
                <option value="university">Universidad</option>
                <option value="masters">Maestría</option>
                <option value="phd">Doctorado</option>
                <option value="paper">Publicación Académica</option>
                <option value="talk">Charla/Conferencia</option>
                <option value="course">Curso/Certificación</option>
              </select>
            </div>

            {/* Title */}
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                Título *
              </label>
              <input
                type="text"
                id="title"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ej: Licenciatura en Ciencias Políticas"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Institution */}
            <div>
              <label htmlFor="institution" className="block text-sm font-medium text-gray-700 mb-2">
                Institución *
              </label>
              <input
                type="text"
                id="institution"
                required
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="Ej: Universidad de Buenos Aires (UBA)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Year */}
            <div>
              <label htmlFor="year" className="block text-sm font-medium text-gray-700 mb-2">
                Año de obtención *
              </label>
              <input
                type="number"
                id="year"
                required
                value={year}
                onChange={(e) => setYear(e.target.value)}
                min="1950"
                max={new Date().getFullYear()}
                placeholder="2020"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                Descripción (opcional)
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Información adicional, especialización, menciones, etc."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Certificate Upload */}
            <div>
              <label htmlFor="certificate" className="block text-sm font-medium text-gray-700 mb-2">
                Certificado (PDF, JPG, PNG) *
              </label>
              <input
                type="file"
                id="certificate"
                required
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => setCertificate(e.target.files?.[0] || null)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
              <p className="text-xs text-gray-500 mt-1">
                El certificado será revisado por nuestro equipo antes de ser publicado
              </p>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={submitStatus === 'success'}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitStatus === 'success' ? '✓ Enviado' : 'Enviar Certificado'}
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">
              ℹ️ Proceso de verificación
            </h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>1. Envías el certificado a través de este formulario</li>
              <li>2. Nuestro equipo verifica la autenticidad del documento</li>
              <li>3. Una vez verificado, aparecerá como "Verificado" en el perfil</li>
              <li>4. El proceso puede tomar entre 3-5 días hábiles</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  )
}
