---
title: Balance radiativo y atmósfera
aliases:
  - Balanço radiativo
asignatura: Terra, Ambiente e Clima
rama:
  - Física atmosférica
  - Climatología
tipo:
  - teoría
  - modelo
nivel: universitario-introductorio
estado: borrador
capa: curricular
requiere:
  - "[[Física/Grado/1º/Terra, Ambiente e Clima/01 Sistema climático y registro del clima/01 Sistema climático y registro del clima|Sistema climático y registro del clima]]"
fsrs_goal: Derivar la temperatura efectiva desde la geometría y el balance planetario, reconstruir los flujos de una o dos capas atmosféricas e interpretar cómo gases, nubes y aerosoles modifican el presupuesto de energía.
tags:
  - fisica
  - clima
  - radiacion
  - atmosfera
  - fcul
  - curricular
---

# Balance radiativo y atmósfera

Si medimos la radiación que la Tierra emite al espacio y buscamos la temperatura a la que un cuerpo negro emitiría la misma potencia por metro cuadrado, salen unos $255\ \mathrm K$, es decir, unos $-18\ ^\circ\mathrm C$. La media junto a la superficie se acerca a $288\ \mathrm K$. Son dos medidas relacionadas con el mismo planeta, tomadas en dos sitios distintos del balance. Para entender los 33 grados que las separan hay que averiguar qué parte de la radiación que sale del suelo llega al espacio y qué parte queda absorbida por el aire que atraviesa.[^planetas][^espectro-atm]

La [[Física/Grado/1º/Terra, Ambiente e Clima/02 Ejercicios resueltos — Balance radiativo y atmósfera|nota de ejercicios de la Série 2]] desarrolla los cálculos del capítulo.

## La atmósfera: capas y composición

### Perfil vertical de temperatura

La curva amarilla de la figura 2.1 sigue la temperatura desde el suelo. Al principio se mueve hacia la izquierda, hacia valores más bajos. En torno a la tropopausa se aplana y, unos kilómetros más arriba, gira hacia la derecha. Si siguiéramos subiendo, encontraríamos otros dos cambios. Los nombres de las capas corresponden a esos tramos y las *pausas* señalan dónde cambia la tendencia.[^perfil]

![Perfil vertical de temperatura con la curva amarilla y las distintas capas atmosféricas](assets/tac02-fig-2-01-perfil.png)

*Figura 2.1. Temperatura en °C y altitud en km. Las dos escalas cambian de paso dentro de la figura. El pie de Trigo describe un perfil tropical y el texto introductorio habla de latitudes medias. Las altitudes se leen como orientativas.*[^perfil]

Cerca del suelo, la temperatura del esquema ronda los $290\ \mathrm K$. La superficie absorbe energía solar y calienta el aire que tiene encima. En la **troposfera**, que reúne alrededor del 80 % de la masa atmosférica, la temperatura suele disminuir con la altura. El gradiente medio que usa Trigo es $-6{,}5\ \mathrm{K\,km^{-1}}$. La **tropopausa** aparece aproximadamente entre 10 y 20 km en el esquema y está más alta en los trópicos que en los polos.[^perfil]

En la **estratosfera** encontramos la primera inversión. El ozono absorbe radiación ultravioleta y calienta el aire en altura. Su concentración es elevada en torno a 20–30 km, y la temperatura vuelve a acercarse a $280\ \mathrm K$ en la **estratopausa**, hacia los 50 km. Después viene la **mesosfera**, donde la temperatura vuelve a bajar hasta unos $-90\ ^\circ\mathrm C$ cerca de la **mesopausa**. En la **termosfera**, por encima de unos 85–90 km, la absorción de radiación solar energética vuelve a elevar la temperatura. A más de 200 km puede superar $1000\ \mathrm K$. Hay tan pocas moléculas por unidad de volumen que esa temperatura puede coexistir con una densidad de energía térmica baja.[^perfil]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - estructura
---
> [!note] Pregunta
> ¿Cómo cambia el signo del gradiente de temperatura al subir por las cuatro capas térmicas?

===

> [!important] Respuesta
> La temperatura decrece en la troposfera, crece en la estratosfera, decrece en la mesosfera y vuelve a crecer en la termosfera. Las pausas marcan las transiciones.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - estructura
---
> [!note] Pregunta
> ¿Por qué sube la temperatura con la altitud en la estratosfera?

===

> [!important] Respuesta
> El ozono absorbe radiación ultravioleta y aporta energía al aire de esa capa.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - estructura
---
> [!note] Pregunta
> ¿Cómo puede estar la termosfera a más de 1000 K y tener poca energía térmica por unidad de volumen?

===

> [!important] Respuesta
> La temperatura se relaciona con la energía media por partícula. En la termosfera hay muy pocas partículas por unidad de volumen.
```

### Gases, vapor, nubes y partículas

Si mirásemos solo cuánto abunda cada gas, esperaríamos que el nitrógeno y el oxígeno decidieran casi todo lo que le ocurre a la radiación. Juntos forman cerca del 99 % del aire seco. Sin embargo, para seguir el infrarrojo terrestre hay que fijarse en gases mucho menos abundantes. El vapor de agua varía con la humedad y se concentra en la baja troposfera. El ozono abunda en la estratosfera y el $\mathrm{CO_2}$ está relativamente bien mezclado por debajo de la mesopausa. Las gotas, los cristales de hielo y el polvo introducen interacciones distintas de las de los gases.[^aire][^gases]

| Constituyente | Valor impreso en la columna «%» |
|---|---:|
| Nitrógeno, $\mathrm{N_2}$ | 78,084 |
| Oxígeno, $\mathrm{O_2}$ | 20,946 |
| Argón, $\mathrm{Ar}$ | 0,934 |
| Dióxido de carbono, $\mathrm{CO_2}$ | 0,041 |
| Neón, $\mathrm{Ne}$ | $1{,}8\times10^{-5}$ |
| Helio, $\mathrm{He}$ | $5{,}24\times10^{-6}$ |
| Metano, $\mathrm{CH_4}$ | $1{,}7\times10^{-7}$ |
| Kriptón, $\mathrm{Kr}$ | $1{,}13\times10^{-6}$ |
| Óxido nitroso, $\mathrm{N_2O}$ | $3\times10^{-7}$ |
| Xenón, $\mathrm{Xe}$ | $8{,}7\times10^{-8}$ |
| Monóxido de carbono, $\mathrm{CO}$ | $(5$–$20)\times10^{-8}$ |
| Sulfuro de carbonilo, $\mathrm{OCS}$ | $5\times10^{-10}$ |
| Ozono troposférico, $\mathrm{O_3}$ | $5\times10^{-8}$ a $4\times10^{-7}$ |
| Ozono estratosférico, $\mathrm{O_3}$ | $1\times10^{-7}$ a $6\times10^{-6}$ |

*Tabla 2.I. Composición del aire seco según Trigo. La columna de gases traza contiene inconsistencias de escala. Por ejemplo, el metano tabulado como porcentaje y los 1800 ppb que cita el propio texto difieren en tres órdenes de magnitud. La fórmula $\mathrm{N_2O}$ corresponde al óxido nitroso.*[^aire][^gases]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - estructura
---
> [!note] Pregunta
> ¿Dónde se concentra la mayor parte del vapor de agua atmosférico y dónde se concentra el ozono?

===

> [!important] Respuesta
> El vapor de agua predomina en la baja troposfera. La mayor parte del ozono está en la estratosfera.
```

## Radiación electromagnética y espectro

### Longitud de onda y energía

La luz visible ocupa solo un tramo del espectro. Una antena responde a ondas mucho más largas que las de la luz que alcanza el ojo. En el ultravioleta sucede lo contrario. La distancia entre dos crestas es la longitud de onda $\lambda$, y la frecuencia $\nu$ indica cuántas oscilaciones pasan por segundo. En el vacío, donde la velocidad de propagación es $c$, se cumple $c=\lambda\nu$. Al describir el intercambio de energía entre la radiación y una molécula conviene contar fotones. Cada uno lleva una energía $E_\gamma$ dada por la constante de Planck $h$ y su frecuencia.[^solar][^slides-rad]

$$
E_\gamma=h\nu=\frac{hc}{\lambda}.
$$

Con $\lambda$ en metros, $\nu$ en $\mathrm{Hz}$, $c$ en $\mathrm{m\,s^{-1}}$ y $h$ en $\mathrm{J\,s}$, el resultado queda en julios. Un fotón ultravioleta lleva más energía que uno infrarrojo. La potencia total de un haz depende también de cuántos fotones transporta. El Sol envía además partículas cargadas, el **viento solar**, que interaccionan sobre todo con las capas exteriores de las atmósferas planetarias.[^solar][^slides-rad]

![Espectro solar por encima de la atmósfera y curva de cuerpo negro a 5875 K](assets/tac02-fig-2-02-sol.png)

*Figura 2.2. Espectro solar en condiciones tranquilas, en trazo discontinuo, y espectro ideal a $5875\ \mathrm K$, en trazo continuo. Los ejes son logarítmicos. El parecido es mayor en el visible y el infrarrojo cercano, donde llega buena parte de la energía solar.*[^solar]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - espectro
---
> [!note] Pregunta
> ¿Qué ocurre con la energía de un fotón si su longitud de onda se reduce a la mitad?

===

> [!important] Respuesta
> Se duplica, porque $E_\gamma=hc/\lambda$.
```

### Cuerpo negro y leyes de radiación

En una forja, el hierro empieza a emitir en el infrarrojo antes de que veamos ponerse rojo el metal. Al calentarlo más aumenta toda la emisión y gana peso la parte visible del espectro. La figura 2.3 permite separar esos dos cambios. Si pasamos de la curva de 3000 K a la de 6000 K, el pico se mueve hacia la izquierda y el área bajo la curva crece. Una cosa es **dónde emite más** y otra **cuánto emite en total**.[^planck]

> [!definicion] Cuerpo negro
> Un **cuerpo negro** absorbe toda la radiación que incide sobre él. Su espectro de emisión térmica en equilibrio queda determinado por su temperatura. Dos cuerpos negros a la misma temperatura emiten el mismo espectro por unidad de área.[^planck]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - espectro
---
> [!note] Pregunta
> ¿Qué define a un cuerpo negro y de qué depende su espectro de emisión térmica?

===

> [!important] Respuesta
> Absorbe toda la radiación incidente. Su espectro de emisión por unidad de área depende de su temperatura absoluta.
```

