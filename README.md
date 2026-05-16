# faces-slides

Repositorio personal de presentaciones hechas con [Faces](https://faces.app).
Cada subcarpeta es una presentación independiente, versionada para mantener
registro de cambios y poder reutilizar slides entre decks.

## Estructura

```
faces-slides/
  README.md
  <presentacion>/
    01-<nombre-slide>/
      face.tsx
      face.content.json
      face.controls.json
      screenshot.png   (cuando aplica)
    02-...
```

## Setup para un nuevo usuario

Cada usuario que clone este repo necesita **su propia cuenta de Faces** y
**su propio proyecto** — las slides están escritas como código portable, pero
el proyecto en Faces es de cada cuenta.

### 1. Clonar el repo

```
cd ~
git clone https://github.com/MarcoNaik/faces-slides.git
```

El repo debe estar en `~/faces-slides`.

### 2. Instalar Faces CLI

```
npm install -g @facesapp/cli
```

### 3. Autenticar con tu cuenta

```
faces login
```

Esto guarda tu API key local. Más info: <https://docs.faces.app/quickstart>

### 4. Crear un proyecto Faces para la presentación

Desde la carpeta de la presentación que querés usar:

```
cd ~/faces-slides/<presentacion>
faces new --name "<nombre>"
```

Esto crea un nuevo proyecto **en tu cuenta personal** y te da su slug.

### 5. Pushear las slides al proyecto

Desde cada subdirectorio de slide:

```
cd 01-portada
faces slides create --project <tu-slug>
```

Para actualizar una slide existente:

```
faces slides update <slide-id>
```

## Workflow de edición

- Editá los archivos `face.tsx` / `face.content.json` / `face.controls.json`
  localmente
- Pusheá con `faces slides update` desde el dir de la slide
- Commiteá los cambios al repo para mantener historial

## Docs Faces

- Quickstart: <https://docs.faces.app/quickstart>
- CLI: <https://docs.faces.app/cli/commands>
- Slide authoring: <https://docs.faces.app/api-reference/slides/guide>
- Index LLM-friendly: <https://docs.faces.app/llms.txt>

## Presentaciones actuales

- `tectramin-reu-2026-05-15/` — reunión de estado Tectramin SGO con Rodrigo + Gonzalo
