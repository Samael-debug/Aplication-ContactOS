# ContactOS — Gestión de Contactos

Una aplicación frontend completa construida con Vue 3, TypeScript, Pinia, Vue Router, Axios y Tailwind CSS.

## 🚀 Tecnologías

- **Vue 3** — Composition API con `<script setup>`
- **TypeScript** — Tipado estático completo
- **Pinia** — Manejo de estado global
- **Vue Router 4** — Rutas dinámicas y protegidas
- **Axios** — Consumo de API REST (JSONPlaceholder)
- **Tailwind CSS** — Estilos utilitarios
- **Vite** — Build tool

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

## 🌐 API

Consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com):
- `GET /users` — Lista de contactos
- `GET /users/:id` — Detalle de contacto
- `GET /users/:id/posts` — Publicaciones del contacto

## 🔑 Acceso Demo

En la pantalla de login usa:
- **Email:** `admin@demo.com`
- **Contraseña:** `demo123`

O cualquier email válido con contraseña de 4+ caracteres.

## 📁 Estructura del Proyecto

```
src/
├── assets/          # CSS global con Tailwind
├── components/
│   ├── contacts/    # ContactCard, ContactRow, InfoRow
│   └── ui/          # Componentes reutilizables + SVG icons
├── router/          # Vue Router con rutas protegidas
├── services/        # Axios + interceptors
├── stores/          # Pinia: auth + contacts
├── types/           # TypeScript interfaces
└── views/           # LoginView, ContactsView, ContactDetailView,
                     # FavoritesView, DashboardView, NotFoundView
```

## ✨ Funcionalidades

- 🔐 Autenticación con rutas protegidas
- 📋 Listado de contactos (vista grid y lista)
- 🔍 Búsqueda y filtros en tiempo real
- ⭐ Sistema de favoritos persistido en store
- 👤 Detalle de contacto con publicaciones
- 📊 Dashboard con estadísticas
- ⚡ Loading states y manejo de errores
- 🎨 Diseño oscuro moderno con animaciones
# Aplication-ContactOS
