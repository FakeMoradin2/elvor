# ELVOR SHOP

Catálogo de ropa autoadministrable. No incluye carrito ni pagos.

## Requisitos

- Node.js 20.9 o superior
- Un proyecto de Supabase con las tablas `products` y `admin_users`, y el bucket público `product-images`

## Instalación

```bash
npm install
cp .env.example .env.local
```

Completa `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_WHATSAPP_NUMBER` (opcional, con código de país y sin signos, por ejemplo `5215512345678`)
- `NEXT_PUBLIC_SITE_URL`

## Ejecución

```bash
npm run dev
```

La tienda queda en `http://localhost:3000` y el administrador en `http://localhost:3000/admin`.

## Administrador

La aplicación no tiene registro público. Crea el acceso así:

1. En Supabase, abre Authentication y desactiva el registro de nuevos usuarios.
2. Crea un usuario con correo y contraseña.
3. Copia su UUID y ejecuta, sustituyendo el identificador:

```sql
insert into public.admin_users (user_id)
values ('00000000-0000-0000-0000-000000000000');
```

Solo esa cuenta puede crear, editar, ocultar o eliminar prendas.

## Fotografía principal

Coloca la imagen editorial en `public/images/hero.webp`. Si el archivo no existe, la portada usa una composición tipográfica.

## Vercel

Configura las mismas variables de entorno en el proyecto de Vercel y despliega este repositorio. No hace falta un backend aparte.
