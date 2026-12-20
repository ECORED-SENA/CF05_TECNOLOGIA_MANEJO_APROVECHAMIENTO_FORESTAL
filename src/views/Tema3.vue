<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 3
        h1 Fuentes hídricas
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 Las fuentes hídricas son recursos naturales esenciales para el funcionamiento de los ecosistemas y el desarrollo de las actividades agropecuarias. Su caracterización comprende la identificación de sus tipos, las condiciones de calidad y cantidad del agua y los métodos de valoración. Estos conocimientos permiten reconocer su importancia para la biodiversidad, la producción agroecológica y la conservación del recurso hídrico.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img1.png', alt='' style="width: 500px").m-auto
      #t_3_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.1 Tipos y características de fuentes hídricas
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las fuentes hídricas se clasifican según su ubicación, dinámica de flujo y origen. Su valoración comprende técnicas físicas, químicas, biológicas e hidrométricas que permiten determinar las condiciones del agua. Para obtener información confiable, también se consideran aspectos relacionados con el muestreo, las variaciones hidrológicas y la conservación de los ecosistemas acuáticos.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Clasificación de las fuentes hídricas
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Las fuentes hídricas presentan características particulares según su origen y comportamiento. Estas diferencias influyen en la circulación del agua, la presencia de sedimentos, la concentración de minerales y las condiciones ecológicas de cada fuente.
      p.mb-5 Las fuentes hídricas se clasifican en cuatro categorías principales:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Superficiales lóticas
                  p.mb-0 Comprenden ríos, quebradas y arroyos. Se caracterizan por el movimiento continuo y unidireccional del agua, la aireación natural, la variabilidad de sedimentos y el transporte permanente de nutrientes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Superficiales lénticas
                  p.mb-0 Incluyen lagos, lagunas, embalses y humedales. Presentan corrientes de baja velocidad, posible estratificación térmica, menor oxigenación en zonas profundas y vulnerabilidad a procesos de eutrofización.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Subterráneas
                  p.mb-0 Comprenden acuíferos libres, confinados y semiconfinados. Se caracterizan por el flujo lento a través de poros o fracturas, temperatura relativamente constante, poca materia orgánica y presencia de minerales disueltos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img5.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Atmosféricas
                  p.mb-0 Incluyen el agua procedente de la lluvia y la niebla. Presentan condiciones iniciales de relativa pureza, aunque pueden contaminarse por sustancias atmosféricas, material particulado y procesos asociados con la lluvia ácida.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t3/img6.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Técnicas de valoración hídrica
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 La valoración hídrica comprende metodologías estandarizadas para determinar la calidad y cantidad del agua. Estas técnicas integran mediciones de campo, análisis de laboratorio, indicadores biológicos y registros hidrométricos que permiten caracterizar el estado del recurso.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img7.png', alt='' style="width: 500px").m-auto
      p.mb-5 Las principales técnicas de valoración hídrica se organizan según los parámetros y procedimientos utilizados:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img8.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Valoración fisicoquímica").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprende mediciones en campo de pH, conductividad eléctrica, temperatura, oxígeno disuelto y turbiedad, mediante sondas multiparamétricas. Se complementa con análisis de laboratorio de demanda bioquímica de oxígeno (DBO₅), demanda química de oxígeno (DQO), sólidos suspendidos totales (SST), metales pesados y coliformes.
            .row(titulo="Valoración biológica e hidrobiológica").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Evalúa el estado ecológico de los cuerpos de agua mediante bioindicadores, como macroinvertebrados acuáticos, microalgas y fitoplancton. Incluye índices como BMWP (<i>Biological Monitoring Working Party</i>) y ABI (<i>Andean Biotic Index</i>), utilizados en la valoración de comunidades acuáticas.
            .row(titulo="Valoración hidrométrica").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Consiste en medir periódicamente los niveles y velocidades del agua mediante instrumentos como limnímetros y limnígrafos. Los registros permiten establecer curvas de calibración que relacionan el nivel del agua con el caudal correspondiente.
            .row(titulo="Índices de calidad del agua (ICA)").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Integran diferentes variables fisicoquímicas en una escala numérica que facilita la interpretación de la calidad del agua. Entre los índices mencionados se encuentran el ICA-NSF y el ICA-IDEAM, utilizados para sintetizar resultados de evaluación.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Aspectos clave para la valoración hídrica
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img9.png')})` }")
        .bloque-texto-g__texto.p-4
          p La valoración hídrica requiere considerar las condiciones del cuerpo de agua, la ubicación de los puntos de muestreo y las variaciones del régimen hidrológico. También exige procedimientos adecuados de conservación de muestras y criterios para proteger la biodiversidad acuática.
      p.mb-5 La valoración del recurso hídrico contempla los siguientes aspectos técnicos:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img10.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Representatividad del muestreo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los puntos de monitoreo deben ubicarse estratégicamente antes y después de descargas, confluencias o captaciones, considerando las zonas de mezcla completa. Esta distribución permite caracterizar las condiciones del agua en distintos sectores del cuerpo hídrico.
            .row(titulo="Régimen hidrológico").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La valoración considera las épocas de lluvia, asociadas con caudales elevados y mayor turbiedad, y los periodos de estiaje o sequía, caracterizados por bajos caudales y posible concentración de contaminantes.
            .row(titulo="Preservación y cadena de custodia").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Las muestras requieren condiciones controladas de conservación, cumplimiento de tiempos de retención y uso de reactivos fijadores cuando corresponda. Se contempla una temperatura de preservación de 4 °C, cuya aplicación depende del parámetro analizado.
            .row(titulo="Caudal ecológico").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Corresponde al caudal necesario para conservar la biodiversidad y las funciones ecosistémicas del cuerpo de agua. Su determinación permite considerar las necesidades ambientales aguas abajo de las obras de captación.
      Separador
      #t_3_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.2 Técnicas ancestrales de valoración y manejo hídrico
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img11.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las técnicas ancestrales y los procedimientos de aforo permiten reconocer, conservar y cuantificar los recursos hídricos. Los conocimientos tradicionales aportan criterios para interpretar las condiciones del entorno y gestionar el agua, mientras que los métodos técnicos permiten medir su caudal mediante instrumentos, procedimientos y cálculos específicos.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Técnicas ancestrales de valoración y conservación del agua
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img12.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las comunidades locales han desarrollado prácticas tradicionales para interpretar las condiciones ambientales, anticipar variaciones climáticas y conservar el agua. Estas técnicas se fundamentan en el conocimiento del territorio, los indicadores naturales y los sistemas de captación y almacenamiento del recurso hídrico.
      p.mb-5 Las principales técnicas ancestrales de valoración y manejo hídrico comprenden las siguientes prácticas:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Bioindicación natural")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Bioindicación natural
              p.mb-0 Utiliza la floración de plantas locales, el comportamiento de aves e insectos y la actividad de los anfibios como señales tradicionales para anticipar temporadas de lluvia o sequía.
        .py-3.py-md-4(titulo="Lectura cualitativa de características orgánicas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img14.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Lectura cualitativa de características orgánicas
              p.mb-0 Interpreta características del agua, como color, transparencia y olor, para reconocer posibles cambios en sus condiciones. Tradicionalmente, también se considera el sabor como indicador, aunque su evaluación no debe implicar ingerir agua sin verificar su potabilidad.
        .py-3.py-md-4(titulo="Amunas o zanjas de recarga")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img15.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Amunas o zanjas de recarga
              p.mb-0 Son canales de origen preincaico construidos en zonas altas para captar agua de lluvia e infiltrarla en rocas permeables, favoreciendo su afloramiento meses después en áreas bajas. Esta práctica se conoce como «siembra y cosecha de agua».
        .py-3.py-md-4(titulo="Albarradas y jagüeyes")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t3/img16.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Albarradas y jagüeyes
              p.mb-0 Son excavaciones o depósitos utilizados para captar y almacenar agua de escorrentía durante las épocas lluviosas. Permiten disponer de reservas destinadas a actividades agrícolas y pecuarias en temporadas secas.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Procedimientos técnicos de aforo
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 El aforo es el procedimiento utilizado para determinar el caudal de agua que atraviesa una sección transversal durante un tiempo determinado. El caudal se representa mediante la letra Q y se expresa en metros cúbicos por segundo (m³/s) o litros por segundo (L/s). Su medición puede realizarse mediante diferentes métodos.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img17.png', alt='' style="width: 500px").m-auto
      p.mb-5 Los métodos de aforo se diferencian por sus condiciones de aplicación, instrumentos y procedimientos de cálculo:
      .row.justify-content-center.mb-5
        .col-xl-10
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in")
            .row(titulo="Método volumétrico").ajuste-cajaAcordion.ajuste-vineta
              p Se utiliza en fuentes pequeñas, manantiales, chorros o descargas controladas. Consiste en interceptar completamente el flujo con un recipiente de volumen conocido (V) y medir con un cronómetro el tiempo (t) necesario para llenarlo.
              p El caudal se calcula mediante la fórmula:
              .row.justify-content-center.mb-3
                .col-xl-3
                  .caja-6(data-aos="zoom-in")
                    h5.mb-0.text-center Q=V/t
              p.mb-3 Se realizan de 3 a 5 mediciones para obtener un valor promedio.
            .row(titulo="Método del flotador").ajuste-cajaAcordion.ajuste-vineta
              p Se emplea en cauces regulares para realizar estimaciones rápidas o de emergencia. Su procedimiento comprende:
              ol.lista-ol--cuadro.mb-3
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 1
                  | 
                  p.fit--p-ol.mb-0 Seleccionar un tramo uniforme de longitud conocida (L), por ejemplo, 10 m.
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 2
                  | 
                  p.fit--p-ol.mb-0 Calcular el área transversal (A), midiendo el ancho y la profundidad en varias verticales.
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 3
                  | 
                  p.fit--p-ol.mb-0 Soltar un objeto parcialmente sumergido y cronometrar el tiempo (t) de recorrido.
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 4
                  | 
                  p.fit--p-ol.mb-0 Aplicar un factor de corrección (C), generalmente entre 0,75 y 0,85.
              p Las fórmulas son:
              .row.justify-content-center.mb-2
                .col-xl-3
                  .caja-6(data-aos="zoom-in")
                    h5.mb-0.text-center V_superficial=L/t
              .row.justify-content-center.mb-3
                .col-xl-3
                  .caja-6(data-aos="zoom-in")
                    h5.mb-0.text-center Q=A×V_superficial×C
            .row(titulo="Método del correntómetro o molinete hidrométrico").ajuste-cajaAcordion.ajuste-vineta
              p Se utiliza en ríos y canales de profundidad y anchura moderadas o grandes, mediante el método de las dovelas:
              ol.lista-ol--cuadro.mb-3
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 1
                  | 
                  p.fit--p-ol.mb-0 Dividir la sección transversal del cauce en franjas verticales.
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 2
                  | 
                  p.fit--p-ol.mb-0 Medir la profundidad total (H) de cada vertical.
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 3
                  | 
                  p.fit--p-ol.mb-0 Ubicar el molinete al 60 % de la profundidad o realizar mediciones al 20 % y 80 % cuando H sea mayor de 0,6 m, para determinar la velocidad media mediante las revoluciones de la hélice.
                li.d-flex
                  .lista-ol--cuadro__vineta
                    span 4
                  | 
                  p.fit--p-ol.mb-0 Calcular el caudal de cada sección y sumar los resultados.
              p Las fórmulas son:
              .row.justify-content-center.mb-2
                .col-xl-3
                  .caja-6(data-aos="zoom-in")
                    h5.mb-0.text-center q_i=A_i×v_i
              .row.justify-content-center.mb-3
                .col-xl-3
                  .caja-6(data-aos="zoom-in")
                    h5.mb-0.text-center Q=∑ q_i
              p.mb-3 Donde A_i corresponde al área de cada sección y v_i, a su velocidad media.
            .row(titulo="Método con vertederos y canaletas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Se emplea en canales abiertos y estaciones hidrométricas fijas. Consiste en instalar estructuras de geometría conocida, como vertederos triangulares, rectangulares o canaletas <i>Parshall</i>.
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img18.png')})` }")
        .bloque-texto-g__texto.p-4
          p El procedimiento requiere medir la altura de la lámina de agua o tirante (H), aguas arriba de la cresta del vertedero o en el punto establecido para la canaleta. Posteriormente, el caudal se determina mediante la ecuación correspondiente a la estructura utilizada.
      p.mb-5 Se invita a reproducir el siguiente video para profundizar en las técnicas ancestrales de manejo hídrico y los procedimientos de medición del caudal:
      figure(data-aos="zoom-in").mb-0
        .video
          iframe(width="560" height="315" src="https://www.youtube.com/embed/2L91WMqw96A" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen)
        figcaption Video. “Técnicas ancestrales y métodos de aforo para la valoración hídrica”
      Separador
      #t_3_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 3.3 Herramientas de medición
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img19.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las herramientas de medición hídrica permiten obtener información sobre el nivel, la profundidad, la velocidad, el caudal y las características fisicoquímicas del agua. Su selección y utilización requieren procedimientos de calibración, limpieza y mantenimiento que contribuyan a la confiabilidad de los datos y al funcionamiento adecuado de los equipos durante las actividades de campo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipologías de herramientas de medición hídrica
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Las herramientas de medición se clasifican según los parámetros que permiten determinar y las características del cuerpo de agua. Comprenden instrumentos para medir niveles, velocidades y caudales, equipos de análisis fisicoquímico y dispositivos destinados a la recolección de muestras.
      p.mb-5 Las principales herramientas de medición hídrica se clasifican según sus funciones:
      .row.justify-content-center.mb-5
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 1.
            span Herramientas de medición hídrica
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Categoría
                  th.ajuste-border-tabla.texto-left Equipos o herramientas
                  th.texto-left Parámetros o funciones
              tbody
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Nivel y profundidad
                  td.ajuste-border-tabla.texto-left Limnímetros, pozómetros y sensores de ultrasonido o presión hidrostática.
                  td.texto-left Altura de la lámina de agua y nivel freático en pozos.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Velocidad y caudal
                  td.ajuste-border-tabla.texto-left Molinetes hidrométricos, correntómetros acústicos Doppler (ADCP), flotadores y recipientes graduados.
                  td.texto-left Velocidad puntual, perfil de velocidades y caudal del agua.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fisicoquímicos in situ
                  td.ajuste-border-tabla.texto-left Sondas multiparamétricas, medidores de pH, conductímetros, turbidímetros y oxímetros.
                  td.texto-left pH, conductividad, sólidos disueltos totales (TDS), turbiedad, temperatura y oxígeno disuelto.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Muestreo de agua
                  td.ajuste-border-tabla.texto-left Botellas Van Dorn y Niskin, muestreadores integradores de profundidad, baldes y frascos estériles.
                  td.texto-left Recolección de muestras a profundidades específicas para análisis de laboratorio.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Técnicas de uso correcto
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 El uso adecuado de los instrumentos de medición hídrica requiere comprobar sus condiciones de funcionamiento, realizar la calibración correspondiente y aplicar procedimientos que reduzcan los errores durante el muestreo. Estas actividades contribuyen a obtener registros confiables y evitar la contaminación de las muestras.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t3/img20.png', alt='' style="width: 500px").m-auto
      p.mb-5 El uso correcto de los equipos comprende las siguientes actividades:
      .row.justify-content-center.mb-5
        .col-lg-10
          PasosA.color-acento-contenido(tipo="n")
            .row.align-items-center
              .col-lg.mb-4.mb-lg-0
                h3 Inspección previa
                p.mb-0 Verificar el estado de las baterías, la ausencia de grietas en los sensores y la vigencia de las soluciones de calibración. Esta revisión permite identificar posibles fallas antes de iniciar las mediciones en campo.
              .col-auto(data-aos="zoom-in")
                figure
                  img(src='@/assets/curso/temas/t3/img21.png', alt='' style="width: 300px").m-auto
            .row.align-items-center
              .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                figure
                  img(src='@/assets/curso/temas/t3/img22.png', alt='' style="width: 300px").m-auto
              .col-lg.fit___pasosA-left
                h3 Calibración de los equipos
                p.mb-0 Calibrar los sensores multiparamétricos según las instrucciones del fabricante y los protocolos aplicables. Para las comprobaciones previas a la jornada, se utilizan soluciones patrón de pH 4, 7 y 10, así como estándares de conductividad.
            .row.align-items-center
              .col-lg.mb-4.mb-lg-0
                h3 Aclimatación del sensor
                p.mb-0 Introducir el electrodo o la sonda en el cuerpo de agua y esperar entre 2 y 5 minutos.
              .col-auto(data-aos="zoom-in")
                figure
                  img(src='@/assets/curso/temas/t3/img23.png', alt='' style="width: 300px").m-auto
            .row.align-items-center
              .col-auto.mb-4.mb-lg-0(data-aos="zoom-in")
                figure
                  img(src='@/assets/curso/temas/t3/img24.png', alt='' style="width: 300px").m-auto
              .col-lg.fit___pasosA-left
                h3 Toma de muestras
                p.mb-0 Recolectar las muestras superficiales procurando evitar la incorporación de sedimentos removidos por el operador. Orientar la boca del frasco hacia aguas arriba, considerando las condiciones del flujo y las instrucciones de muestreo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Limpieza y mantenimiento de equipos
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t3/img25.png')})` }")
        .bloque-texto-g__texto.p-4
          p La limpieza y el mantenimiento de los instrumentos de medición hídrica permiten conservar su funcionamiento y reducir las alteraciones en los resultados. Estas actividades comprenden la eliminación de residuos, el almacenamiento adecuado, la revisión de componentes y la reparación o sustitución de elementos deteriorados.
      p.mb-5 Las actividades de limpieza y mantenimiento se organizan según el tipo de intervención requerida:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t3/img26.png", alt="" style="width: 350px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Técnicas de limpieza").ajuste-cajaAcordion.ajuste-vineta
              p La limpieza de los instrumentos depende de sus características:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Sensores de pH y ORP: enjuagar con agua destilada o desionizada y limpiar con paños sin pelusa. Para retirar grasas, utilizar detergente neutro diluido o HCl 0,1 M, según el fabricante.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Sensores de conductividad: retirar los depósitos de sales con agua destilada y un cepillo blando.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Molinetes: lavar con agua dulce para eliminar limo, arena y vegetación de las hélices.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Botellas Van Dorn y Niskin: lavar con detergente libre de fosfatos y enjuagar primero con agua corriente y luego con agua destilada.
            .row(titulo="Mantenimiento preventivo").ajuste-cajaAcordion.ajuste-vineta
              p Las siguientes medidas contribuyen a conservar los equipos:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Electrodos: almacenar los de pH en solución de KCl 3 M para evitar su secado.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Baterías: retirarlas cuando los equipos permanezcan sin uso durante más de una semana, para prevenir sulfatación o derrames.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Secado: secar cables, conectores e interfaces antes del almacenamiento.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Lubricación: utilizar los aceites recomendados por el fabricante en los rodamientos de los molinetes.
            .row(titulo="Mantenimiento correctivo").ajuste-cajaAcordion.ajuste-vineta
              p Las principales intervenciones ante fallas son:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Membranas: reemplazar las de los sensores de oxígeno disuelto cuando presenten burbujas, grietas o lecturas erráticas.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Calibración especializada: enviar anualmente o después de golpes fuertes los sensores multiparamétricos y correntómetros acústicos a laboratorios acreditados.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Electrodos agotados: sustituir los que respondan lentamente o no permitan la calibración con soluciones tampón patrón.

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
