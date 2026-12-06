---
title: Isostasia
aliases:
  - Compensación isostática
  - Equilibrio isostático
asignatura: Física
rama:
  - Geofísica
  - Ciencias de la Tierra
tipo: concepto
nivel: universitario-introductorio
estado: canónica
capa: canónica
requiere:
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Litosfera|Litosfera]]"
relacionado:
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Airy|Modelo de Airy]]"
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Pratt|Modelo de Pratt]]"
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Ajuste isostático|Ajuste isostático]]"
fsrs_goal: Explicar cómo dos columnas de altura distinta pueden equilibrarse y distinguir el equilibrio de la respuesta a un cambio de carga.
tags:
  - fisica
  - geofisica
  - wiki
  - isostasia
---

# Isostasia

## Comparar las columnas a la misma profundidad

Una montaña añade roca por encima del nivel del mar. Si miramos solo ese tramo, parece que debe pesar más que la llanura vecina. Para averiguarlo hay que seguir las dos columnas hasta la misma profundidad y contar también qué material contiene cada una por debajo del relieve.[^dggv][^mit]

> [!definicion] Isostasia
> Equilibrio gravitatorio aproximado en el que las diferencias de relieve de la [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Litosfera|litosfera]] se compensan con diferencias en la distribución de masa en profundidad.[^dggv][^mit]

![En el ejemplo de Pratt, dos columnas de alturas distintas ejercen la misma presión en el nivel de compensación.](assets/tac04-modelo-pratt.svg)

*En el ejemplo de Pratt, dos columnas de alturas distintas ejercen la misma presión en el nivel de compensación. El mismo dibujo se desarrolla en la ficha del modelo de Pratt.* [Dibujo editable](assets/tac04-modelo-pratt.excalidraw.md).

```anki
deck: Física::Geofísica::Isostasia
tags:
  - fisica
  - geofisica
  - isostasia
---
> [!note] Pregunta
> ¿Qué es la isostasia?
===
> [!important] Respuesta
> La compensación gravitatoria del relieve mediante diferencias en la distribución de masa bajo la superficie.
```

## Nivel de compensación

En un modelo de compensación local, dos columnas de igual área ejercen la misma presión en el nivel elegido. Si cada tramo $i$ tiene densidad $\rho_i$ y grosor $t_i$, su contribución a la presión es $\rho_i g t_i$, con $g$ la aceleración de la gravedad. Al sumar esos pesos por unidad de área se obtiene $P=g\sum_i \rho_i t_i$. Para el [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Airy|modelo de Airy]] cambian los espesores de corteza. Para el [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Pratt|de Pratt]] cambia la densidad media de las columnas.[^mit][^dggv]

```anki
deck: Física::Geofísica::Isostasia
tags:
  - fisica
  - geofisica
  - isostasia
---
> [!note] Pregunta
> ¿Qué se iguala en el nivel de compensación local?
===
> [!important] Respuesta
> La presión debida al peso por unidad de área de las capas suprayacentes.
```
```anki
deck: Física::Geofísica::Isostasia
tags:
  - fisica
  - geofisica
  - isostasia
---
> [!note] Pregunta
> ¿Qué mecanismo cambia entre Airy y Pratt?
===
> [!important] Respuesta
> Airy compensa el relieve con diferencias de espesor cortical. Pratt lo compensa con diferencias laterales de densidad.
```

### Ejemplo · El peso que falta en profundidad

Una montaña puede tener una raíz de roca cortical que sustituye a manto más denso. El peso adicional en superficie puede así compensarse con un déficit a mayor profundidad.[^dggv]

## Práctica

#### Ejercicio · Elegir una referencia común

En una columna se ha sumado el peso hasta 30 km por debajo del nivel del mar. En la otra, hasta 30 km por debajo de la cumbre. ¿Pueden compararse así las presiones?

> [!resolucion]- Profundidad común
> Hay que llevar las dos sumas al mismo nivel de referencia. Los puntos elegidos tienen cotas distintas y todavía no permiten comprobar la compensación.

## Límites de validez del equilibrio local

La litosfera puede soportar flexión y repartir cargas regionalmente. Además, cuando cambia la carga, el [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Ajuste isostático|ajuste isostático]] requiere tiempo. El equilibrio describe un estado y no dice cuánto tarda en alcanzarse.[^mecanismos]

## 📚 Fuentes

[^dggv]: DGGV, [*Isostasy*](https://www.dggv.de/en/portfolio/2-1-isostasy/).
[^mit]: MIT, [*Isostasy*, guía de laboratorio](https://web.mit.edu/12.001/Archive2010/Lab%205/Lab5c_isostasy_handout.pdf#page=3).
[^mecanismos]: [*Isostatic compensation on a continental scale: local versus regional mechanisms*](https://academic.oup.com/gji/article-pdf/51/2/431/1755041/51-2-431.pdf).