![Curvas de emisión de un cuerpo negro a 3000, 4000, 5000 y 6000 K](assets/tac02-fig-2-03-planck.png)

*Figura 2.3. Emisión espectral por longitud de onda. Las curvas corresponden, de abajo arriba, a 3000, 4000, 5000 y 6000 K. Cada máximo queda más a la izquierda que el anterior.*[^planck]

La **ley de Planck** da la potencia $M_\lambda(T)$ que sale por unidad de superficie y por intervalo de longitud de onda, integrada sobre el hemisferio exterior. En la expresión, $T$ se mide en kelvin, $\lambda$ en metros, y $k_{\mathrm B}$ es la constante de Boltzmann en $\mathrm{J\,K^{-1}}$.[^planck][^openstax]

$$
M_\lambda(T)=\frac{2\pi h c^2}{\lambda^5}
\frac{1}{\exp\!\left(\frac{hc}{\lambda k_{\mathrm B}T}\right)-1}.
\tag{2.1}
$$

El exponente es adimensional y $M_\lambda$ se expresa en $\mathrm{W\,m^{-2}\,m^{-1}}$. Para usar en esta ecuación un valor leído en el eje de la figura hay que convertir $1\ \mu\mathrm m=10^{-6}\ \mathrm m$. La ecuación impresa en el PDF mezcla la unidad del eje con constantes expresadas en SI.[^planck]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - espectro
---
> [!note] Pregunta
> ¿Qué representa el área bajo una curva de Planck $M_\lambda(T)$?

===

> [!important] Respuesta
> La potencia térmica total emitida por unidad de superficie, integrada sobre todas las longitudes de onda, en $\mathrm{W\,m^{-2}}$.
```

Al sumar la emisión en todas las longitudes de onda obtenemos el flujo emitido $F$, en $\mathrm{W\,m^{-2}}$. Esta es la **ley de Stefan–Boltzmann**, con $\sigma=5{,}67\times10^{-8}\ \mathrm{W\,m^{-2}\,K^{-4}}$.[^planck]

$$
F=\sigma T^4.
\tag{2.2}
$$

Duplicar $T$ multiplica $F$ por $2^4=16$. Para localizar el máximo de la curva usamos la **ley del desplazamiento de Wien**, que se refiere al espectro por unidad de longitud de onda.[^planck]

$$
\lambda_{\max}T=b_{\mathrm W},\qquad
b_{\mathrm W}\simeq2897\ \mu\mathrm{m\,K}.
\tag{2.3}
$$

Con $5800\ \mathrm K$ para el Sol, el máximo cae cerca de $0{,}50\ \mu\mathrm m$, en el visible. Un cuerpo negro a $290\ \mathrm K$ alcanza su máximo en torno a $10\ \mu\mathrm m$, en el infrarrojo térmico. La figura comparativa ayuda a ver la separación. Esa distancia entre los dos picos permite tratar la luz que entra como **onda corta** y la emisión terrestre como **onda larga**. Las bandas se solapan un poco. Las proporciones 9 % ultravioleta, 49 % visible y 42 % infrarrojo pertenecen a los intervalos elegidos en la diapositiva 7.[^slides-rad]

![Máximos de los espectros solar y terrestre en el visible y el infrarrojo](assets/tac02-slide-07-onda-corta-larga.png)

*Diapositiva 7. El máximo solar queda alrededor de $0{,}5\ \mu\mathrm m$ y el terrestre alrededor de $10\ \mu\mathrm m$. Las alturas de los picos se representan con escalas distintas.*[^slides-rad]

El Sol se aproxima a una curva de Planck en la zona donde más irradia, porque esa radiación procede sobre todo de la **fotosfera**. La cromosfera y la corona contribuyen más en los extremos del espectro, donde la emisión se aparta de la curva ajustada y puede variar más. Eso importa, por ejemplo, para la absorción de radiación ultravioleta extrema y rayos X en la alta atmósfera.[^solar]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - espectro
---
> [!note] Pregunta
> En el modelo de cuerpo negro, ¿por cuánto se multiplica el flujo emitido si la temperatura pasa de 3000 a 6000 K?

===

> [!important] Respuesta
> Por 16. Al usar temperaturas absolutas, $(6000/3000)^4=2^4$.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - espectro
---
> [!note] Pregunta
> ¿Cómo estimas la longitud de onda del máximo para un cuerpo negro a 5800 K?

===

> [!important] Respuesta
> Aplicas Wien a la curva por longitud de onda. $\lambda_{\max}=2897/5800\simeq0{,}50\ \mu\mathrm m$, en el visible.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - espectro
---
> [!note] Pregunta
> ¿Por qué el máximo del espectro térmico terrestre cae a longitudes de onda mayores que el solar?

===

> [!important] Respuesta
> La Tierra está a una temperatura mucho menor. Por Wien, $\lambda_{\max}\propto 1/T$.
```

## Del Sol a la temperatura efectiva

### Luminosidad solar y distancia

Imaginemos dos esferas centradas en el Sol. Por la más pequeña pasa prácticamente la misma potencia total que por la grande. En la grande esa potencia queda repartida en una superficie mayor. Si duplicamos el radio de la esfera, cada metro cuadrado recibe la cuarta parte. Así se llega a la ley del inverso del cuadrado a partir de la geometría, sin tener que atribuir ninguna pérdida al trayecto.[^geometria]

![Esferas concéntricas que muestran cómo se reparte la potencia solar con la distancia](assets/tac02-slide-08-distancia.png)

*Diapositiva 8. La misma potencia atraviesa esferas de áreas $4\pi d^2$. La irradiancia disminuye al aumentar la distancia al Sol.*[^geometria]

La **luminosidad solar** $L_\odot$ es la potencia total emitida. Con un radio solar $R_\odot\simeq6{,}96\times10^8\ \mathrm m$ y una temperatura $T_\odot\simeq5800\ \mathrm K$ se obtiene $L_\odot\simeq4\pi R_\odot^2\sigma T_\odot^4\simeq3{,}9\times10^{26}\ \mathrm W$. A una distancia $d$, la irradiancia que recibiría una placa perpendicular a los rayos es $S_d$. La superficie de la esfera sobre la que se reparte la potencia es $4\pi d^2$.[^geometria][^serie]

$$
S_d=\frac{L_\odot}{4\pi d^2}
\qquad [S_d]=\mathrm{W\,m^{-2}}.
$$

Para la Tierra, $S_0$ designa el valor a una unidad astronómica. La Série usa $d=1{,}50\times 10^{11}\ \mathrm m$ y $L_\odot=3{,}9\times10^{26}\ \mathrm W$, con los que salen $1379\ \mathrm{W\,m^{-2}}$. La diapositiva 8 también registra $1367$ y $1361\ \mathrm{W\,m^{-2}}$. El último corresponde a la referencia de NASA/SORCE. Si el enunciado aporta constantes, el cálculo se hace con esas constantes.[^geometria][^serie][^tsi]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> ¿Qué relación hay entre la luminosidad del Sol y la irradiancia a una distancia $d$?

===

> [!important] Respuesta
> La luminosidad $L_\odot$ es una potencia en W. La irradiancia perpendicular $S_d=L_\odot/(4\pi d^2)$ es potencia por unidad de área, en $\mathrm{W\,m^{-2}}$.
```

### Albedo y geometría del planeta

En el borde iluminado de la Tierra los rayos llegan casi rasantes. Una misma extensión de suelo intercepta allí menos luz que cerca del punto donde el Sol está en el cenit. Para calcular la potencia total interceptada basta mirar el planeta desde el Sol. Su proyección presenta un disco de área $\pi R^2$, donde $R$ es el radio planetario. Llamemos $P_{\rm int}$ a la potencia interceptada y $P_{\rm abs}$ a la absorbida, ambas en vatios. El [[Física/Grado/1º/Terra, Ambiente e Clima/01 Sistema climático y registro del clima/wiki/Albedo|albedo planetario]] $\alpha_p$ es la fracción de la potencia solar interceptada que vuelve al espacio por reflexión y dispersión.[^geometria]

![Planeta iluminado por rayos solares casi paralelos y emisión térmica en toda su superficie](assets/tac02-slide-11-balance-planeta.png)

*Diapositiva 11. El planeta intercepta radiación solar por su sección y emite radiación infrarroja por toda su superficie. Las flechas que vuelven al espacio del lado iluminado representan la fracción reflejada.*[^geometria]

$$
P_{\rm int}=\pi R^2S_d
\tag{2.4}
$$
$$
P_{\rm abs}=\pi R^2S_d(1-\alpha_p).
\tag{2.5}
$$

Para hacer un balance por metro cuadrado de superficie planetaria dividimos $P_{\rm abs}$ por $4\pi R^2$. El resultado
$$
Q=\frac{S_d(1-\alpha_p)}4
$$
es la energía solar absorbida por unidad de tiempo y área, promediada sobre todo el planeta. Antes de descontar el albedo, el promedio incidente es $S_d/4$. En la Tierra vale cerca de $340\ \mathrm{W\,m^{-2}}$. El $1/4$ es el cociente entre el área del disco y la de la esfera.[^geometria][^tsi]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
---
> [!note] Pregunta
> ¿Por qué aparece $S/4$ en el balance solar medio de una Tierra esférica?
===
> [!important] Respuesta
> La Tierra intercepta luz en un disco de área $\pi R^2$ y se promedia sobre una esfera de área $4\pi R^2$.
```

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> En el balance de un planeta con albedo $\alpha_p$, ¿qué fracción de la potencia solar interceptada se absorbe?

===

