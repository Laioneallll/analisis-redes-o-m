'use client';

import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

export default function RedesOMAnalysis() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Datos reales de tus mediciones
  const zonasData = [
    { zona: 'Cancha', wifi: -79.6, celular: 194, latencia: 31.7, color: '#f59e0b' },
    { zona: 'Laboratorio', wifi: -70.3, celular: 65, latencia: 31.7, color: '#10b981' },
    { zona: 'Biblioteca', wifi: -82.3, celular: 134, latencia: 28.7, color: '#f59e0b' },
    { zona: 'Plaza', wifi: -82.7, celular: 11, latencia: 51.7, color: '#ef4444' }
  ];

  const canalesData = [
    { canal: '1', redes: 2, color: '#10b981' },
    { canal: '6', redes: 5, color: '#ef4444' },
    { canal: '7', redes: 2, color: '#10b981' },
    { canal: '11', redes: 4, color: '#f59e0b' }
  ];

  const velocidadTemporal = [
    { hora: '8:00 AM', descarga: 194, subida: 9.5, zona: 'Cancha' },
    { hora: '10:00 AM', descarga: 65, subida: 10, zona: 'Laboratorio' },
    { hora: '12:00 PM', descarga: 165, subida: 8.2, zona: 'Cancha' },
    { hora: '2:00 PM', descarga: 134, subida: 6, zona: 'Biblioteca' },
    { hora: '4:00 PM', descarga: 11, subida: 5, zona: 'Plaza' },
  ];

  const wiresharkData = [
    { protocolo: 'ARP', porcentaje: 34.6, color: '#3b82f6' },
    { protocolo: 'IPv6', porcentaje: 37.5, color: '#10b981' },
    { protocolo: 'IPv4', porcentaje: 27.7, color: '#f59e0b' },
  ];

  const bgClass = darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50';
  const cardClass = darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900';
  const textClass = darkMode ? 'text-gray-100' : 'text-gray-900';
  const secondaryTextClass = darkMode ? 'text-gray-400' : 'text-gray-600';

  const tabs = [
    { id: 'overview', label: 'Vista General', emoji: '📊' },
    { id: 'wifi', label: 'Análisis WiFi', emoji: '📡' },
    { id: 'cellular', label: 'Datos Celulares', emoji: '📱' },
    { id: 'temporal', label: 'Análisis Temporal', emoji: '⏰' },
    { id: 'diagnostics', label: 'Diagnósticos', emoji: '🚨' },
  ];

  return (
    <div className={`min-h-screen ${bgClass} transition-all duration-500 p-4 md:p-8`}>
      <div className="max-w-7xl mx-auto animate-fade-in">
        
        {/* Header */}
        <div className={`${cardClass} rounded-2xl shadow-2xl p-6 md:p-8 mb-6 transform transition-all duration-300 hover:shadow-3xl`}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className={`text-3xl md:text-4xl font-bold ${textClass} mb-2`}>
                📡 Análisis de Redes Inalámbricas
              </h1>
              <p className={secondaryTextClass}>
                Universidad O&M La Romana • 2025
              </p>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-lg ${
                  darkMode ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-500 hover:bg-blue-600'
                } text-white`}
              >
                {darkMode ? '☀️ Modo Claro' : '🌙 Modo Oscuro'}
              </button>
              <div className="text-right">
                <div className="text-sm text-gray-500">Zonas</div>
                <div className="text-3xl font-bold text-blue-500">4</div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-50'} transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer`}>
              <div className="text-sm text-gray-500 mb-1">Redes WiFi</div>
              <div className={`text-2xl font-bold ${textClass}`}>18</div>
              <div className="text-xs text-blue-500 mt-1">↗ Detectadas</div>
            </div>
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-green-50'} transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer`}>
              <div className="text-sm text-gray-500 mb-1">Tests Celulares</div>
              <div className={`text-2xl font-bold ${textClass}`}>17</div>
              <div className="text-xs text-green-500 mt-1">✓ Completados</div>
            </div>
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-purple-50'} transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer`}>
              <div className="text-sm text-gray-500 mb-1">Vel. Máxima</div>
              <div className={`text-2xl font-bold ${textClass}`}>400 Mbps</div>
              <div className="text-xs text-purple-500 mt-1">🚀 5G Cancha</div>
            </div>
            <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-red-50'} transform transition-all duration-300 hover:scale-105 hover:shadow-lg cursor-pointer`}>
              <div className="text-sm text-gray-500 mb-1">Vel. Mínima</div>
              <div className={`text-2xl font-bold ${textClass}`}>8 Mbps</div>
              <div className="text-xs text-red-500 mt-1">⚠ Plaza</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className={`${cardClass} rounded-xl shadow-lg mb-6 p-2 flex flex-wrap gap-2 transition-all duration-300`}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-[120px] px-4 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg scale-105'
                  : darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <span className="mr-2">{tab.emoji}</span>
              <span className="hidden md:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className={`${cardClass} rounded-2xl shadow-2xl p-6 md:p-8 transition-all duration-500 animate-fade-in`}>
          
          {/* Vista General */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <h2 className={`text-2xl font-bold ${textClass} mb-6`}>Resumen Ejecutivo</h2>
              
              {/* Zona Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {zonasData.map((zona, i) => (
                  <div key={i} className={`zone-card p-6 rounded-xl border-2 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200'}`}>
                    <h3 className={`font-bold ${textClass} mb-4`}>📍 {zona.zona}</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-gray-500">Señal WiFi Prom.</div>
                        <div className="text-xl font-bold" style={{ color: zona.color }}>
                          {zona.wifi} dBm
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Vel. Celular Prom.</div>
                        <div className="text-xl font-bold" style={{ color: zona.color }}>
                          {zona.celular} Mbps
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Latencia</div>
                        <div className={`text-lg font-semibold ${textClass}`}>
                          {zona.latencia} ms
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Key Findings */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-4 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${darkMode ? 'bg-green-900/30 border border-green-700' : 'bg-green-50 border border-green-200'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div className={`font-bold ${textClass}`}>🏆 Mejor Zona</div>
                  </div>
                  <div className="text-2xl font-bold text-green-600">Laboratorio</div>
                  <p className="text-sm text-gray-500 mt-1">Señal WiFi estable (-57 dBm)</p>
                  <div className="mt-2 text-xs text-green-600 font-semibold">+ Mejor rendimiento</div>
                </div>
                
                <div className={`p-4 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${darkMode ? 'bg-red-900/30 border border-red-700' : 'bg-red-50 border border-red-200'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <div className={`font-bold ${textClass}`}>⚠️ Peor Zona</div>
                  </div>
                  <div className="text-2xl font-bold text-red-600">Plaza</div>
                  <p className="text-sm text-gray-500 mt-1">Congestión severa (11 Mbps)</p>
                  <div className="mt-2 text-xs text-red-600 font-semibold">! Requiere atención</div>
                </div>
                
                <div className={`p-4 rounded-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${darkMode ? 'bg-yellow-900/30 border border-yellow-700' : 'bg-yellow-50 border border-yellow-200'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                    <div className={`font-bold ${textClass}`}>🔴 Problema Crítico</div>
                  </div>
                  <div className="text-2xl font-bold text-yellow-600">Canal 6</div>
                  <p className="text-sm text-gray-500 mt-1">5 redes superpuestas</p>
                  <div className="mt-2 text-xs text-yellow-600 font-semibold">⚡ Acción urgente</div>
                </div>
              </div>
            </div>
          )}

          {/* Análisis WiFi */}
          {activeTab === 'wifi' && (
            <div className="space-y-8">
              <h2 className={`text-2xl font-bold ${textClass} mb-6`}>Análisis Detallado WiFi</h2>
              
              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>Señal WiFi por Zona</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={zonasData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#e5e7eb'} />
                    <XAxis dataKey="zona" tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <YAxis domain={[-100, -50]} tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', borderRadius: '8px', border: 'none' }} />
                    <Bar dataKey="wifi" radius={[8, 8, 0, 0]}>
                      {zonasData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>Distribución de Canales 2.4 GHz</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={canalesData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#e5e7eb'} />
                    <XAxis dataKey="canal" tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <YAxis tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', borderRadius: '8px', border: 'none' }} />
                    <Bar dataKey="redes" radius={[8, 8, 0, 0]}>
                      {canalesData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className={`p-6 rounded-lg ${darkMode ? 'bg-red-900/20 border border-red-700' : 'bg-red-50 border border-red-200'}`}>
                <h3 className={`text-lg font-bold ${textClass} mb-3`}>⚠️ Análisis de Interferencia</h3>
                <div className="space-y-2">
                  <p className={secondaryTextClass}>
                    <span className="font-bold text-red-600">Canal 6:</span> 5 redes - Interferencia CRÍTICA
                  </p>
                  <p className={secondaryTextClass}>
                    <span className="font-bold text-yellow-600">Canal 11:</span> 4 redes - Congestión moderada
                  </p>
                  <p className={secondaryTextClass}>
                    <span className="font-bold text-green-600">Canales 1, 7:</span> Baja ocupación
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Datos Celulares */}
          {activeTab === 'cellular' && (
            <div className="space-y-8">
              <h2 className={`text-2xl font-bold ${textClass} mb-6`}>Análisis de Datos Celulares</h2>
              
              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>Velocidades de Descarga</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={zonasData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#e5e7eb'} />
                    <XAxis dataKey="zona" tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <YAxis tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', borderRadius: '8px', border: 'none' }} />
                    <Legend />
                    <Bar dataKey="celular" fill="#8b5cf6" name="Descarga (Mbps)" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className={`p-6 rounded-lg ${darkMode ? 'bg-purple-900/30 border border-purple-700' : 'bg-purple-50 border border-purple-200'}`}>
                  <div className="text-sm text-gray-500 mb-2">Tecnología 5G</div>
                  <div className="text-3xl font-bold text-purple-600">Cancha</div>
                  <p className="text-sm text-gray-500 mt-2">Pico: 400 Mbps</p>
                </div>
                
                <div className={`p-6 rounded-lg ${darkMode ? 'bg-blue-900/30 border border-blue-700' : 'bg-blue-50 border border-blue-200'}`}>
                  <div className="text-sm text-gray-500 mb-2">Más Estable</div>
                  <div className="text-3xl font-bold text-blue-600">Laboratorio</div>
                  <p className="text-sm text-gray-500 mt-2">4G: 65 Mbps</p>
                </div>
                
                <div className={`p-6 rounded-lg ${darkMode ? 'bg-red-900/30 border border-red-700' : 'bg-red-50 border border-red-200'}`}>
                  <div className="text-sm text-gray-500 mb-2">Mayor Congestión</div>
                  <div className="text-3xl font-bold text-red-600">Plaza</div>
                  <p className="text-sm text-gray-500 mt-2">Solo 11 Mbps</p>
                </div>
              </div>
            </div>
          )}

          {/* Análisis Temporal */}
          {activeTab === 'temporal' && (
            <div className="space-y-8">
              <h2 className={`text-2xl font-bold ${textClass} mb-6`}>Análisis Temporal</h2>
              
              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>Variación por Horario</h3>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={velocidadTemporal}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#e5e7eb'} />
                    <XAxis dataKey="hora" tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <YAxis tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', borderRadius: '8px', border: 'none' }} />
                    <Legend />
                    <Line type="monotone" dataKey="descarga" stroke="#8b5cf6" strokeWidth={3} name="Descarga (Mbps)" />
                    <Line type="monotone" dataKey="subida" stroke="#10b981" strokeWidth={3} name="Subida (Mbps)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>Latencia por Zona</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={zonasData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#4b5563' : '#e5e7eb'} />
                    <XAxis dataKey="zona" tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <YAxis tick={{ fill: darkMode ? '#d1d5db' : '#374151' }} />
                    <Tooltip contentStyle={{ backgroundColor: darkMode ? '#1f2937' : '#fff', borderRadius: '8px', border: 'none' }} />
                    <Area type="monotone" dataKey="latencia" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} name="Latencia (ms)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* Diagnósticos */}
          {activeTab === 'diagnostics' && (
            <div className="space-y-8">
              <h2 className={`text-2xl font-bold ${textClass} mb-6`}>🚨 Diagnósticos y Recomendaciones</h2>
              
              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>Problemas Identificados</h3>
                <div className="space-y-4">
                  <div className="p-5 rounded-lg bg-red-50 border-l-4 border-red-500">
                    <h4 className="font-bold text-red-600 mb-2">CRÍTICO: Interferencia Canal 6</h4>
                    <p className="text-gray-700">5 redes superpuestas causan degradación severa del rendimiento en múltiples zonas.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-yellow-50 border-l-4 border-yellow-500">
                    <h4 className="font-bold text-yellow-600 mb-2">ALTO: Ausencia WiFi Institucional</h4>
                    <p className="text-gray-700">Biblioteca carece completamente de red O&M. Plaza con señal marginal.</p>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-orange-50 border-l-4 border-orange-500">
                    <h4 className="font-bold text-orange-600 mb-2">MODERADO: Congestión Celular</h4>
                    <p className="text-gray-700">Velocidades caen a 8-14 Mbps en Plaza durante horas pico.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>💡 Recomendaciones</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-lg bg-green-50 border border-green-200">
                    <h4 className="font-bold text-green-600 mb-3">Corto Plazo</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>1. Reconfigurar APs a canales 1, 6, 11</li>
                      <li>2. Instalar AP en Biblioteca</li>
                      <li>3. Actualizar firmware Ubiquiti</li>
                      <li>4. Implementar QoS</li>
                    </ul>
                  </div>
                  
                  <div className="p-5 rounded-lg bg-blue-50 border border-blue-200">
                    <h4 className="font-bold text-blue-600 mb-3">Mediano Plazo</h4>
                    <ul className="space-y-2 text-sm text-gray-700">
                      <li>1. Migrar a 5 GHz</li>
                      <li>2. UniFi Controller centralizado</li>
                      <li>3. Aumentar ancho de banda</li>
                      <li>4. Desplegar WiFi 6</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={`text-xl font-semibold ${textClass} mb-4`}>🦈 Análisis Wireshark (Laboratorio)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={wiresharkData} dataKey="porcentaje" nameKey="protocolo" cx="50%" cy="50%" outerRadius={80} label>
                        {wiresharkData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="space-y-3">
                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="text-sm text-gray-500">Total Paquetes</div>
                      <div className={`text-2xl font-bold ${textClass}`}>8,690</div>
                    </div>
                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="text-sm text-gray-500">Dispositivos Únicos</div>
                      <div className={`text-2xl font-bold ${textClass}`}>15-20</div>
                    </div>
                    <div className={`p-4 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="text-sm text-gray-500">Tráfico Broadcast</div>
                      <div className={`text-2xl font-bold ${textClass}`}>38%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className={`mt-6 ${cardClass} rounded-xl shadow-lg p-6 text-center border-t-4 border-blue-500`}>
          <p className={`${textClass} font-bold text-lg mb-2`}>
            🎓 Práctica para la materia de Redes
          </p>
          <p className={`text-sm ${secondaryTextClass} mb-2`}>
            Universidad O&M La Romana • Análisis de Conectividad Inalámbrica
          </p>
          <p className={`text-xs ${secondaryTextClass}`}>
            4 zonas • 18 redes WiFi • 17 tests celulares • 8,690 paquetes analizados • 2025
          </p>
        </div>
      </div>
    </div>
  );
}