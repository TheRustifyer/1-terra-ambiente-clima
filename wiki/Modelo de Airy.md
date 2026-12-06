---
title: Modelo de Airy
aliases:
  - Isostasia de Airy
  - Modelo de Airy-Heiskanen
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
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Pratt|Modelo de Pratt]]"
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Ajuste isostático|Ajuste isostático]]"
fsrs_goal: Calcular la raíz de una montaña a partir del balance de dos columnas de igual área y comprobar qué cambia bajo el océano.
tags:
  - fisica
  - geofisica
  - wiki
  - modelo-airy
---

# Modelo de Airy

## Raíz continental y antirraíz oceánica

Pongamos una montaña al lado de una llanura. La montaña tiene roca de más arriba. Si prolongamos ambos perfiles hacia abajo, puede tener también corteza donde la llanura ya tiene manto. Como esa corteza es más ligera, ese segundo tramo compensa el primero.[^mit][^dggv]

> [!definicion] Modelo de Airy
> Modelo local de [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Isostasia|isostasia]] en el que la corteza tiene densidad uniforme y las diferencias topográficas se compensan variando su espesor.[^mit][^dggv]

![Al mismo nivel, la columna montañosa contiene una raíz cortical en el tramo que ocupa el manto en la columna de referencia.](../assets/tac04-airy-compensacion.svg)

*Al mismo nivel, la columna montañosa contiene una raíz cortical en el tramo que ocupa el manto en la columna de referencia. Adaptación de la figura de columnas de Airy.* [Dibujo editable](../assets/tac04-airy-compensacion.excalidraw.md).

Llamemos $h$ a la altura de la montaña y $b$ al espesor extra de corteza que forma la raíz. La densidad cortical es $\rho_c$ y la del manto $\rho_m$, con $\rho_m>\rho_c$. Al igualar el peso por unidad de área en el nivel de compensación, se cancela la parte de corteza común a las dos columnas y también $g$.[^mit]

$$
h\rho_c=b(\rho_m-\rho_c)
\qquad\Longrightarrow\qquad
b=\frac{\rho_c}{\rho_m-\rho_c}h.
$$

Bajo una cuenca oceánica, el agua sustituye a parte de la roca en superficie. Como pesa menos, debajo puede haber manto allí donde la columna de referencia todavía tiene corteza. En ese caso distinto, la **antirraíz** mide el espesor de manto que sustituye a corteza.[^dggv][^gravedad]

```anki
deck: Física::Geofísica::Modelo de Airy
tags:
  - fisica
  - geofisica
  - modelo-airy
---
> [!note] Pregunta
> ¿Qué variable cambia para compensar el relieve en el modelo de Airy?
===
> [!important] Respuesta
> El espesor de la corteza, a densidad cortical uniforme.
```
```anki
deck: Física::Geofísica::Modelo de Airy
tags:
  - fisica
  - geofisica
  - modelo-airy
---
> [!note] Pregunta
> ¿Cómo se calcula el espesor de una raíz montañosa en el modelo de Airy?
===
> [!important] Respuesta
> $b=\rho_c h/(\rho_m-\rho_c)$, donde $h$ es la altura de la montaña.
```
```anki
deck: Física::Geofísica::Modelo de Airy
tags:
  - fisica
  - geofisica
  - modelo-airy
---
> [!note] Pregunta
> ¿Qué añade la antirraíz al balance de una cuenca?
===
> [!important] Respuesta
> Manto más denso en el lugar que ocuparía parte de la corteza en la columna de referencia.
```

## Ejemplo · Una raíz más gruesa que el relieve

Con $\rho_c=2\,700$ y $\rho_m=3\,300\ \mathrm{kg\,m^{-3}}$, una altura de $1\ \mathrm{km}$ da una raíz de $4{,}5\ \mathrm{km}$. Cada metro de raíz solo compensa el contraste entre dos densidades. Cada metro de relieve añade todo el peso de la roca cortical.

## Práctica

#### Ejercicio · Más contraste de densidad

Conserva la altura y la densidad de corteza del ejemplo. ¿La raíz aumenta o disminuye si el manto es más denso?

> [!resolucion]- Menos raíz para el mismo peso
> Disminuye. Cada metro de corteza que sustituye al manto más denso compensa un peso mayor.

## Condiciones de validez

El cálculo supone compensación local, densidades constantes y ausencia de soporte flexural apreciable. En el caso límite $\rho_m=\rho_c$, sustituir manto por corteza deja de compensar el relieve. El [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Modelo de Pratt|modelo de Pratt]] representa otra forma de compensación.[^gravedad]

## 📚 Fuentes

[^mit]: MIT, [*Isostasy*, guía de laboratorio](https://web.mit.edu/12.001/Archive2010/Lab%205/Lab5c_isostasy_handout.pdf#page=3), deducción de la raíz.
[^dggv]: DGGV, [*Isostasy*](https://www.dggv.de/en/portfolio/2-1-isostasy/), comparación de la litosfera continental y oceánica.
[^gravedad]: [*Topography, the geoid, and compensation mechanisms for the southern Rocky Mountains*](https://agupubs.onlinelibrary.wiley.com/doi/full/10.1029/2010GC003459), modelos de compensación y límites de la interpretación.