> [!important] Respuesta
> La fracción $1-\alpha_p$. La potencia absorbida es $\pi R^2S_d(1-\alpha_p)$.
```

### Temperatura efectiva

Desde el exterior, el planeta pierde potencia térmica por toda su superficie. Si describimos esa emisión mediante el flujo de un cuerpo negro a una sola temperatura $T_e$, podemos escribir la potencia infrarroja saliente como $P_{\rm IR}=4\pi R^2\sigma T_e^4$. En equilibrio radiativo igualamos ese término con la potencia solar absorbida. Aquí entran las tres hipótesis del ejercicio 2. La radiación solar llega en rayos prácticamente paralelos. El albedo global y una temperatura equivalente de cuerpo negro resumen la absorción y la emisión. Y tomamos un estado estacionario sin un aporte interno apreciable frente al solar.[^planetas][^serie]

$$
P_{\rm IR}=4\pi R^2\sigma T_e^4.
\tag{2.6}
$$
$$
\underbrace{\pi R^2S_d(1-\alpha_p)}_{\text{potencia absorbida}}
=\underbrace{4\pi R^2\sigma T_e^4}_{\text{potencia emitida}}
\quad\Longrightarrow\quad
T_e=\left[\frac{S_d(1-\alpha_p)}{4\sigma}\right]^{1/4}.
\tag{2.7}
$$

> [!definicion] Temperatura efectiva
> $T_e$ es la temperatura del cuerpo negro que emitiría el mismo flujo térmico medio por unidad de área que el planeta al espacio. En el modelo en equilibrio ese flujo es $Q$. Para calcularla a partir de la emisión se usa $\sigma T_e^4=F_{\rm IR,TOA}$, donde TOA designa el tope de la atmósfera.[^planetas]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> ¿Qué mide la temperatura efectiva $T_e$ de un planeta?

===

> [!important] Respuesta
> La temperatura del cuerpo negro que igualaría el flujo infrarrojo medio observado desde el espacio. Se obtiene de $\sigma T_e^4=F_{\rm IR,TOA}$.
```

El radio desaparece porque las dos potencias son proporcionales a $R^2$. Con albedo y luminosidad fijos, $S_d\propto d^{-2}$ y $T_e\propto d^{-1/2}$. La diferencia de distancia cuenta antes de tomar la raíz cuarta, que modera su efecto en temperatura.[^geometria][^planetas]

![Flujo emitido según Stefan–Boltzmann y temperaturas efectivas de los planetas](assets/tac02-fig-2-04-planetas.png)

*Figura 2.4. Flujo de cuerpo negro en función de la temperatura. Los marcadores sitúan las temperaturas efectivas tabuladas en el material docente.*[^planetas]

| Cuerpo | Distancia al Sol ($10^6$ km) | Flujo solar ($\mathrm{kW\,m^{-2}}$) | Albedo | $T_e$ (K) |
|---|---:|---:|---:|---:|
| Mercurio | 58 | 9,2 | 0,06 | 442 |
| Venus | 108 | 2,6 | 0,71 | 244 |
| Tierra | 150 | 1,38 | 0,33 | 255 |
| Marte | 228 | 0,60 | 0,17 | 216 |
| Júpiter | 778 | 0,049 | 0,73 | 87 |
| Saturno | 1430 | 0,015 | 0,76 | 63 |
| Urano | 2870 | 0,0037 | 0,93 | 33 |
| Neptuno | 4500 | 0,0015 | 0,84 | 32 |
| Plutón | 5900 | 0,00089 | 0,14 | 43 |

*Tabla 2.2. Valores tabulados por Trigo. Plutón se incluye como planeta enano. Se conservan las cifras de la tabla, que usan otros albedos que la Série 2. Al sustituir $1{,}38\ \mathrm{kW\,m^{-2}}$ y $0{,}33$ para la Tierra se obtienen unos $253\ \mathrm K$. La combinación $1361\ \mathrm{W\,m^{-2}}$ y $0{,}30$ sí da aproximadamente $255\ \mathrm K$.*[^planetas][^serie][^tsi]

Mercurio absorbe una fracción grande de la intensa radiación que recibe. Venus recibe más radiación que la Tierra, pero sus nubes devuelven al espacio una fracción mucho mayor. Así se entiende que Venus y la Tierra tengan temperaturas efectivas parecidas y que, al mismo tiempo, Venus ronde $730\ \mathrm K$ junto al suelo. Marte, con una atmósfera mucho más tenue, presenta una diferencia pequeña entre las dos temperaturas. Júpiter es un buen límite para el modelo de la ecuación (2.7), porque su calor interno contribuye a la emisión observada. En la diapositiva 13 se extiende la comparación a los planetas de TRAPPIST-1, donde también importan las propiedades de la estrella y de cada atmósfera.[^planetas][^slides-planetas][^serie][^jupiter]

![Perfiles verticales de temperatura de Marte, la Tierra y Venus](assets/tac02-slide-39-perfiles-planetas.png)

*Diapositiva 39. La comparación separa temperaturas superficiales y efectivas y muestra que su diferencia es especialmente grande en Venus.*[^capas-slides]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> Al obtener $T_e$, ¿por qué desaparece el radio del planeta?

===

> [!important] Respuesta
> La potencia solar interceptada y la potencia infrarroja emitida son proporcionales a $R^2$. El factor geométrico que queda es $\pi R^2/(4\pi R^2)=1/4$.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> ¿Cómo puede Venus tener una temperatura efectiva parecida a la terrestre y una superficie mucho más caliente?

===

> [!important] Respuesta
> Venus refleja mucha más radiación solar, por lo que su flujo solar absorbido por unidad de superficie es comparable al terrestre. Su atmósfera produce una diferencia mucho mayor entre la temperatura de emisión efectiva y la del suelo.
```

#### Vídeo de estudio · Del espectro al balance planetario

- [Why does the Sun Matter for Earth’s Energy Budget?](https://www.youtube.com/watch?v=82jE-yvB8xU), NASA Goddard. Distingue la irradiancia solar total de su reparto por longitudes de onda.[^video-sol]

## Absorción espectral y efecto invernadero

### La ventana atmosférica

Si aplicamos la ley de Wien a los $255\ \mathrm K$ de la Tierra, encontramos
$$
\lambda_{\max}=\frac{2897\ \mu\mathrm{m\,K}}{255\ \mathrm K}
\simeq11{,}4\ \mu\mathrm m.
\tag{2.8}
$$
Ese número permite leer la figura 2.5. Arriba, las curvas indican dónde se concentra la energía solar y dónde se concentra la terrestre. Justo debajo se ve qué fracción se pierde del haz por absorción o dispersión. Los paneles inferiores permiten reconocer qué gases explican cada banda.[^espectro-atm]

![Espectros solar y terrestre, absorción y dispersión total y contribución de los principales gases](assets/tac02-fig-2-05-absorcion.png)

*Figura 2.5. El eje horizontal indica longitud de onda. En la banda térmica destaca una región de transmisión relativamente alta, con absorción parcial de vapor de agua y una banda de ozono cerca de $9{,}6\ \mu\mathrm m$.*[^espectro-atm][^nasa-budget]

Una parte grande de la luz visible atraviesa el aire despejado. En el infrarrojo térmico, en cambio, las bandas absorbentes se suceden. Entre ellas queda una **ventana atmosférica** que permite que parte del infrarrojo superficial escape directamente al espacio. El capítulo la sitúa aproximadamente entre 8 y $15\ \mu\mathrm m$, una banda amplia en torno al máximo terrestre. En una lectura más estrecha suele destacarse 8–$12\ \mu\mathrm m$. La apertura efectiva cambia con el vapor de agua, el ozono y la presencia de nubes.[^espectro-atm][^nasa-budget]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Qué permite la ventana atmosférica en el infrarrojo térmico?

===

> [!important] Respuesta
> Que parte de la emisión de la superficie llegue directamente al espacio por una región de transmisión relativamente alta en cielo despejado. Su transmisión depende de la longitud de onda, la humedad y las nubes.
```

### Gases de efecto invernadero y nubes

Una molécula absorbe con eficacia un fotón cuando su energía $h\nu$ coincide con una transición permitida entre estados. En el infrarrojo térmico interesan especialmente las **vibraciones y rotaciones** que cambian el momento dipolar eléctrico de la molécula, es decir, la separación efectiva entre sus cargas. El $\mathrm{CO_2}$ es lineal y simétrico en reposo. Al flexionarse, sus átomos de oxígeno se apartan de esa línea y el dipolo cambia. Esta vibración se acopla a la radiación cerca de $15\ \mu\mathrm m$. El agua presenta, entre otras, una banda de flexión alrededor de $6{,}3\ \mu\mathrm m$. Las vibraciones ordinarias del $\mathrm{N_2}$ y el $\mathrm{O_2}$ mantienen la simetría y el argón es monoatómico. Por eso sus aportes a la absorción del infrarrojo terrestre son pequeños, aunque dominen la composición del aire.[^gases][^moleculas]

![Modo de flexión de la molécula de dióxido de carbono en la banda de 15 micrómetros](assets/tac02-fig-2-07-flexion-co2.png)

*Figura 2.7. En el modo de flexión cambia el momento dipolar de la molécula. La radiación acoplada a esa vibración cae cerca de $15\ \mu\mathrm m$.*[^gases]

![Vibraciones y rotación de una molécula de agua](assets/tac02-slide-16-agua-molecular.png)

*Diapositiva 16. Al vibrar o girar, la molécula de agua cambia la orientación o el valor de su dipolo, lo que permite transiciones en el infrarrojo.*[^moleculas]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Cómo puede el $\mathrm{CO_2}$ absorber infrarrojo si su molécula es simétrica en reposo?

===

> [!important] Respuesta
> La flexión altera la distribución de carga y hace variar el momento dipolar eléctrico. Esa transición absorbe en torno a $15\ \mu\mathrm m$.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Por qué $\mathrm{N_2}$ y $\mathrm{O_2}$ apenas contribuyen al efecto invernadero?

===

> [!important] Respuesta
> Son moléculas diatómicas homonucleares. Sus vibraciones ordinarias conservan la simetría y no producen un dipolo eléctrico variable que se acople eficazmente al infrarrojo térmico.
```

Al absorber infrarrojo, el aire puede redistribuir esa energía mediante colisiones. También emite infrarrojo de acuerdo con su temperatura y con sus propiedades de emisión. Parte de esa radiación va hacia arriba y parte hacia la superficie. Si aumenta la opacidad en una banda, lo que el espacio recibe en ella suele proceder de niveles más altos. En la troposfera esos niveles suelen ser más fríos y emiten menos. Con la misma entrada de energía solar queda un desequilibrio hasta que el sistema se reajusta. Ahí está el mecanismo radiativo del **efecto invernadero**. El vidrio de una estufa hortícola actúa, en buena medida, limitando la circulación del aire.[^espectro-atm][^moleculas][^nasa-budget]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> Si aumenta la opacidad infrarroja troposférica y el perfil térmico aún no ha cambiado, ¿qué sucede con la emisión al espacio en esa banda?

===

> [!important] Respuesta
> Proviene de niveles más altos y, en una troposfera que se enfría con la altura, más fríos. Por eso disminuye inicialmente.
```

