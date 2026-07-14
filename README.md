# Repositorio Nacional de Ciencia, Tecnología e Innovación — Prototipo

Prototipo visual (borrador de interfaz) desarrollado por **HonduWeb** para el **IHCIETI / Observatorio Nacional de Ciencia y Tecnología**.

> Es una maqueta de alta fidelidad para mostrar el alcance funcional y la calidad de la solución. **No tiene backend**: los datos que se muestran provienen de archivos de texto en `data/*.txt` (formato JSON) que actúan como base de datos de demostración.

## Módulos incluidos

| Página | Módulo |
|--------|--------|
| `index.html` | Inicio de sesión (con SSO Microsoft 365) |
| `dashboard.html` | Panel de control / Business Intelligence |
| `investigadores.html` · `investigador.html` | Directorio Nacional de Investigadores + perfil |
| `proyectos.html` · `proyecto.html` | Gestión de Proyectos de Innovación + detalle |
| `indicadores.html` | Indicadores Institucionales (permanentes y temporales) |
| `informes.html` | Informes de Avance y Cumplimiento |
| `repositorio.html` | Repositorio documental |
| `usuarios.html` | Administración: Usuarios, Roles (RBAC) y Auditoría |

## Cómo verlo

Se debe servir por **HTTP** (los datos se cargan con `fetch`, que no funciona abriendo el archivo con `file://`).

- **Local (Laragon):** `http://localhost/ihcieti-demo/`
- **GitHub Pages:** ver abajo.

## Publicar en GitHub Pages

```bash
git init
git add .
git commit -m "Prototipo Repositorio Nacional CTI"
git branch -M main
git remote add origin https://github.com/<usuario>/<repo>.git
git push -u origin main
```

Luego, en GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)`**.
El sitio quedará disponible en `https://<usuario>.github.io/<repo>/` en un par de minutos.

## Tecnología

- HTML + CSS + JavaScript (sin framework, sin build).
- Gráficas: [ApexCharts](https://apexcharts.com/) (auto-alojado en `assets/vendor/`).
- Tipografías auto-alojadas (`assets/fonts/`): Space Grotesk, Inter, JetBrains Mono.
- **Todo es local**: no depende de CDNs ni de conexión a internet.

---

© HonduWeb · honduweb.net — Prototipo de demostración. Datos ficticios.
