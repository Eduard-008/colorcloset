"""ColorCloset: colorimetría y armario virtual (Flask + Vercel).

El backend aplica las reglas de colorimetría y genera los outfits.
El armario de cada persona se guarda en su navegador (localStorage), por eso
el servidor no necesita base de datos y funciona en Vercel sin configuración.
"""
import random
import re

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

# ---------------------------------------------------------------- colores
# Rueda de 12 colores (posiciones 0 a 11) y neutros que combinan con todo.
RUEDA = [
    ("rojo", "Rojo", "#D62828"),
    ("rojo-naranja", "Rojo-naranja", "#E85D04"),
    ("naranja", "Naranja", "#F48C06"),
    ("amarillo-naranja", "Amarillo-naranja", "#FAA307"),
    ("amarillo", "Amarillo", "#FFD60A"),
    ("amarillo-verde", "Amarillo-verde", "#A7C957"),
    ("verde", "Verde", "#2D9C4A"),
    ("azul-verde", "Azul-verde", "#1B998B"),
    ("azul", "Azul", "#2563EB"),
    ("azul-violeta", "Azul-violeta", "#5B3FD1"),
    ("violeta", "Violeta", "#8B2FC9"),
    ("rojo-violeta", "Rojo-violeta", "#C2185B"),
]
NEUTROS = [
    ("blanco", "Blanco", "#FFFFFF"),
    ("negro", "Negro", "#1A1A1A"),
    ("gris", "Gris", "#9CA3AF"),
    ("beige", "Beige", "#D9C3A0"),
    ("azul-marino", "Azul marino", "#1E2A4A"),
]

COLORES = {}
for pos, (cid, nombre, hex_) in enumerate(RUEDA):
    COLORES[cid] = {"id": cid, "nombre": nombre, "hex": hex_, "pos": pos}
for cid, nombre, hex_ in NEUTROS:
    COLORES[cid] = {"id": cid, "nombre": nombre, "hex": hex_, "pos": None}

PESO = {
    "Neutro": 1,
    "Monocromática": 2,
    "Análoga": 3,
    "Complementaria": 3,
    "Triádica": 2,
}


def publico(color):
    return {"id": color["id"], "nombre": color["nombre"], "hex": color["hex"]}