| Gas | De dónde viene y cómo se retira | Qué conviene retener |
|---|---|---|
| $\mathrm{CO_2}$ | Volcanes, respiración y suelos, con un aumento antropogénico por combustibles fósiles y cambios de uso del suelo. Océanos y biosfera absorben una parte. | La perturbación tiene varias escalas de ajuste, desde décadas hasta milenios. El valor de 400 ppm que cita el apunte corresponde al entorno de 2014. |
| $\mathrm{CH_4}$ | Humedales, arrozales, ganadería y fugas de combustibles fósiles. El principal sumidero atmosférico es la reacción con $\mathrm{OH}$. | Su vida atmosférica es del orden de una década. El efecto comparado de una emisión de metano depende del horizonte temporal elegido. |
| CFC | Compuestos de origen industrial usados, por ejemplo, en refrigeración y propelentes. En la estratosfera se fotodisocian y pueden liberar cloro. | El tiempo de vida depende del compuesto y puede ser de décadas. El tetracloruro de carbono también es un halocarbono, aunque su fórmula $\mathrm{CCl_4}$ carece de flúor. |
| $\mathrm{N_2O}$ | Procesos microbianos del suelo y los océanos. El uso de fertilizantes nitrogenados aumenta las emisiones. Se elimina sobre todo en la estratosfera. | Persiste del orden de un siglo. En la tabla 2.I se reconoce por la fórmula, que corresponde al óxido nitroso. |
| $\mathrm{O_3}$ | En la estratosfera se forma a partir del oxígeno por acción de radiación ultravioleta. En la troposfera se produce fotoquímicamente a partir de precursores. | En la estratosfera absorbe UV. Cerca del suelo es además un contaminante. También absorbe infrarrojo. |
| $\mathrm{H_2O}$ | Entra por evaporación y sale mediante condensación y precipitación. Su tiempo de residencia medio es del orden de diez días. | Es el principal gas del efecto invernadero natural. Su distribución es muy variable y responde a la temperatura. |

*Fuentes, sumideros y escalas de tiempo de los gases descritos en el capítulo. Las cifras de concentración de los apuntes son históricas. Las contribuciones al efecto invernadero se solapan espectralmente y dependen de cómo se haga la atribución.*[^gases][^ar6-gases]

![Formación fotoquímica del ozono estratosférico a partir de oxígeno molecular](assets/tac02-fig-2-08-ozono.png)

*Figura 2.8. La radiación ultravioleta disocia $\mathrm O_2$ y deja oxígeno atómico. Un átomo $\mathrm O$ puede unirse a otra molécula de $\mathrm O_2$ para formar ozono. Un tercer cuerpo $M$ retira el exceso de energía.*[^gases]

Con las **nubes** hay que distinguir las dos bandas. Reflejan luz solar, lo que reduce la energía absorbida. Además, absorben infrarrojo de la superficie y emiten a su propia temperatura. Una nube alta y fría puede reducir apreciablemente el infrarrojo que llega al espacio. El resultado depende de su altura, espesor y propiedades ópticas.[^gases][^ar6]

Si el aire se calienta, aumenta la presión de vapor de saturación, de acuerdo con Clausius–Clapeyron. Si la humedad relativa cambia poco, aumenta también el vapor presente. Ese vapor adicional refuerza la absorción de infrarrojo. En esta cadena el aumento del vapor es una **retroalimentación positiva** que amplifica un calentamiento previo.[^gases][^ar6]

![Cadena de retroalimentación entre temperatura, evaporación, vapor y efecto invernadero](assets/tac02-slide-26-feedback-vapor.png)

*Diapositiva 26. La temperatura y el vapor de agua se refuerzan mutuamente. La perturbación inicial aparece fuera del bucle.*[^moleculas]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Cómo afecta una nube al balance en onda corta y en onda larga?

===

> [!important] Respuesta
> Refleja parte de la radiación solar y también absorbe y emite infrarrojo. El balance entre ambos efectos depende de su altura, espesor y propiedades ópticas.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Por qué el aumento del vapor de agua tras un calentamiento es una retroalimentación positiva?

===

> [!important] Respuesta
> El calentamiento eleva la presión de vapor de saturación. Si la humedad relativa cambia poco, aumenta el vapor, que intensifica la absorción de infrarrojo y amplifica el calentamiento.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Qué diferencia hay entre el ajuste atmosférico del $\mathrm{CO_2}$ y el del $\mathrm{CH_4}$?

===

> [!important] Respuesta
> El exceso de $\mathrm{CO_2}$ se intercambia con varios reservorios en escalas diversas y una parte persiste durante mucho tiempo. La eliminación de $\mathrm{CH_4}$ por $\mathrm{OH}$ le da una vida del orden de una década.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - invernadero
---
> [!note] Pregunta
> ¿Qué paso permite formar ozono estratosférico a partir de $\mathrm O_2$?

===

> [!important] Respuesta
> La radiación UV disocia $\mathrm O_2$. Luego $\mathrm O+\mathrm O_2+M\to\mathrm O_3+M$, donde $M$ retira el exceso de energía.
```

### Forzamiento radiativo

En el tope de la atmósfera, el flujo neto entrante se obtiene restando al solar absorbido el infrarrojo que sale. Un **forzamiento radiativo** cuantifica cuánto cambia ese flujo neto por una perturbación, con una convención que fija qué ajustes se cuentan. Se mide en $\mathrm{W\,m^{-2}}$. Si al aumentar un gas de efecto invernadero inicialmente sale menos infrarrojo, el flujo neto gana un término positivo. Durante el reajuste, el calentamiento eleva la emisión y tiende a cerrar el desequilibrio. Se llama **forzamiento radiativo efectivo** al que incluye los ajustes rápidos y separa el efecto del cambio en la temperatura superficial global.[^forzamiento][^ar6]

![Barras históricas de forzamiento por agente y evolución del forzamiento de gases desde 1980](assets/tac02-fig-2-09-forzamiento.png)

*Figura 2.9. A la izquierda, componentes positivos y negativos con sus barras de incertidumbre. A la derecha, evolución del forzamiento de gases bien mezclados desde 1980 en el conjunto histórico del material.*[^forzamiento]

![Forzamiento efectivo y contribuciones a la temperatura por componentes de emisión en AR6](assets/tac02-slide-23-ar6.png)

*Diapositiva 23. Comparación de cambios entre 1750 y 2019. El panel izquierdo está en $\mathrm{W\,m^{-2}}$ y el derecho en °C. Las barras expresan magnitudes físicas distintas. Las diapositivas 19–24 reúnen evaluaciones de 2001, 2007, 2014 y 2021 con métodos y periodos propios.*[^forzamiento][^ar6-ts]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> ¿Qué significa un forzamiento radiativo positivo con la convención de flujo neto hacia la Tierra?

===

> [!important] Respuesta
> La perturbación aumenta la energía neta recibida por unidad de área en el tope de la atmósfera antes de la respuesta térmica global. Por ejemplo, puede reducir el infrarrojo saliente.
```

## El presupuesto energético de la Tierra

### Un ejemplo con cien unidades

En la figura 2.6 entran cien unidades de radiación solar. En el lado izquierdo, 33 vuelven al espacio, 22 quedan absorbidas en la atmósfera y 45 llegan a la superficie y se absorben allí. En el lado derecho aparecen los intercambios infrarrojos. Para que las cuentas salgan hay que decidir dónde trazamos el límite. Desde el espacio vemos los flujos que cruzan el tope. Junto al suelo contamos también los que circulan entre la superficie y el aire.[^presupuesto]

![Presupuesto de cien unidades de radiación solar y flujos infrarrojos y no radiativos](assets/tac02-fig-2-06-presupuesto.png)

*Figura 2.6. Presupuesto medio anual de Trigo normalizado a 100 unidades solares incidentes. Las flechas de ida y vuelta entre suelo y atmósfera se cuentan al estudiar cada componente. La flecha de convección y evaporación reúne 30 unidades.*[^presupuesto]

| Región | Entradas | Salidas en el esquema |
|---|---|---|
| Planeta entero | 100 de onda corta | 33 reflejadas y 67 de infrarrojo |
| Superficie | 45 de onda corta absorbida y 98 de infrarrojo atmosférico | 113 de infrarrojo y 30 de calor latente y sensible |
| Atmósfera | 22 de onda corta, 113 de infrarrojo superficial y 30 de calor no radiativo | 98 de infrarrojo hacia abajo y 67 hacia el espacio |

En el tope, $100-33-67=0$. En el suelo, $45+98-113=30$. La superficie pierde esas 30 unidades por dos vías. En el **flujo de calor latente**, el agua necesita energía para evaporarse y se la lleva del suelo o del océano. En el **flujo de calor sensible**, se transfiere energía por la diferencia de temperatura entre la superficie y el aire, sobre todo mediante la mezcla turbulenta. El balance planetario puede cerrarse por radiación aunque el de la superficie necesite transporte de calor. La cifra $113>100$ es un flujo bruto interno. La atmósfera aporta 98 unidades a ese mismo presupuesto superficial.[^presupuesto][^nasa-budget]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> En el presupuesto de 100 unidades, ¿por qué la superficie puede emitir 113 unidades infrarrojas?

===

> [!important] Respuesta
> La superficie recibe 45 de onda corta absorbida y 98 de infrarrojo atmosférico. Parte de la energía se intercambia internamente entre superficie y atmósfera. Al espacio salen 67 unidades térmicas en el esquema.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> ¿Qué cierra el excedente radiativo de 30 unidades en la superficie?

===

> [!important] Respuesta
> Los flujos no radiativos de calor latente y sensible. El excedente se obtiene de $45+98-113=30$.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - balance
---
> [!note] Pregunta
> ¿Qué diferencia hay entre calor sensible y latente en el presupuesto superficial?

===

