---
title: Modelo de Pratt
aliases:
  - Isostasia de Pratt
asignatura: Física
rama:
  - Geofísica
  - Ciencias de la Tierra
tipo: concepto
nivel: universitario-introductorio
estado: canónica
capa: canónica
requiere:
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Isostasia|Isostasia]]"
relacionado:
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Airy|Modelo de Airy]]"
fsrs_goal: Comparar columnas con una base común y deducir por qué la columna más alta debe tener menor densidad media en el modelo de Pratt.
tags:
  - fisica
  - geofisica
  - wiki
  - modelo-pratt
---

# Modelo de Pratt

## La misma base para ambas columnas

Si dos columnas empiezan a la misma profundidad y una llega más arriba, puede pesar lo mismo que la otra si su material es más ligero. Este es el reparto de masa que representa Pratt.[^dggv][^mit]

> [!definicion] Modelo de Pratt
> Modelo local de [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Isostasia|isostasia]] en el que todas las columnas se comparan hasta un nivel de compensación fijo y las diferencias de relieve se compensan mediante variaciones laterales de densidad.[^dggv][^mit]

![Dos columnas apoyan en el mismo nivel; la más alta, de menor densidad media, pesa lo mismo por unidad de área.](assets/tac04-modelo-pratt.svg)

*Dos columnas apoyan en el mismo nivel; la más alta, de menor densidad media, pesa lo mismo por unidad de área. Esquema propio a partir de las fuentes de la nota.* [Dibujo editable](assets/tac04-modelo-pratt.excalidraw.md).

Para una columna de referencia de espesor $H$ y densidad media $\rho_0$, una elevación $h$ da una columna de espesor $H+h$. Si $\rho$ es su densidad media, al igualar los pesos por unidad de área y cancelar la gravedad queda $\rho(H+h)=\rho_0H$. Con $h>0$ y $H>0$, se obtiene $\rho<\rho_0$.[^mit]

```anki
deck: Física::Geofísica::Modelo de Pratt
tags:
  - fisica
  - geofisica
  - modelo-pratt
---
> [!note] Pregunta
> ¿Qué se mantiene fijo en Pratt?
===
> [!important] Respuesta
> La profundidad del nivel de compensación, común a todas las columnas.
```
```anki
deck: Física::Geofísica::Modelo de Pratt
tags:
  - fisica
  - geofisica
  - modelo-pratt
---
> [!note] Pregunta
> ¿Qué exige el balance de peso de dos columnas en Pratt?
===
> [!important] Respuesta
> $\rho(H+h)=\rho_0H$, donde $H$ es el espesor de referencia y $h$ la altura adicional.
```
```anki
deck: Física::Geofísica::Modelo de Pratt
tags:
  - fisica
  - geofisica
  - modelo-pratt
---
> [!note] Pregunta
> ¿Cómo se compensa una columna más elevada en Pratt?
===
> [!important] Respuesta
> Con una menor densidad media, hasta igualar el peso por unidad de área de la columna de referencia.
```

## Ejemplo · Comparar con Airy

Si una columna mide un 10 % más que la de referencia, su densidad media debe ser $\rho_0/1{,}1$ en el equilibrio ideal. En el [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Airy|modelo de Airy]], una elevación equivalente se explica con una raíz cortical y la densidad de la corteza se mantiene fija.[^mit][^dggv]

## Práctica

#### Ejercicio · Dos densidades

Una de las columnas es un 20 % más alta. Exprésala en función de la densidad media de referencia.

> [!resolucion]- Igualdad de pesos
> Su espesor es $1{,}2H$, por lo que su densidad resulta $\rho_0/1{,}2$. La comprobación consiste en multiplicar de nuevo densidad por espesor.

## Condiciones de validez

El modelo reemplaza toda la variación de densidad de cada columna por una densidad media. No especifica qué capas o procesos causan el contraste real. La deformación regional tampoco se deduce de este balance local.[^region]

## 📚 Fuentes

[^dggv]: DGGV, [*Isostasy*](https://www.dggv.de/en/portfolio/2-1-isostasy/), formulaciones de Pratt y Airy.
[^mit]: MIT, [*The Earth's Gravitational Field*, §2.6.1](https://www-gpsg.mit.edu/12.201_12.501/BOOK/chapter2.pdf#page=34), esquema de compensación.
[^region]: [*Isostatic compensation on a continental scale: local versus regional mechanisms*](https://academic.oup.com/gji/article-pdf/51/2/431/1755041/51-2-431.pdf).
