# 📡 Análisis de Redes Inalámbricas - Universidad O&M La Romana

## 🎓 Práctica para la materia de Redes

Sistema profesional de análisis y visualización de conectividad inalámbrica desarrollado para la Universidad O&M La Romana.

## 📊 Características

- **Análisis WiFi Completo**: Medición de señal, canales y distribución de redes
- **Tests de Datos Celulares**: Velocidades de descarga/subida y latencia
- **Análisis Temporal**: Variación de velocidades por horario
- **Diagnósticos Avanzados**: Identificación de problemas y recomendaciones
- **Análisis Wireshark**: Distribución de protocolos de red
- **Modo Oscuro/Claro**: Interface adaptable
- **Gráficos Interactivos**: Visualizaciones con Recharts
- **Diseño Responsivo**: Optimizado para móvil y desktop

## 🚀 Datos del Estudio

- **Zonas analizadas**: 4 (Cancha, Laboratorio, Biblioteca, Plaza)
- **Redes WiFi detectadas**: 18
- **Tests celulares realizados**: 17
- **Paquetes analizados (Wireshark)**: 8,690
- **Canales WiFi monitoreados**: 1, 6, 7, 11

## 🛠️ Tecnologías

- **Framework**: Next.js 14
- **Estilos**: Tailwind CSS 3
- **Gráficos**: Recharts 2
- **Iconos**: Lucide React
- **Lenguaje**: JavaScript (React)

## 📦 Instalación

1. Clonar el repositorio:
```bash
git clone [url-del-repositorio]
cd analisis-redes-om
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

4. Abrir en el navegador:
```
http://localhost:3000
```

## 📈 Resultados Principales

### Mejor Zona
- **Laboratorio**: Señal WiFi estable (-57 dBm promedio)
- Tecnología 4G con 65 Mbps de descarga
- Latencia: 31.7 ms

### Peor Zona
- **Plaza**: Congestión severa
- Velocidad: 11 Mbps (la más baja)
- Latencia: 51.7 ms
- Señal WiFi: -82.7 dBm

### Problema Crítico
- **Canal 6**: 5 redes superpuestas causando interferencia crítica
- Recomendación: Redistribuir APs en canales 1, 6, 11

## 🔧 Scripts Disponibles

- `npm run dev` - Inicia servidor de desarrollo
- `npm run build` - Construye para producción
- `npm run start` - Inicia servidor de producción

## 📱 Secciones

1. **Vista General**: Resumen ejecutivo con métricas clave
2. **Análisis WiFi**: Señal, canales e interferencia
3. **Datos Celulares**: Velocidades 4G/5G por zona
4. **Análisis Temporal**: Variación por horario
5. **Diagnósticos**: Problemas identificados y recomendaciones

## 👥 Autores

Estudiantes de la Universidad O&M La Romana - 2025

## 📄 Licencia

Proyecto académico para la materia de Redes