> [!important] Respuesta
> El sensible se transfiere asociado a una diferencia de temperatura. El latente va ligado a un cambio de fase, como la energía que retira la evaporación del agua.
```

#### Vídeo de estudio · Presupuesto y forzamiento

- [Earth’s Energy Budget Model](https://www.youtube.com/watch?v=aH98YVwvrl0), My NASA Data. Sigue las flechas de entrada y salida en el límite del planeta y compáralas con las flechas internas de la figura 2.6.[^video-balance]

## Modelos radiativos de capas atmosféricas

En un modelo de capas conviene dibujar primero lo que vería un observador desde el espacio. Esa salida determina $T_e$. Después bajamos por el esquema y completamos las flechas que faltan hasta llegar al suelo. Tomamos una superficie negra en infrarrojo, capas isotermas, flujo solar absorbido $Q=S_d(1-\alpha_p)/4$ íntegramente en el suelo y equilibrio sin flujos de calor sensible o latente. El albedo se aplica antes de repartir los flujos. Cada cara de una capa emite hacia su propio hemisferio.[^capa-opaca][^capas-slides]

### Una capa completamente opaca al infrarrojo

La capa, a temperatura $T_a$, absorbe todo el infrarrojo que emite el suelo a $T_s$. Su emisividad infrarroja también vale uno, de modo que emite $\sigma T_a^4$ por arriba y la misma cantidad por abajo. Desde fuera del sistema solo se ve la cara superior de la capa. De ahí sale el primero de los balances.[^capa-opaca]

![Una capa opaca con flechas de radiación solar, emisión atmosférica y emisión superficial](assets/tac02-fig-2-10-opaca.png)

*Figura 2.10. La onda corta absorbida llega al suelo. En infrarrojo, la capa absorbe toda la emisión superficial y emite por las dos caras.*[^capa-opaca]

$$
Q=\sigma T_a^4=\sigma T_e^4
\quad\text{(tope)}.
\tag{2.9}
$$

Dentro de la capa, la emisión de las dos caras suma lo que recibe del suelo, $\sigma T_s^4=2\sigma T_a^4$.

En el suelo se suman $Q$ y la flecha que baja de la capa. Como ambos flujos valen $\sigma T_e^4$, la emisión superficial tiene que ser el doble de la que sale al espacio.[^capa-opaca]

$$
Q+\sigma T_a^4=\sigma T_s^4.
\tag{2.10}
$$
$$
T_a=T_e,\qquad T_s=2^{1/4}T_e.
\tag{2.11}
$$

Para la Tierra idealizada con $T_e\simeq255\ \mathrm K$, este esquema da $T_s\simeq303\ \mathrm K$. En el presupuesto anterior una parte de la luz solar se absorbía en el aire y el suelo perdía energía por evaporación y calor sensible. También vimos una ventana infrarroja que una capa totalmente opaca deja fuera. Cada uno de esos mecanismos ayuda a entender de dónde viene la diferencia con los $288\ \mathrm K$ observados.[^capa-opaca][^presupuesto]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿Qué ve el espacio en un modelo de una capa completamente opaca al infrarrojo?

===

> [!important] Respuesta
> Solo la radiación que emite hacia arriba la capa. Al imponer $\sigma T_a^4=Q=\sigma T_e^4$, resulta $T_a=T_e$.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿De dónde sale el $2^{1/4}$ en la temperatura del suelo de una capa opaca?

===

> [!important] Respuesta
> El suelo absorbe $Q$ del Sol y $Q$ de la emisión descendente de la capa. En equilibrio emite $2Q=2\sigma T_e^4$ y toma la raíz cuarta.
```

### Dos capas completamente opacas

Sea $A$ la capa superior y $B$ la capa inferior, como en la diapositiva 35. El espacio sigue recibiendo radiación de una sola cara, ahora la de $A$. Debajo, $A$ emite igual hacia arriba y hacia abajo. Para sostener esas dos flechas debe recibir $2Q$ desde $B$. El suelo recibe $Q$ del Sol y $2Q$ de $B$, así que emite $3Q$.[^capas-slides]

![Esquema de dos capas opacas con flujos Q, 2Q y 3Q entre el suelo, el aire y el espacio](assets/tac02-dos-capas.svg)

*Balance de dos capas. Las flechas naranjas representan onda corta absorbida y las rojas, infrarrojo. Cada flecha infrarroja termina en la primera capa opaca que encuentra, en el suelo o en el espacio.* [Dibujo editable](assets/tac02-dos-capas.excalidraw.md).[^capas-slides]

$$
\begin{aligned}
\text{Tope:}\qquad &Q=\sigma T_A^4.\\
\text{Capa }A:\qquad &\sigma T_B^4=2\sigma T_A^4.\\
\text{Capa }B:\qquad &\sigma T_s^4+\sigma T_A^4=2\sigma T_B^4.\\
\text{Suelo:}\qquad &Q+\sigma T_B^4=\sigma T_s^4.
\end{aligned}
$$

Lo que cambia es el flujo entre niveles. La salida al espacio sigue siendo $Q$. Las temperaturas son $T_A=T_e$, $T_B=2^{1/4}T_e$ y $T_s=3^{1/4}T_e$. Con $Q=238\ \mathrm{W\,m^{-2}}$ resultan, aproximadamente, 255 K, 303 K y 335 K. En la capa $B$ podemos comprobar el resultado sin recalcular ninguna temperatura. Entran $3Q$ desde abajo y $Q$ desde arriba. Salen $2Q$ por cada cara.[^capas-slides]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿Cómo puedes reconstruir los flujos de emisión de dos capas opacas a partir de $Q$?

===

> [!important] Respuesta
> Desde el espacio fijas $F_A=Q$. El balance de la capa superior exige $F_B=2Q$. El suelo recibe $Q+F_B$ y emite $3Q$. Cada flujo atmosférico se da por cara.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> En el modelo de dos capas completamente opacas, ¿cuáles son las temperaturas en términos de $T_e$?

===

> [!important] Respuesta
> De arriba abajo, $T_A=T_e$, $T_B=2^{1/4}T_e$ y $T_s=3^{1/4}T_e$.
```

### Una capa parcialmente opaca al infrarrojo

Podemos reabrir una salida directa desde el suelo permitiendo que una fracción de su infrarrojo atraviese la capa. Llamemos $a$ a la fracción absorbida, con $0<a\leq1$. La capa gris supone un $a$ constante en la banda térmica y no refleja infrarrojo. La transmisión vale $1-a$ y la emisividad térmica $\varepsilon=a$. Esa igualdad, en este modelo, expresa la ley de Kirchhoff. Una capa que absorbe solo una parte del infrarrojo también emite una fracción del flujo de un cuerpo negro a su temperatura.[^capa-parcial]

![Capa semitransparente que deja pasar parte de la emisión térmica del suelo](assets/tac02-fig-2-11-parcial.png)

*Figura 2.11. Por el tope salen dos flechas distintas. Una empieza en el suelo y atraviesa la capa. La otra sale de la cara superior de la capa.*[^capa-parcial]

$$
Q=(1-a)\sigma T_s^4+a\sigma T_a^4
\quad\text{(tope)}.
\tag{2.12}
$$

La capa absorbe $a\sigma T_s^4$ y emite $a\sigma T_a^4$ por cada cara. Por tanto, para $a>0$, el balance de la capa permite cancelar $a\sigma$ y da $T_s^4=2T_a^4$. En el suelo entran la onda corta absorbida y el infrarrojo descendente.[^capa-parcial]

$$
Q+a\sigma T_a^4=\sigma T_s^4
\quad\text{(suelo)}.
\tag{2.13}
$$

Si sustituimos $T_s^4=2T_a^4$ en el balance del suelo, queda $Q=(2-a)\sigma T_a^4$. Como $\sigma T_e^4=Q$, resulta
$$
T_a=\left(\frac{1}{2-a}\right)^{1/4}T_e,
\tag{2.14}
$$
$$
T_s=\left(\frac{2}{2-a}\right)^{1/4}T_e.
\tag{2.15}
$$

> [!attention] Qué ocurre en los extremos
> Con $a=1$ recuperamos la capa opaca. Con $a=0$ el suelo emite directamente al espacio y $T_s=T_e$. En ese punto el balance radiativo de la capa es $0=0$ y deja libre $T_a$. El valor límite de (2.14) al acercarse a cero describe capas con $a>0$ arbitrariamente pequeño.[^capa-parcial]

Con $Q=238\ \mathrm{W\,m^{-2}}$, pasar de $a=0{,}8$ a $a=0{,}9$ eleva $T_s$ de $289{,}2$ a $295{,}6\ \mathrm K$ con las constantes indicadas. Las diapositivas dan aproximadamente 290 y 296 K. En ambos casos la salida vuelve a ser $Q$ al finalizar el reajuste. Cambia la fracción que llega directamente del suelo y la que emite la capa.[^capa-parcial][^capas-slides][^serie]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿Qué dos flujos llegan al espacio si la capa absorbe una fracción $a$ del infrarrojo?

===

> [!important] Respuesta
> $(1-a)\sigma T_s^4$ sale directamente de la superficie y $a\sigma T_a^4$ lo emite hacia arriba la capa.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿Cuándo se puede cancelar $a$ en el balance de una capa gris y qué se obtiene?

===

> [!important] Respuesta
> Cuando $a>0$. De $a\sigma T_s^4=2a\sigma T_a^4$ se obtiene $T_s^4=2T_a^4$.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿Qué temperaturas fija el modelo si la capa tiene $a=0$?

===

> [!important] Respuesta
> Fija $T_s=T_e$. La capa desacoplada tiene balance $0=0$ y su $T_a$ queda indeterminada.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> Con $T_e$ fijo, ¿cómo cambia $T_s$ si aumenta $a$ en el modelo gris?

===

> [!important] Respuesta
> Aumenta porque $T_s=T_e[2/(2-a)]^{1/4}$. Tras el reajuste el flujo saliente en el tope vuelve a ser $\sigma T_e^4$.
```

### Reajuste después de una perturbación

Las diapositivas 33 y 34 añaden al esquema una pregunta temporal. Si una capa que absorbe infrarrojo se introduce de golpe sobre un planeta en equilibrio, el flujo saliente cae inicialmente. A la vez la emisión descendente aumenta lo que recibe el suelo. A medida que el sistema se calienta, crece la emisión térmica y se restablece el balance global. La curva de la diapositiva ilustra esa secuencia. El tiempo que tarda un planeta real depende de su capacidad de acumular calor, en especial la del océano.[^capas-slides][^nasa-budget]

![Curva de respuesta idealizada con caída inicial de la emisión y recuperación gradual](assets/tac02-slide-34-reajuste.png)

