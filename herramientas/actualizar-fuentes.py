"""Publica datos obtenidos automáticamente del directorio de la Archidiócesis de Toledo."""
import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen

from lxml import html

ORIGEN = "https://www.architoledo.org/vicarias/vicaria-la-sagra/"
DESTINO = Path(__file__).resolve().parents[1] / "fuentes" / "toledo.json"
HORARIO = re.compile(r"\b(?:horario de (?:invierno|verano)|domingos?|laborables|s[áa]bados?|lunes|martes|mi[ée]rcoles|jueves|viernes|actualizado)\b", re.I)


def texto(nodo):
    return " ".join(nodo.text_content().split())


def principal(nodos):
    return texto(nodos[0]) if nodos else ""


def web_parroquial(nodo):
    for enlace in nodo.xpath(".//a[@href]"):
        direccion = enlace.get("href")
        url = urlparse(direccion)
        if url.scheme == "https" and url.hostname and not url.hostname.endswith("architoledo.org"):
            if not any(red in url.hostname for red in ("facebook.com", "youtube.com", "instagram.com", "donoamiiglesia.es")):
                return direccion
    return ""


def extraer(documento):
    arbol = html.fromstring(documento)
    templos = []
    for bloque in arbol.xpath("//div[contains(concat(' ', normalize-space(@class), ' '), ' parroquia ')]"):
        nombre = principal(bloque.xpath(".//span[contains(@class,'texto-iglesia')]"))
        localidad = principal(bloque.xpath(".//p[starts-with(normalize-space(.), 'Localidad:')]")).partition(":")[2].strip()
        direccion = principal(bloque.xpath(".//p[starts-with(normalize-space(.), 'Dirección:')]")).partition(":")[2].strip()
        horarios = bloque.xpath(".//div[contains(@class,'campos-iglesia') and contains(text(), 'Horarios de misas')]")
        lineas = []
        if horarios:
            for parrafo in horarios[0].xpath("./p"):
                linea = texto(parrafo)
                if linea.lower().startswith(("otros templo", "otras iglesia", "otras misa")):
                    continue
                if HORARIO.search(linea):
                    lineas.append(linea[:450])
        web = web_parroquial(bloque)
        if nombre and localidad and (lineas or web):
            templos.append({"n": nombre, "v": localidad, "d": direccion, "web": web, "lineas": lineas})
    if len(templos) < 70 or sum(bool(t["lineas"]) for t in templos) < 50:
        raise RuntimeError("El formato del directorio ha cambiado o su respuesta está incompleta. Se conserva la última lectura.")
    return templos


def main():
    peticion = Request(ORIGEN, headers={"User-Agent": "MisasCerca/1.4 (https://antonio-guillen-peche.github.io/misas-cerca/)"})
    with urlopen(peticion, timeout=18) as respuesta:
        if urlparse(respuesta.geturl()).hostname != urlparse(ORIGEN).hostname:
            raise RuntimeError("El directorio ha redirigido a un dominio distinto.")
        documento = respuesta.read(2_000_001)
    if len(documento) > 2_000_000:
        raise RuntimeError("La respuesta supera el tamaño esperado.")
    templos = extraer(documento)
    consultada = datetime.now(timezone.utc).isoformat(timespec="seconds")
    resultado = {"version": 1, "fuente": ORIGEN, "consultada": consultada, "templos": templos}
    temporal = DESTINO.with_suffix(".tmp")
    temporal.write_text(json.dumps(resultado, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    temporal.replace(DESTINO)
    print(f"{len(templos)} registros leídos en el directorio oficial a las {consultada}.")


if __name__ == "__main__":
    main()
