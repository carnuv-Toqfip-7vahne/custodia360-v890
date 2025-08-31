'use client'

import Link from 'next/link'

export default function DatosEntidadPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold mr-2">1</div>
              <div className="w-16 h-1 bg-orange-600 mr-2"></div>
              <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold mr-2">2</div>
              <div className="w-16 h-1 bg-gray-300 mr-2"></div>
              <div className="w-8 h-8 bg-gray-300 text-gray-600 rounded-full flex items-center justify-center font-bold">3</div>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Paso 1: Datos de la Entidad y Contratante</h1>
          <p className="text-gray-600">Complete los datos de su entidad y sus datos como contratante</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <form className="space-y-8">
            {/* Datos de la Entidad */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">📋 Datos de la Entidad</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre de la Entidad *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: Club Deportivo Los Leones"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    CIF/NIF de la Entidad *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: G12345678"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tipo de Entidad *
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600" required>
                    <option value="">Seleccionar tipo</option>
                    <option value="club-deportivo">Club Deportivo</option>
                    <option value="academia">Academia/Escuela Deportiva</option>
                    <option value="campamento">Campamento de Verano</option>
                    <option value="centro-ocio">Centro de Ocio</option>
                    <option value="guarderia">Guardería</option>
                    <option value="centro-educativo">Centro Educativo</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Número de Menores *
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600" required>
                    <option value="">Seleccionar rango</option>
                    <option value="1-50">1-50 menores (Plan 50 - 19€)</option>
                    <option value="51-200">51-200 menores (Plan 200 - 49€)</option>
                    <option value="201-500">201-500 menores (Plan 500 - 105€)</option>
                    <option value="501+">+501 menores (Plan 500+ - 250€)</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dirección Completa *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Calle, número, código postal, ciudad"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono de Contacto *
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: 600123456"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Web/Redes Sociales (opcional)
                  </label>
                  <input
                    type="url"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="https://www.ejemplo.com"
                  />
                </div>
              </div>
            </div>

            {/* Datos del Contratante */}
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-2">👤 Datos del Contratante</h2>
              <p className="text-sm text-gray-600 mb-6">Persona responsable de la contratación que podrá hacer seguimiento del proceso</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: Juan Pérez García"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    DNI/NIE *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: 12345678Z"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Cargo en la Entidad *
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: Presidente, Director, Gerente..."
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Teléfono Personal *
                  </label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Ejemplo: 600123456"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email de Acceso *
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="su-email@ejemplo.com"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Con este email podrá acceder a ver el progreso de la implementación</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contraseña de Acceso *
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-600"
                    placeholder="Mínimo 8 caracteres"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Para acceder al área de seguimiento de su contrato</p>
                </div>
              </div>

              <div className="mt-6">
                <label className="flex items-start">
                  <input type="checkbox" className="mt-1 mr-3" required />
                  <span className="text-sm text-gray-700">
                    ¿Es usted la misma persona que actuará como Delegado de Protección?
                    <span className="text-gray-500">(Podrá especificar los datos del delegado en el siguiente paso)</span>
                  </span>
                </label>
              </div>
            </div>

            {/* Términos y condiciones */}
            <div className="bg-gray-50 p-6 rounded-lg">
              <label className="flex items-start">
                <input type="checkbox" className="mt-1 mr-3" required />
                <span className="text-sm text-gray-700">
                  Acepto los <Link href="/terminos" className="text-orange-600 hover:underline" target="_blank">términos y condiciones</Link>,
                  la <Link href="/privacidad" className="text-orange-600 hover:underline" target="_blank">política de privacidad</Link>
                  y autorizo el tratamiento de mis datos conforme a la normativa LOPIVI *
                </span>
              </label>
            </div>

            <div className="flex justify-between">
              <Link
                href="/planes"
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                ← Volver a Planes
              </Link>

              <Link
                href="/contratar/datos-delegado"
                className="px-8 py-3 bg-orange-600 text-white rounded-lg font-bold hover:bg-orange-700 transition-colors"
              >
                Continuar al Paso 2 →
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