*Diapositiva 34. El flujo saliente cae en el instante de la perturbación y aumenta durante el reajuste. El eje temporal pertenece al ejemplo de la diapositiva.*[^capas-slides]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> ¿Por qué cae primero la emisión al espacio cuando se introduce una capa absorbente y luego aumenta?

===

> [!important] Respuesta
> Cambia primero qué región emite hacia el espacio. El desequilibrio calienta el sistema y la emisión crece hasta restablecer el balance en el nuevo equilibrio.
```

## Aerosoles y radiación

### Qué es un aerosol y de dónde procede

Cuando rompe una ola, entran gotas de agua salada en el aire. Si parte del agua se evapora quedan partículas de sal. Un viento fuerte puede levantar polvo del suelo por un proceso parecido en lo esencial. En ambos casos las partículas ya se incorporan como tales. Hay otra vía que empieza con un gas, como el dióxido de azufre, y requiere reacciones y crecimiento de partículas dentro de la atmósfera. La primera vía produce **aerosoles primarios** y la segunda, **secundarios**.[^aerosoles][^particulas]

> [!definicion] Aerosol
> Un **aerosol** es una suspensión de partículas sólidas o gotas líquidas en un gas. Para estudiar su efecto atmosférico importan su tamaño, composición, distribución vertical y tiempo de permanencia.[^aerosoles]

![Emisiones naturales de sal marina, polvo, aerosoles orgánicos y sulfatos](assets/tac02-slide-41-fuentes.png)

*Diapositiva 41. Algunas partículas se emiten directamente. Otras, como sulfatos o parte del aerosol orgánico, se forman a partir de precursores gaseosos.*[^aerosoles-slides]

| Grupo | Tamaño y estado orientativos en el curso | Ejemplos |
|---|---|---|
| Emisiones finas y humos | Sólidos. El curso cita $0{,}001$ a $1\ \mu\mathrm m$ para las emisiones finas y menos de $10\ \mu\mathrm m$ para humos. | Combustión incompleta de carbón, petróleo o gas. |
| Polvo | Sólidos, aproximadamente 1–$100\ \mu\mathrm m$. | Suelo, arena, polen, carbón y cemento. |
| Nieblas | Gotas líquidas de menos de $10\ \mu\mathrm m$ en la clasificación docente. | Gotas de agua que limitan la visibilidad. |
| Aerosol de salpicadura (*spray*) | Gotas líquidas por encima de $10\ \mu\mathrm m$ en el esquema. | Rotura de olas o pulverización mecánica. |

*Clasificación orientativa de Trigo por estado, tamaño y origen. Las categorías tienen zonas de solapamiento.*[^aerosoles]

Trigo destaca que el salitre y el polvo aportan grandes cantidades de masa, y cita una estimación histórica de aproximadamente tres cuartas partes de origen natural. Al leer un inventario conviene distinguir la **masa emitida por año** de la **cantidad suspendida**. Las partículas pueden permanecer tiempos muy distintos en el aire, de modo que la fuente con más masa emitida no tiene por qué dominar todas las observaciones o el efecto radiativo.[^aerosoles][^particulas]

| Grupo | Fracción o fuente | Emisión tabulada ($\mathrm{Tg\,año^{-1}}$) |
|---|---|---:|
| Aerosol marino | Total | 5900 |
| Aerosol marino | 0–$2\ \mu\mathrm m$ | 82,1 |
| Aerosol marino | 2–$20\ \mu\mathrm m$ | 2460 |
| Polvo del suelo | Menor de $1\ \mu\mathrm m$ | 250 |
| Polvo del suelo | 1–$10\ \mu\mathrm m$ | 1000 |
| Polvo del suelo | 0,2–$2\ \mu\mathrm m$ | 250 |
| Polvo del suelo | 2–$20\ \mu\mathrm m$ | 4875 |
| Carbono orgánico | Total | 69 |
| Carbono orgánico | Quema de biomasa | 54,3 |
| Carbono orgánico | Combustibles fósiles | 28,8 |
| Carbono orgánico | Oxidación de terpenos | 18,5 |
| Carbono elemental | Total | 12 |
| Carbono elemental | Quema de biomasa | 5,6 |
| Carbono elemental | Combustibles fósiles | 6,6 |
| Sulfato (como $\mathrm{H_2SO_4}$) | Total | 150 |
| Sulfato | Natural | 32 |
| Sulfato | Antropogénico | 111 |
| Nitrato | — | 11,3 |
| Amoníaco (rótulo del apunte) | — | 33,6 |

*Tabla 2.3. Inventario histórico reproducido por Trigo y atribuido a Raes et al. (2000), con $1\ \mathrm{Tg}=10^{12}\ \mathrm g$. Algunos tamaños de polvo se solapan y hay desajustes entre totales y subtotales, entre ellos el de carbono orgánico. La categoría de carbono elemental agrupa productos carbonosos de la combustión incompleta. La tabla sirve para comparar órdenes de magnitud, con cautela al sumar sus filas.*[^aerosoles]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué diferencia a un aerosol primario de uno secundario?

===

> [!important] Respuesta
> El primario se emite como partícula o gota. El secundario se forma en el aire a partir de precursores gaseosos, por reacciones, nucleación o crecimiento de partículas.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Por qué un inventario de emisiones en Tg por año no determina por sí solo cuántas partículas permanecen en el aire?

===

> [!important] Respuesta
> El inventario mide masa emitida por tiempo. La carga suspendida también depende del transporte y de la rapidez con que las partículas se eliminan.
```

#### Tiempo de residencia y transporte

El **tiempo de residencia** es la escala media durante la cual una partícula permanece suspendida antes de ser retirada. En una estimación estacionaria se puede dividir la masa suspendida por la tasa a la que se deposita. Para muchos aerosoles troposféricos son unos días o una semana. En ese intervalo las partículas pueden coagular, evaporarse, crecer por condensación o reaccionar dentro de una nube. La **deposición seca** incluye la sedimentación y la transferencia a superficies. La **húmeda** ocurre cuando la precipitación arrastra partículas dentro de una nube o las recoge al caer. A mayor altura, con menor frecuencia de lavado, algunas plumas recorren distancias mucho mayores. Los [[Física/Grado/1º/Terra, Ambiente e Clima/wiki/Aerosoles volcánicos estratosféricos|aerosoles volcánicos estratosféricos]] muestran ese extremo.[^aerosoles][^particulas]

![Espesor óptico de aerosoles a 550 nm y muestras regionales de contribuciones](assets/tac02-slide-44-modis.png)

*Diapositiva 44. Espesor óptico observado con MODIS a 550 nm. Es una medida adimensional de la atenuación óptica integrada en la columna, no un mapa directo de masa emitida. Los mapas de la diapositiva 45 comparan estaciones y años.*[^aerosoles-slides]

![Pluma de polvo transportada desde África occidental hacia el Atlántico, vista por satélite](assets/tac02-slide-46-pluma.png)

*Diapositiva 46. Observación satelital del transporte de polvo del 4 de marzo de 2004. La escena permite seguir la pluma lejos de la región donde se levantó.*[^aerosoles-slides]

Las diapositivas muestran además el cielo anaranjado de Londres en octubre de 2017, bajo una mezcla de polvo y humo transportada. El color de una escena puede motivar una hipótesis sobre el aerosol presente. Para identificarlo ayudan el contexto meteorológico, la observación por satélite y el espesor óptico.[^aerosoles-slides]

![Sol rojizo sobre Londres durante un episodio de polvo y humo transportados](assets/tac02-slide-47-londres.png)

*Diapositiva 47. Episodio de octubre de 2017. El cambio de color ilustra cuánto puede cambiar la luz que alcanza el observador al atravesar una columna cargada de partículas.*[^aerosoles-slides]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué mide el tiempo de residencia de un aerosol y cómo se estima en régimen estacionario?

===

> [!important] Respuesta
> La permanencia media antes de la retirada. Se estima dividiendo la masa suspendida por la tasa de retirada, con unidades de tiempo.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué distingue la deposición seca de la húmeda?

===

> [!important] Respuesta
> La seca transfiere partículas a superficies sin precipitación, por ejemplo por sedimentación. La húmeda las retira mediante gotas o cristales y precipitación.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué describe un mapa de espesor óptico de aerosol a 550 nm?

===

> [!important] Respuesta
> La atenuación óptica de la radiación a esa longitud de onda integrada en la columna. Es una magnitud adimensional.
```

### Tamaño de partícula y dispersión

Una parte de la luz que encuentra una partícula sigue hacia delante. Otra puede convertirse en energía interna por **absorción**, o cambiar de dirección por **dispersión**. En la dispersión elástica que interesa aquí, la frecuencia se conserva. Qué dirección gana más intensidad depende de lo grande que sea la partícula comparada con la onda que le llega.[^dispersion]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué ocurre con la energía de la luz cuando la interacción es dispersión elástica o cuando es absorción?

===

> [!important] Respuesta
> En la dispersión elástica la luz cambia de dirección y conserva su frecuencia. En la absorción la energía se transfiere al material.
```

El parámetro de tamaño $x$, llamado $\alpha$ en el PDF, compara la circunferencia de una esfera de radio $r$ con la longitud de onda $\lambda$. Si el ejercicio da un diámetro $D$, entonces $r=D/2$. Basta usar la misma unidad de longitud arriba y abajo.[^dispersion][^serie]

$$
x=\frac{2\pi r}{\lambda}=\frac{\pi D}{\lambda}.
\tag{2.16}
$$

![Regímenes de dispersión según la longitud de onda y el radio de las partículas](assets/tac02-fig-2-12-regimenes.png)

*Figura 2.12. Ambos ejes son logarítmicos. Las rectas oblicuas unen combinaciones de radio y longitud de onda con el mismo $x$. El gráfico de Trigo marca $x\gtrsim50$ como orientación para la aproximación de óptica geométrica.*[^dispersion]

| Régimen | Parámetro de tamaño | Cómo se reconoce |
|---|---|---|
| Rayleigh | $x\ll1$ | Las moléculas del aire dispersan con más eficacia las longitudes de onda cortas. |
| Mie | $x$ del orden de 1 y alrededores | Las partículas esféricas de tamaño comparable a $\lambda$ pueden dispersar preferentemente hacia delante. La selectividad espectral depende del tamaño y la composición. |
| Óptica geométrica | $x\gg1$ | En gotas grandes pueden distinguirse rayos, con reflexión y refracción. La difracción también contribuye cerca de la dirección de avance. |

