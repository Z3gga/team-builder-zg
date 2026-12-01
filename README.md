# PokéBuilder ZG 🛡️⚡

Aplicación web interactiva conectada a **PokéAPI** diseñada para construir equipos Pokémon y analizar en tiempo real su matriz de **coberturas defensivas** ante los 18 tipos elementales oficiales.

---

## 🚀 Características

- **Selector de Equipo (6 Slots)**: Búsqueda rápida por nombre o número de Pokédex con sprites animados y estáticos.
- **Matriz de Coberturas Dinámica**: Cálculo instantáneo de multiplicadores de daño ($4\times, 2\times, 1\times, \frac{1}{2}\times, \frac{1}{4}\times, 0\times$).
- **Soporte de Habilidades Defensivas**: Incluye inmunidades y mitigaciones por habilidades clave (*Levitación*, *Absorbe Fuego*, *Absorbe Agua*, *Pararrayos*, *Piel Seca*, *Sebo*, etc.).
- **Detección Inteligente de Vulnerabilidades**: Alertas automáticas para debilidades críticas sin cobertura y resumen de balance del equipo.
- **Persistencia Local**: Tu equipo se guarda automáticamente en `localStorage`.
- **Docker Ready**: Listo para desplegar con Docker y Docker Compose con un servidor Nginx ultraligero.

---

## 🐳 Cómo levantar con Docker

### 1. Despliegue en Producción (Recomendado)
Para compilar y servir la app optimizada con Nginx:

```bash
docker compose up --build -d
```
Luego abre tu navegador en: **`http://localhost:8080`**

Para detener los contenedores:
```bash
docker compose down
```

### 2. Entorno de Desarrollo con Docker (Hot Reload)
Si deseas modificar el código en vivo dentro de un contenedor Docker:

```bash
docker compose --profile dev up dev
```
La aplicación estará disponible en: **`http://localhost:5173`**

---

## 💻 Desarrollo Local (Sin Docker)

Si prefieres ejecutarlo directamente en tu máquina con Node.js:

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm run dev

# 3. Compilar para producción
npm run build
```

---

## 🛠️ Tecnologías

- **React 19**
- **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide Icons**
- **PokéAPI v2**
- **Docker & Nginx Alpine**