def mezclar(hex_, destino, t):
    """Mezcla un color con blanco o negro (t entre 0 y 1)."""
    a = [int(hex_[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(destino[i:i + 2], 16) for i in (1, 3, 5)]
    return "#" + "".join(f"{round(x + (y - x) * t):02X}" for x, y in zip(a, b))


def relacion(id_a, id_b):
    """Devuelve el nombre de la regla que une dos colores, o None."""
    a, b = COLORES.get(id_a), COLORES.get(id_b)
    if not a or not b:
        return None
    if a["pos"] is None or b["pos"] is None:
        return "Neutro"
    if id_a == id_b:
        return "Monocromática"
    d = (b["pos"] - a["pos"]) % 12
    if d == 6:
        return "Complementaria"
    if d in (1, 11):
        return "Análoga"
    if d in (4, 8):
        return "Triádica"
    return None


# ------------------------------------------------------------ colorimetría
def tarjeta(regla, descripcion, colores, prendas, arriba, abajo, zapatos):
    return {
        "regla": regla,
        "descripcion": descripcion,
        "colores": colores,
        "prendas": prendas,
        "outfit": {"arriba": arriba, "abajo": abajo, "zapatos": zapatos},
    }


def combinaciones_de(color):
    nombre = color["nombre"].lower()
    blanco, negro = COLORES["blanco"]["hex"], COLORES["negro"]["hex"]

    if color["pos"] is None:
        # Un neutro combina con cualquier color: mostramos tres ejemplos.
        tarjetas = []
        for vivo_id in ("rojo", "azul", "verde"):
            vivo = COLORES[vivo_id]
            zapatos = blanco if color["id"] != "blanco" else negro
            tarjetas.append(tarjeta(
                "Neutro con color vivo",
                "Los neutros hacen que el color vivo sea el protagonista.",
                [publico(color), publico(vivo)],
                f"Prenda de arriba en {vivo['nombre'].lower()} y "
                f"pantalón o falda en {nombre}.",
                vivo["hex"], color["hex"], zapatos,
            ))
        return tarjetas

    p = color["pos"]
    rueda = [COLORES[c[0]] for c in RUEDA]
    comp = rueda[(p + 6) % 12]
    ana = [rueda[(p - 1) % 12], rueda[(p + 1) % 12]]
    tri = [rueda[(p + 4) % 12], rueda[(p + 8) % 12]]
    claro = {"id": "claro", "nombre": f"{color['nombre']} claro",
             "hex": mezclar(color["hex"], "#FFFFFF", 0.55)}
    oscuro = {"id": "oscuro", "nombre": f"{color['nombre']} oscuro",
              "hex": mezclar(color["hex"], "#000000", 0.45)}

    return [
        tarjeta(
            "Complementaria",
            "Colores opuestos en la rueda: contraste fuerte y llamativo.",
            [publico(color), publico(comp)],
            f"Prenda protagonista en {nombre} con pantalón neutro y "
            f"zapatos o accesorios en {comp['nombre'].lower()}.",
            color["hex"], COLORES["beige"]["hex"], comp["hex"],
        ),
        tarjeta(
            "Análoga",
            "Colores vecinos en la rueda: se ve armonioso y suave.",
            [publico(color)] + [publico(c) for c in ana],
            f"Prenda de arriba en {nombre}, pantalón en "
            f"{ana[0]['nombre'].lower()} y zapatos blancos.",
            color["hex"], ana[0]["hex"], blanco,
        ),
        tarjeta(
            "Triádica",
            "Tres colores a la misma distancia: divertido y colorido. "
            "Usa uno como protagonista y los otros en detalles.",
            [publico(color)] + [publico(c) for c in tri],
            f"Prenda en {nombre}, pantalón gris y zapatos en "
            f"{tri[0]['nombre'].lower()}; accesorio en {tri[1]['nombre'].lower()}.",
            color["hex"], COLORES["gris"]["hex"], tri[0]["hex"],
        ),
        tarjeta(
            "Monocromática",
            "Un mismo color en tonos claros y oscuros: elegante y estiliza.",
            [claro, publico(color), oscuro],
            f"Arriba en {nombre} claro, abajo en {nombre} oscuro y zapatos blancos.",
            claro["hex"], oscuro["hex"], blanco,
        ),
        tarjeta(
            "Con neutros",
            "Blanco, negro, gris, beige y azul marino combinan con todo.",
            [publico(color), publico(COLORES["blanco"]), publico(COLORES["negro"])],
            f"Prenda en {nombre} con pantalón negro y zapatos blancos.",
            color["hex"], negro, blanco,
        ),
    ]


@app.get("/")
def inicio():
    return render_template("index.html")


@app.get("/api/colores")
def colores():
    return jsonify({
        "rueda": [publico(COLORES[c[0]]) for c in RUEDA],
        "neutros": [publico(COLORES[c[0]]) for c in NEUTROS],
    })


@app.get("/api/combinaciones/<color_id>")
def combinaciones(color_id):
    color = COLORES.get(color_id)
    if not color:
        return jsonify(error="Color no encontrado"), 404
    return jsonify({
        "base": publico(color),
        "combinaciones": combinaciones_de(color),
    })


# ----------------------------------------------------------------- outfits
CATEGORIA = {
    "camiseta": "arriba",
    "pantalon": "abajo",
    "falda": "abajo",
    "vestido": "vestido",
    "chaqueta": "abrigo",
    "zapatos": "zapatos",
}
MAX_PRENDAS = 300
MUESTRA = {"arriba": 20, "abajo": 20, "vestido": 20, "zapatos": 10, "abrigo": 8}


def limpiar(prendas):
    """Valida lo que manda el navegador y descarta prendas inválidas."""
    limpias = []
    if not isinstance(prendas, list):
        return limpias
    for p in prendas[:MAX_PRENDAS]:
        if not isinstance(p, dict):
            continue
        if p.get("tipo") not in CATEGORIA or p.get("color") not in COLORES:
            continue
        limpias.append({
            "id": str(p.get("id", ""))[:64],
            "tipo": p["tipo"],
            "color": p["color"],
            "ocasion": str(p.get("ocasion", "cualquiera"))[:20],
            "temporada": str(p.get("temporada", "todo"))[:20],
        })
    return limpias


def coincide(valor_prenda, pedido, comodin):
    return pedido == comodin or valor_prenda in (pedido, comodin)


def muestra(lista, categoria):
    lista = list(lista)
    random.shuffle(lista)
    return lista[:MUESTRA[categoria]]


def generar_outfits(prendas, ocasion, temporada, cantidad=3):
    utiles = [
        p for p in prendas
        if coincide(p["ocasion"], ocasion, "cualquiera")
        and coincide(p["temporada"], temporada, "todo")
    ]
    grupos = {c: [] for c in MUESTRA}
    for p in utiles:
        grupos[CATEGORIA[p["tipo"]]].append(p)

    tiene_base = (grupos["arriba"] and grupos["abajo"]) or grupos["vestido"]
    if not tiene_base:
        return [], ("Necesitas al menos una prenda de arriba y una de abajo "
                    "(o un vestido) para esa ocasión y temporada.")

    arriba = muestra(grupos["arriba"], "arriba")
    abajo = muestra(grupos["abajo"], "abajo")
    zapatos = muestra(grupos["zapatos"], "zapatos") or [None]
    abrigos = muestra(grupos["abrigo"], "abrigo") + [None]

    bases = [(a, b) for a in arriba for b in abajo]
    bases += [(v,) for v in muestra(grupos["vestido"], "vestido")]

    candidatos = []
    for base in bases:
        puntos, reglas = 0, []
        if len(base) == 2:
            r = relacion(base[0]["color"], base[1]["color"])
            if not r:
                continue
            puntos, reglas = PESO[r], [r]
        parte_alta, parte_baja = base[0], base[-1]
        for z in zapatos:
            pz, rz = 0, []
            if z:
                r = relacion(parte_baja["color"], z["color"])
                if not r:
                    continue
                pz, rz = PESO[r] + 1, [r]
            for o in abrigos:
                po, ro = 0, []
                if o:
                    r = relacion(parte_alta["color"], o["color"])
                    if not r:
                        continue
                    po, ro = PESO[r] + 1, [r]
                piezas = list(base) + [x for x in (z, o) if x]
                candidatos.append({
                    "prendas": [x["id"] for x in piezas],
                    "reglas": sorted(set(reglas + rz + ro)),
                    "puntaje": puntos + pz + po,
                    "clave": base[0]["id"],
                })

    if not candidatos:
        return [], ("Tus prendas no combinan con las reglas de color para esa "
                    "ocasión. Agrega más prendas o prueba otra ocasión.")

    random.shuffle(candidatos)
    candidatos.sort(key=lambda c: -c["puntaje"])
    elegidos, usadas = [], set()
    for c in candidatos:  # primero outfits con prenda base distinta
        if c["clave"] not in usadas:
            elegidos.append(c)
            usadas.add(c["clave"])
        if len(elegidos) == cantidad:
            break
    for c in candidatos:  # si faltan, completar con los siguientes mejores
        if len(elegidos) == cantidad:
            break
        if c not in elegidos:
            elegidos.append(c)
    for c in elegidos:
        c.pop("clave")
    return elegidos, None


@app.post("/api/outfits")
def outfits():
    datos = request.get_json(silent=True)
    if not isinstance(datos, dict):
        return jsonify(error="Petición inválida"), 400
    prendas = limpiar(datos.get("prendas"))
    if not prendas:
        return jsonify(error="Agrega prendas a tu armario primero"), 400
    ocasion = str(datos.get("ocasion", "cualquiera"))[:20]
    temporada = str(datos.get("temporada", "todo"))[:20]
    lista, aviso = generar_outfits(prendas, ocasion, temporada)
    return jsonify({"outfits": lista, "aviso": aviso})


if __name__ == "__main__":
    app.run(debug=True)