*Regímenes del curso. La teoría de Mie para esferas es más general que el intervalo intermedio al que se da ese nombre en la clasificación.*[^dispersion]

![Patrones de dispersión para moléculas y esferas de distinto tamaño](assets/tac02-slide-53-mie.png)

*Diapositiva 53. El lóbulo hacia delante crece en los ejemplos de Mie. La flecha de entrada permite reconocer el sentido de propagación.*[^dispersion-slides]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Cómo calculas el parámetro de tamaño si te dan el diámetro, y qué unidades tiene?

===

> [!important] Respuesta
> Se usa $x=\pi D/\lambda$, equivalente a $2\pi r/\lambda$. $D$ y $\lambda$ deben expresarse en las mismas unidades. El cociente es adimensional.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué régimen esperas si el parámetro de tamaño $x$ es mucho menor que uno y cuál si es mucho mayor?

===

> [!important] Respuesta
> Con $x\ll1$ se aplica Rayleigh. Con $x\gg1$ se puede usar la aproximación de óptica geométrica. Cuando $x$ es del orden de uno se usa el cálculo de Mie para esferas.
```

En el régimen de **Rayleigh**, para la misma iluminación incidente y en condiciones comparables, la dispersión varía aproximadamente como $\lambda^{-4}$. Fuera de la dirección del Sol, parte de la luz que vemos ha sido desviada hacia nosotros. El azul se dispersa con más eficiencia. Por eso el cielo despejado tiene ese color. Al atardecer la luz directa recorre más aire, pierde una fracción mayor de las longitudes de onda cortas y llega enriquecida en rojos. En nubes, gotas del orden de 10–$20\ \mu\mathrm m$ dispersan el visible con poca selectividad. Una nube gruesa puede verse oscura desde abajo porque poca luz alcanza su base.[^dispersion][^rayleigh]

![Bandas del espectro visible con sus colores y longitudes de onda](assets/tac02-fig-2-13-visible.png)

*Figura 2.13. El azul del ejemplo de Trigo está cerca de 490 nm y el rojo cerca de 700 nm. El porcentaje de luz dispersada también depende de la iluminación y la geometría.*[^dispersion]

> [!attention] Cociente de Rayleigh en la diapositiva 52
> Para los valores que da el enunciado, $I_{490}/I_{700}=(700/490)^4\simeq4{,}16$. Tanto el PDF como la diapositiva imprimen $9{,}4$. La dependencia $\lambda^{-4}$ es la de la dispersión de Rayleigh. Rayleigh–Jeans da la aproximación clásica al espectro de cuerpo negro a longitudes de onda largas.[^dispersion][^dispersion-slides][^rayleigh][^openstax]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Por qué cambia de azul el cielo a rojizo el haz solar directo al atardecer?

===

> [!important] Respuesta
> Fuera del haz, la luz que llega al ojo está enriquecida en longitudes de onda cortas porque se dispersan mucho. En el haz que atraviesa mucha atmósfera ocurre la pérdida correspondiente, por lo que predominan las longitudes de onda largas.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> En el régimen de Rayleigh y con igual iluminación incidente, ¿cuánto más se dispersa a 490 nm que a 700 nm?

===

> [!important] Respuesta
> El cociente es $(700/490)^4\simeq4{,}16$.
```

### Efecto radiativo directo e indirecto

Un aerosol afecta **directamente** al flujo cuando dispersa o absorbe radiación. El sulfato suele aumentar la luz enviada de vuelta al espacio. El carbono negro absorbe luz y calienta la capa en la que se encuentra. El efecto en el tope depende también de dónde esté la partícula y del brillo de la superficie debajo. Un mismo aerosol absorbente puede reducir la luz sobre el suelo y aumentar la energía absorbida por la columna.[^aerosoles-flujo][^particulas][^ar6]

Algunas partículas actúan, además, como **núcleos de condensación**. Si para una cantidad dada de agua líquida se forman más gotas, cada una tiende a ser menor. El conjunto ofrece mayor área para dispersar luz y suele brillar más. El cambio de tamaño también puede alterar la facilidad con que las gotas colisionan y forman lluvia. Estos efectos mediados por la nube forman parte de la interacción aerosol–nube, que Trigo introduce como **efecto indirecto**. La respuesta real depende de la humedad, la dinámica y el tipo de nube.[^aerosoles][^aerosoles-flujo][^particulas][^ar6]

El capítulo cita $-0{,}5$ y $-0{,}7\ \mathrm{W\,m^{-2}}$ para los efectos directo e indirecto en evaluaciones de la época de la figura 2.9. Son estimaciones históricas de forzamiento global. Una medición de cuánta radiación llega al suelo responde a otra pregunta. En AR6, la estimación del efecto radiativo efectivo neto de los aerosoles entre 1750 y 2019 es aproximadamente $-1{,}1$ $[-1{,}7,\,-0{,}4]\ \mathrm{W\,m^{-2}}$ en el tope de la atmósfera.[^aerosoles-flujo][^ar6]

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> ¿Qué diferencia hay entre el efecto directo y el efecto mediado por las nubes de un aerosol?

===

> [!important] Respuesta
> El directo resulta de la dispersión o absorción por las propias partículas. El mediado por las nubes surge al modificar las gotas, la reflectividad, la precipitación u otras propiedades de las nubes.
```
```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - aerosoles
---
> [!note] Pregunta
> A igual cantidad de agua líquida en una nube, ¿qué suele ocurrir con la reflectividad si aparecen más gotas pequeñas?

===

> [!important] Respuesta
> Suele aumentar. Al repartir la misma agua entre más gotas, aumenta la sección total que dispersa luz.
```

#### Vídeo de estudio · Aerosoles y transporte

- [Visualization showcasing aerosols](https://www.youtube.com/watch?v=iRa7Q4pCIso), NASA Ames. Sigue por separado el polvo, la sal marina, el humo y los sulfatos. Compara los lugares de emisión con las regiones que atraviesan.[^video-aero]

## Condiciones de validez, límites y errores frecuentes

Cada cuenta exige fijar la frontera y la magnitud. La sección $\pi R^2$ sirve para interceptar potencia y $4\pi R^2$ para hallar el promedio sobre el planeta. Al seguir el infrarrojo, conviene identificar qué nivel o mezcla de niveles ve el espacio y recordar que $T_e$ depende del flujo de salida. En los modelos de capas el supuesto de absorción gris permite usar un mismo $a$, con una atmósfera transparente en onda corta y sin flujos no radiativos. En el presupuesto real esas tres simplificaciones dejan fuera parte de la física. Para el ejercicio de partículas hay otro cambio de convención. Trigo da el diámetro en la Série 2, mientras que (2.16) lleva el radio.[^geometria][^presupuesto][^capa-parcial][^dispersion][^serie]

## Práctica guiada: aplicación docente de un planeta con una capa atmosférica

### Ejemplo trabajado · La emisión de la capa y del suelo

El planeta de la diapositiva 32 tiene $S_d=1360\ \mathrm{W\,m^{-2}}$ y $\alpha_p=0{,}30$. Absorbe $Q=1360(1-0{,}30)/4=238\ \mathrm{W\,m^{-2}}$. Supongamos que su atmósfera es transparente a la radiación solar y perfectamente opaca al infrarrojo. Desde el espacio se observan $238\ \mathrm{W\,m^{-2}}$ emitidos por la cara de arriba de la capa. La cara inferior devuelve otros 238 al suelo, que recibe ya 238 del Sol. El suelo tiene que emitir $476\ \mathrm{W\,m^{-2}}$. Al dividir cada flujo emitido por $\sigma$ y tomar la raíz cuarta, resulta $T_a\simeq254{,}5\ \mathrm K$ y $T_s\simeq302{,}7\ \mathrm K$.[^capas-slides]

> [!resolucion] Comprobación por los tres balances
> En el tope entran 238 y salen 238. La capa absorbe 476 y emite 238 por cada cara. El suelo absorbe $238+238$ y emite 476. Todas las cifras están en $\mathrm{W\,m^{-2}}$.

```anki
id: null
deck: Física::Terra, Ambiente e Clima::Balance radiativo
tags:
  - fisica
  - clima
  - radiacion
  - capas
---
> [!note] Pregunta
> Si un planeta absorbe $238\ \mathrm{W\,m^{-2}}$ y tiene una sola capa opaca, ¿qué infrarrojo emiten el suelo y la capa?

===

