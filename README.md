# ColorCloset

Sitio de moda hecho con Python (Flask): colorimetría, armario virtual y outfits.

## Probar en tu computador
```
pip install -r requirements.txt
python app.py
```
Abre http://127.0.0.1:5000

## Estructura
- `app.py`: backend (rutas, reglas de colorimetría, generador de outfits)
- `templates/index.html`: las 4 pestañas (HTML, CSS y JavaScript)
- `requirements.txt`: dependencias (Vercel las instala solo)

## Publicar
1. Subir la carpeta a un repositorio de GitHub.
2. En vercel.com: Add New > Project > importar el repositorio > Deploy.
