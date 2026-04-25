# Constructora El Progreso

Sitio institucional de **Constructora El Progreso** construido con **React 19 + Vite 8**.
Incluye un **CRUD completo** sobre la sección **“Proyectos en venta”** (listar, agregar, editar y eliminar) con persistencia en `localStorage`, manteniendo la línea visual oscura con acentos ámbar y badges verde/rojo.

---

## Requisitos previos

- **Node.js** 18.18 o superior (recomendado 20+).
- **npm** 9 o superior (incluido con Node).

Comprueba versiones con:

```bash
node --version
npm --version
```

---

## Instalación

Desde la raíz del proyecto:

```bash
npm install
```

---

## Comandos disponibles

| Comando            | Descripción                                                       |
| ------------------ | ----------------------------------------------------------------- |
| `npm run dev`      | Levanta el servidor de desarrollo de Vite con HMR.                |
| `npm run build`    | Genera la versión de producción optimizada en `dist/`.            |
| `npm run preview`  | Sirve localmente la build de producción.                          |
| `npm run lint`     | Ejecuta ESLint sobre el código fuente.                            |

### Ejecutar en local

```bash
npm install
npm run dev
```

Por defecto Vite abre el sitio en `http://localhost:5173/`.

---

## Estructura

```
src/
├── App.jsx
├── App.module.css
├── main.jsx
├── components/
│   ├── ConfirmDialog.jsx + .module.css       ← modal de confirmación de borrado
│   ├── EstadoBadge.jsx + .module.css         ← badges Disponible/Vendido (verde/rojo)
│   ├── FormularioContacto.jsx + .module.css
│   ├── FormularioPropiedad.jsx + .module.css ← formulario CRUD (alta/edición)
│   ├── Footer.jsx + .module.css
│   ├── Header.jsx + .module.css
│   ├── Modal.jsx + .module.css               ← modal accesible (Escape, foco, scroll-lock)
│   ├── Navbar.jsx + .module.css
│   ├── ProyectoCard.jsx + .module.css
│   ├── SectionTitle.jsx + .module.css
│   ├── SeccionContacto.jsx + .module.css
│   ├── SeccionProyectos.jsx + .module.css
│   └── SeccionVenta.jsx + .module.css        ← orquestación CRUD + tabla responsive
├── data/
│   └── siteData.js                           ← seed de propiedades (precio numérico)
├── hooks/
│   └── useLocalStorage.js                    ← hook genérico de persistencia
├── styles/
│   ├── base.css
│   └── tokens.css                            ← variables CSS, modo oscuro/claro
└── utils/
    └── formato.js                            ← formateador USD (Intl.NumberFormat)
```

---

## Funcionalidad CRUD — Proyectos en venta

- **Listar**: tabla con columnas `Proyecto`, `Ubicación`, `Precio (USD)`, `Estado` y acciones por fila.
- **Agregar**: botón ámbar **“Agregar proyecto”** abre un modal con el formulario.
- **Editar**: ícono de lápiz por fila abre el mismo modal con los datos precargados.
- **Eliminar**: ícono de papelera por fila abre un cuadro de **confirmación previa**. La acción se confirma o cancela explícitamente.
- **Estado vacío**: si la lista queda sin elementos se muestra un mensaje guía.

### Validaciones del formulario

| Campo            | Reglas                                                                  |
| ---------------- | ----------------------------------------------------------------------- |
| Proyecto         | obligatorio, no puede estar vacío                                       |
| Ubicación        | obligatoria, no puede estar vacía                                       |
| Precio (USD)     | obligatorio, número, finito y **estrictamente positivo (> 0)**          |
| Estado           | obligatorio, **solo** `Disponible` o `Vendido` (select restringido)     |

Los errores se muestran en línea bajo cada campo y vía `aria-invalid` para lectores de pantalla. El submit no progresa si hay errores.

### Diseño y responsividad

- Tema oscuro por defecto (`data-theme="dark"` en `<html>`), acentos en ámbar (`--color-accent`), badges verde/rojo vía `EstadoBadge`.
- Desktop: tabla con cabecera degradada, hover suave en filas, íconos de acción a la derecha.
- Móvil (≤ 720 px): cada fila se reorganiza como tarjeta con etiquetas, sin scroll horizontal.
- Modal: bloquea scroll del body, cierra con `Escape`, click en backdrop o botón explícito; restaura el foco previo al cerrarse.

---

## Decisión de persistencia

El proyecto es una **SPA estática** servida por Vite, sin backend ni base de datos. Para cumplir el requisito de persistir altas/ediciones/borrados sin sumar dependencias ni infraestructura nueva se eligió **`window.localStorage`** mediante un hook `useLocalStorage`.

**Por qué `localStorage`:**

1. **Cero dependencias adicionales** — no añade librerías ni servicios.
2. **Encaja con la arquitectura actual** — el sitio ya consume datos desde `src/data/siteData.js`; el hook usa esos datos como **seed inicial** y a partir de ahí guarda los cambios bajo la clave `cep:propiedadesEnVenta:v1`.
3. **Persistencia entre recargas** — los cambios sobreviven a refrescos y cierre del navegador, suficiente para esta aplicación de catálogo.
4. **Reversibilidad** — borrando la entrada `cep:propiedadesEnVenta:v1` desde DevTools se vuelve al seed.

**Limitaciones conocidas:**

- El estado vive **por navegador / dispositivo**, no se sincroniza entre usuarios.
- Si en el futuro se requiere multiusuario o auditoría, el hook puede reemplazarse por una capa que llame a una API REST sin tocar `SeccionVenta.jsx` (la interfaz del estado se mantiene `[lista, setLista]`).

La clave incluye el sufijo `:v1` para permitir migraciones futuras del shape del dato sin colisiones.

---

## Resumen de cambios respecto al proyecto base

### Archivos nuevos

- `src/components/Modal.jsx` + `Modal.module.css`
- `src/components/FormularioPropiedad.jsx` + `FormularioPropiedad.module.css`
- `src/components/ConfirmDialog.jsx` + `ConfirmDialog.module.css`
- `src/hooks/useLocalStorage.js`
- `src/utils/formato.js`

### Archivos modificados

- `src/components/SeccionVenta.jsx` — ahora orquesta el CRUD, los modales y la persistencia.
- `src/components/SeccionVenta.module.css` — estilos para botón “Agregar proyecto”, íconos de acción, layout tarjeta en móvil y estado vacío.
- `src/data/siteData.js` — `precio` pasa de string formateada a **número** (USD); el formateo se hace en la vista con `Intl.NumberFormat`.
- `index.html` — se fija `data-theme="dark"` para que la apariencia coincida con la referencia visual.
- `README.md` — esta documentación.

### Sin cambios

- `Header`, `Navbar`, `Footer`, `SeccionContacto`, `SeccionProyectos`, `ProyectoCard`, `EstadoBadge`, `FormularioContacto`, `SectionTitle`, tokens y base CSS, `vite.config.js`, `eslint.config.js`, `package.json` (no se añadieron dependencias).

---

## Verificación

Comandos ejecutados localmente:

```bash
npm install      # OK — 153 paquetes
npm run lint     # OK — sin errores
npm run build    # OK — bundle generado en dist/
npm run preview  # OK — HTTP 200 en http://localhost:4173/
```

> El proyecto no incluye suite de pruebas (`package.json` no define el script `test`).