> [!important] Respuesta
> El suelo emite $476\ \mathrm{W\,m^{-2}}$. La capa emite $238\ \mathrm{W\,m^{-2}}$ por cada cara.
```

#### Ejercicio de transferencia · Abrir una vía infrarroja

Mantén el mismo planeta y deja que la capa absorba la mitad del infrarrojo. ¿Cuánto sale al espacio directamente del suelo y cuánto emite la capa hacia arriba?

> [!resolucion]- Resolución
> Con $a=1/2$, el balance de la capa da $\sigma T_a^4=\sigma T_s^4/2$. Sustituyendo en el balance del tope, $Q=(1-a/2)\sigma T_s^4=3\sigma T_s^4/4$. Así, el suelo emite $4Q/3$ y la mitad llega al espacio, $2Q/3\simeq159\ \mathrm{W\,m^{-2}}$. La capa emite hacia arriba $a\sigma T_a^4=Q/3\simeq79\ \mathrm{W\,m^{-2}}$. Las dos vías suman 238.

La [[Física/Grado/1º/Terra, Ambiente e Clima/02 Ejercicios resueltos — Balance radiativo y atmósfera|nota de resoluciones razonadas]] desarrolla los 14 enunciados de Trigo. Los ejercicios **1–3** reconstruyen $S_d$ y $T_e$, **4–6** cambian luminosidad, albedo o distancia, **7–9** piden cerrar los balances de capas, y **10–14** pasan a gases, Rayleigh y aerosoles. Los enunciados originales están en la *Série Nº 2*. Las resoluciones son desarrollos de estudio del Vault.[^serie]

## Conexión con el capítulo siguiente

Las cien unidades del presupuesto son una media planetaria. Distribuidas por latitud, dejan de compensarse en cada lugar. Los trópicos absorben más energía de la que emiten y las latitudes altas pierden más de la que absorben. Ese desequilibrio regional plantea la pregunta que abre [[Física/Grado/1º/Terra, Ambiente e Clima/03 Circulación atmosférica y oceánica|Circulación atmosférica y oceánica]]. ¿Cómo llevan la atmósfera y el océano la energía de las regiones donde sobra a las regiones donde falta?[^tac03]

## 📚 Fuentes

### Material del curso

- Ricardo Machado Trigo, *Terra, Ambiente e Clima*, [capítulo 2, «Balanço Radiativo»](Cap2_Teoria_29_10_2024.pdf), 21 pp. [Versión editable](Cap2_Teoria_29_10_2024.docx) del mismo texto.
- Ricardo Machado Trigo, [diapositivas del capítulo 2](Cap2_Slides_30_11_2025.pptx), 59 láminas.
- Ricardo Machado Trigo, [*Série Nº 2*](Serie_2.pdf), 14 enunciados.

### Bibliografía de Trigo

- Ahrens, C. D. (2007). *Meteorology Today: An Introduction to Weather, Climate and the Environment*. 8.ª ed. Thomson Brooks/Cole.
- Graedel, T. E. y Crutzen, P. J. (1993). *Atmospheric Change: An Earth System Perspective*. W. H. Freeman.
- Miranda, P. (2002). *Meteorologia e Ambiente*. Universidade Aberta.
- Wallace, J. M. y Hobbs, P. V. (2006). *Atmospheric Science: An Introductory Survey*. 2.ª ed. Academic Press.

[^perfil]: Trigo, [§2.1, pp. 1–2 y figura 2.1](Cap2_Teoria_29_10_2024.pdf#page=1).
[^aire]: Trigo, [§2.2, pp. 2–3 y tabla 2.I](Cap2_Teoria_29_10_2024.pdf#page=2).
[^solar]: Trigo, [§2.3.1, pp. 3–6 y figura 2.2](Cap2_Teoria_29_10_2024.pdf#page=3).
[^slides-rad]: Trigo, [diapositivas 2–7](Cap2_Slides_30_11_2025.pptx), fotones, cuerpo negro y espectros solar y terrestre.
[^planck]: Trigo, [§2.3.1, pp. 4–5, figura 2.3 y ecuaciones (2.1)–(2.3)](Cap2_Teoria_29_10_2024.pdf#page=4).
[^openstax]: OpenStax, [*University Physics*, vol. 3, §6.1, *Blackbody Radiation*](https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation).
[^geometria]: Trigo, [§2.3.2, pp. 6–7, ecuaciones (2.4)–(2.7)](Cap2_Teoria_29_10_2024.pdf#page=6) y [diapositivas 8–11](Cap2_Slides_30_11_2025.pptx).
[^planetas]: Trigo, [§2.3.2, pp. 7–8, figura 2.4 y tabla 2.2](Cap2_Teoria_29_10_2024.pdf#page=7).
[^slides-planetas]: Trigo, [diapositivas 12–15](Cap2_Slides_30_11_2025.pptx), tabla planetaria, comparación con TRAPPIST-1 y tabla de parámetros orbitales.
[^jupiter]: Li et al. (2018), [*Less absorbed solar energy and more internal heat for Jupiter*](https://doi.org/10.1038/s41467-018-06107-2), mediciones de Cassini.
[^tsi]: NASA Goddard, [*Solar Irradiance Science*](https://earth.gsfc.nasa.gov/climate/projects/solar-irradiance/science), referencia de SORCE a una unidad astronómica.
[^espectro-atm]: Trigo, [§2.3.3, pp. 8–10, ecuación (2.8) y figura 2.5](Cap2_Teoria_29_10_2024.pdf#page=8) y [diapositivas 17–18](Cap2_Slides_30_11_2025.pptx).
[^nasa-budget]: Rebecca Lindsey, NASA Earth Observatory, [*Climate and Earth’s Energy Budget*](https://science.nasa.gov/earth/earth-observatory/climate-and-earths-energy-budget/), espectros, ventana atmosférica, flujos y reajuste.
[^gases]: Trigo, [§2.3.4, pp. 11–13 y figuras 2.7–2.8](Cap2_Teoria_29_10_2024.pdf#page=11).
[^moleculas]: Trigo, [diapositivas 16 y 25–29](Cap2_Slides_30_11_2025.pptx), niveles de energía, vapor de agua, retroalimentación, estufa y absorción molecular.
[^ar6-gases]: IPCC (2021), [AR6 WGI, cap. 2](https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-2/), composición observada, y [cap. 7, tabla 7.15](https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/), vidas atmosféricas y métricas de emisiones.
[^forzamiento]: Trigo, [pp. 13–14 y figura 2.9](Cap2_Teoria_29_10_2024.pdf#page=13), y [diapositivas 19–24, 34 y 59](Cap2_Slides_30_11_2025.pptx), comparación histórica y convención de flujos.
[^ar6]: Forster et al. (2021), [IPCC AR6 WGI, cap. 7, *The Earth’s Energy Budget, Climate Feedbacks and Climate Sensitivity*](https://www.ipcc.ch/report/ar6/wg1/chapter/chapter-7/), §§7.3–7.4, figura 7.6 y tabla 7.8.
[^ar6-ts]: IPCC AR6 WGI, [figura TS.15](https://www.ipcc.ch/report/ar6/wg1/figures/technical-summary/figure-ts-15/), atribución por componentes de emisión.
[^presupuesto]: Trigo, [§2.3.3, pp. 9–10 y figura 2.6](Cap2_Teoria_29_10_2024.pdf#page=10) y [diapositiva 30](Cap2_Slides_30_11_2025.pptx).
[^capa-opaca]: Trigo, [§§2.4–2.4.1, pp. 14–15, figura 2.10 y ecuaciones (2.9)–(2.11)](Cap2_Teoria_29_10_2024.pdf#page=14).
[^capa-parcial]: Trigo, [§2.4.2, pp. 15–17, figura 2.11 y ecuaciones (2.12)–(2.15)](Cap2_Teoria_29_10_2024.pdf#page=16).
[^capas-slides]: Trigo, [diapositivas 31–39](Cap2_Slides_30_11_2025.pptx), aplicaciones de 238 $\mathrm{W\,m^{-2}}$, reajuste, dos capas y capa parcialmente absorbente.
[^aerosoles]: Trigo, [§§2.5.1–2.5.2, pp. 17–18 y tabla 2.3](Cap2_Teoria_29_10_2024.pdf#page=17). El inventario se atribuye en los apuntes a Raes et al. (2000).
[^aerosoles-slides]: Trigo, [diapositivas 40–48](Cap2_Slides_30_11_2025.pptx), clasificación, espesor óptico MODIS, pluma de polvo y tiempo de residencia.
[^particulas]: NASA Earth Observatory, [*Aerosols: Tiny Particles, Big Impact*](https://science.nasa.gov/earth/earth-observatory/aerosols/), fuentes y efectos por dispersión, absorción y formación de nubes.
[^dispersion]: Trigo, [§2.5.3, pp. 19–20, ecuación (2.16) y figuras 2.12–2.13](Cap2_Teoria_29_10_2024.pdf#page=19).
[^dispersion-slides]: Trigo, [diapositivas 49–57](Cap2_Slides_30_11_2025.pptx), regímenes, colores, diagramas angulares y ejemplos.
[^rayleigh]: Richard Fitzpatrick, University of Texas at Austin, [*Rayleigh scattering*](https://farside.ph.utexas.edu/teaching/jk1/lectures/node108.html), dependencia de la sección eficaz con $\lambda^{-4}$.
[^aerosoles-flujo]: Trigo, [§2.5.4, p. 20](Cap2_Teoria_29_10_2024.pdf#page=20), y [diapositivas 58–59](Cap2_Slides_30_11_2025.pptx), estimaciones históricas.
[^serie]: Trigo, [*Série Nº 2*](Serie_2.pdf), pp. 1–3.
[^tac03]: Trigo, [capítulo 3, §3.1.1 y figura 3.1](Cap3_Teoria_06_11_2026.pdf#page=1).
[^video-sol]: NASA Goddard, [*Why does the Sun Matter for Earth’s Energy Budget?*](https://www.youtube.com/watch?v=82jE-yvB8xU).
[^video-balance]: My NASA Data, [*Earth’s Energy Budget Model*](https://www.youtube.com/watch?v=aH98YVwvrl0).
[^video-aero]: NASA Ames, [*Visualization showcasing aerosols by NASA’s Goddard Earth Observing model*](https://www.youtube.com/watch?v=iRa7Q4pCIso).

## 🧑‍🏫 Prompt para tutor conversacional

Actúa como tutor de primer curso para el capítulo 2 de *Terra, Ambiente e Clima*. Supón que sé usar potencias, convertir unidades y seguir un balance simple. Haz una pregunta cada vez, deja que razone y ofrece una pista física si me atasco. Parte de una figura o de una magnitud concreta. Pídeme que diga qué representa cada término antes de operar.

Recorre el perfil térmico y la absorción UV por el ozono, $E_\gamma=hc/\lambda$, el espectro de Planck, $F=\sigma T^4$ y $\lambda_{\max}T=2897\ \mu\mathrm{m\,K}$. Para el balance usa $S_d=L_\odot/(4\pi d^2)$, las áreas $\pi R^2$ y $4\pi R^2$ y $Q=S_d(1-\alpha_p)/4=\sigma T_e^4$. Con $S_d=1360\ \mathrm{W\,m^{-2}}$ y $\alpha_p=0{,}30$, pídeme hallar $Q$ y dibujar las flechas de una capa opaca. Espera que justifique $238\ \mathrm{W\,m^{-2}}$ por cara y $476\ \mathrm{W\,m^{-2}}$ en el suelo. Añade después una segunda capa, o toma una capa gris con $0<a<1$, donde salen $(1-a)\sigma T_s^4+a\sigma T_a^4$ y la capa emite por las dos caras. Comprueba qué fija el balance en los límites $a=0$ y $a=1$.

En el presupuesto de 100 unidades prueba si sé explicar dónde entran 45 y 98 al suelo y dónde salen 113 y 30. En luz dispersada, usa un diámetro $D$ para que tenga que justificar $x=\pi D/\lambda$ y elegir el régimen. Si confundo temperatura efectiva y superficial, irradiancia perpendicular y promedio global, o dispersión y absorción, para en esa distinción y pídeme reconstruirla con un único ejemplo. Cierra cada bloque con una comprobación de signo, unidades o caso límite.
