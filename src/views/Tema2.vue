<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 2
        h1 Edafología general y física
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p La edafología física estudia las propiedades del suelo, su dinámica y las relaciones que establece con los procesos biológicos, hídricos y mecánicos. Su comprensión permite caracterizar el perfil y los horizontes del suelo, reconocer las formas del relieve e identificar los procesos que influyen en las condiciones del terreno y su aprovechamiento productivo.
      #t_2_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.1 Suelo: componentes, propiedades y funciones
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El suelo es la capa superficial de la Tierra, formada lentamente por la desintegración de rocas y la acción de factores ambientales y biológicos. Está compuesto por minerales, agua, aire y materia orgánica, que cumplen funciones esenciales para la vida y la fertilidad:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Agua
                  p.mb-0 Permite el desarrollo de la vegetación y participa en los procesos necesarios para la vida de los organismos del suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img2.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Aire
                  p.mb-0 Facilita la respiración de las raíces y de los organismos que habitan los espacios porosos del suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img3.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Material inorgánico
                  p.mb-0 Comprende minerales como silicatos, óxidos, micas, calizas y sales, que forman parte de la composición del suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img4.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Materia orgánica
                  p.mb-0 Proviene de restos vegetales y animales cuya descomposición aporta nutrientes y contribuye a la fertilidad del suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img5.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Pequeños organismos
                  p.mb-0 Incluye bacterias, hongos, lombrices, insectos y otros organismos que participan en los procesos biológicos del suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img6.png', alt='' style="max-width: 500px").m-auto
      p.mb-5 Las principales funciones del suelo se relacionan con procesos ecológicos y con el aprovechamiento de sus recursos:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img7.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Suministro de nutrientes y alimentos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El suelo contiene nutrientes como nitrógeno, fósforo, azufre, hierro y magnesio, necesarios para el crecimiento vegetal. También sustenta actividades agrícolas y ganaderas destinadas a producir alimentos para los seres humanos y los animales.
            .row(titulo="Almacenamiento y regulación del agua").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Su estructura porosa permite retener agua y liberarla progresivamente, funcionando como una esponja natural. Esta capacidad contribuye a regular la escorrentía y reducir los efectos de lluvias intensas e inundaciones.
            .row(titulo="Hábitat y transformación de materia orgánica").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Alberga plantas, árboles, microorganismos y otros organismos que intervienen en la descomposición de restos vegetales y animales. Estos procesos favorecen el reciclaje de nutrientes y el almacenamiento de carbono procedente de la vegetación.
            .row(titulo="Recursos naturales y patrimonio histórico").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El suelo proporciona materias primas para actividades económicas como la industria forestal, minera, petrolera y farmacéutica, además de materiales para la construcción. Asimismo, conserva restos arqueológicos y evidencias de civilizaciones antiguas, constituyendo un depósito de información cultural e histórica.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Propiedades físicas, químicas y biológicas del suelo
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img8.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las propiedades del suelo permiten caracterizar su composición, estructura y capacidad para sostener la vida vegetal. Incluyen características físicas, como textura y porosidad; químicas, como pH y salinidad; y procesos biológicos asociados con los organismos y la transformación de la materia orgánica. 
      p.mb-5 Las propiedades descritas en el suelo se organizan según su naturaleza y su relación con la fertilidad:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Propiedades físicas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img9.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Propiedades físicas
              p Las principales propiedades físicas del suelo son:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Textura: proporción de partículas de arena, limo y arcilla presentes en el suelo.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Permeabilidad: capacidad del suelo para permitir el paso del agua y el aire.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Estructura: forma en que se agrupan las partículas y los materiales del suelo.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Porosidad: cantidad y distribución de espacios ocupados por agua o aire.
        .py-3.py-md-4(titulo="Propiedades químicas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Propiedades químicas
              p Las propiedades químicas del suelo comprenden:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | pH: indica la acidez o alcalinidad del suelo. Un valor de 7 es neutro; los inferiores son ácidos y los superiores, básicos.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Salinidad: corresponde a la acumulación de sales solubles, originada por procesos naturales o actividades humanas.
        .py-3.py-md-4(titulo="Fertilidad y cambios del suelo")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Fertilidad y cambios del suelo
              p Los aspectos relacionados con la fertilidad y los cambios del suelo son:
              ul.fa-ul.estilo___ul.mb-0
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Fertilidad: capacidad del suelo para favorecer el desarrollo vegetal, relacionada con sus condiciones físicas, químicas y biológicas.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Cambios a través del tiempo: las lluvias y la descomposición de residuos orgánicos, entre otros factores, pueden modificar las condiciones del suelo y su fertilidad.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Valoración biológica ancestral y tradicional
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img12.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las comunidades campesinas e indígenas han desarrollado métodos empíricos para valorar la salud del suelo mediante características sensoriales e indicadores biológicos. Estas prácticas permiten reconocer señales relacionadas con la descomposición de materia orgánica, la actividad de las lombrices, el drenaje y las condiciones del terreno.
      p.mb-5 Los métodos tradicionales de valoración biológica comprenden las siguientes prácticas:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img13.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Prueba del olor").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El olor a tierra fresca o bosque puede indicar presencia de actinomicetos y descomposición aeróbica activa. En cambio, un olor a sulfuro o materia podrida puede relacionarse con condiciones de poco oxígeno, compactación o drenaje deficiente.
            .row(titulo="Presencia y abundancia de turrículos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Consiste en contar los pequeños montículos de deyecciones de lombrices presentes por metro cuadrado. Su abundancia constituye un indicador de actividad biológica y puede aportar información sobre la fertilidad y aireación del suelo.
            .row(titulo="Prueba de degradación de fibras naturales").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Consiste en enterrar fibras naturales, como algodón o lana, durante un periodo de 30 a 60 días. Posteriormente, se evalúa su grado de descomposición como indicador de la actividad biológica relacionada con la degradación de estos materiales.
            .row(titulo="Bioensayos con plantas indicadoras").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Se identifican plantas espontáneas o adventicias que pueden aportar información sobre las condiciones del terreno. Las plantas leñosas de raíces profundas pueden asociarse con compactación subsuperficial y las nitrófilas, con acumulación de materia orgánica.
      .row.align-items-center.mb-0
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t2/img14.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Estos procedimientos aportan indicios sobre las condiciones biológicas del suelo y complementan su caracterización física y química. Sus resultados deben interpretarse considerando las características particulares del terreno.
      Separador
      #t_2_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.2 Perfil del suelo, horizontes y relieve
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img15.png')})` }")
        .bloque-texto-g__texto.p-4
          p El perfil del suelo y el relieve permiten caracterizar las condiciones físicas del terreno. El primero comprende las capas que conforman el suelo, mientras que el segundo corresponde a las formas de la superficie terrestre. Ambos aportan información para comprender las características del paisaje y su relación con las actividades agrícolas.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Perfil del suelo y horizontes
      p.mb-5 El perfil del suelo es la sección vertical del terreno que se extiende desde la superficie hasta la roca madre. Está conformado por capas diferenciadas, denominadas horizontes, que presentan características relacionadas con su composición, acumulación de materiales y actividad biológica. Los principales horizontes del suelo se distinguen por sus características y composición:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Horizonte A
                  p.mb-0 Es la capa mineral superior del suelo, rica en materia orgánica humificada. Se caracteriza por presentar una elevada actividad biológica y constituye una zona importante para el desarrollo de las raíces y los procesos relacionados con la fertilidad.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img16.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Horizonte E
                  p.mb-0 Es la zona de máximo lavado o eluviación, donde se movilizan materiales como arcillas y óxidos de hierro y aluminio hacia capas inferiores. Debido a esta pérdida de componentes, suele presentar una coloración más clara.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img17.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Horizonte B
                  p.mb-0 Corresponde a la zona de acumulación o iluviación de materiales transportados desde los horizontes superiores, principalmente A o E. Su composición refleja los procesos de desplazamiento y depósito de sustancias dentro del perfil del suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img18.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Horizonte C
                  p.mb-0 Está constituido por material parental parcialmente alterado mediante procesos de meteorización. Se caracteriza por presentar una estructura pedológica poco desarrollada, debido a que conserva características del material del cual se origina el suelo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img19.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Horizonte R
                  p.mb-0 Corresponde a la roca madre consolidada que no ha experimentado procesos significativos de meteorización. Constituye el material rocoso subyacente y se diferencia de los horizontes superiores por su consistencia y escasa alteración.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img20.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Relieve y procesos de formación
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img14.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El relieve comprende las diferentes formas de la superficie terrestre, originadas por procesos geológicos, hidrológicos y atmosféricos. Su configuración responde a la interacción entre fuerzas internas de la Tierra y agentes externos que transforman el terreno a lo largo del tiempo. La formación del relieve depende de dos grupos principales de factores:
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t2/img21.png', alt="" ).m-auto
              h4.text-center Factores endógenos
              .caja-3_p
                p.mb-0 Son procesos originados en el interior de la Tierra, principalmente por el movimiento de las placas tectónicas. Su interacción puede producir subducción, formación de cordilleras, volcanes y fosas oceánicas. La separación de placas también permite el ascenso y la solidificación del magma, que contribuye a formar fondos oceánicos, cordilleras submarinas e islas.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t2/img22.png', alt="" ).m-auto
              h4.text-center Factores exógenos
              .caja-3_p
                p.mb-0 Son procesos externos relacionados con el clima, el agua y el viento. La erosión desgasta las rocas, transporta materiales y modifica progresivamente la superficie terrestre, contribuyendo a la formación de llanuras, valles, cañones y otras formas del relieve.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de relieve
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img23.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las formas del relieve presentan diferencias de altitud, pendiente y configuración, determinadas por procesos tectónicos, erosivos y de acumulación de sedimentos. Entre las principales se encuentran las montañas, los volcanes, las mesetas, las llanuras y las depresiones.
      p.mb-5 Las principales formas del relieve terrestre presentan las siguientes características:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Montañas y volcanes")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img24.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Montañas y volcanes
              p.mb-0 Son elevaciones importantes de la superficie terrestre, generalmente asociadas con procesos tectónicos. Las montañas presentan cimas y pendientes pronunciadas, mientras que los volcanes se relacionan con la actividad magmática.
        .py-3.py-md-4(titulo="Mesetas")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img25.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Mesetas
              p.mb-0 Son superficies extensas, elevadas y relativamente planas, que pueden presentar pendientes pronunciadas en sus bordes. Se forman por procesos tectónicos, erosivos o por la combinación de ambos.
        .py-3.py-md-4(titulo="Llanuras")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img26.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Llanuras
              p.mb-0 Son extensiones de terreno relativamente planas y, generalmente, de baja altitud. Su formación suele relacionarse con la acumulación de sedimentos durante largos periodos geológicos.
        .py-3.py-md-4(titulo="Depresiones y valles")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t2/img27.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Depresiones y valles
              p.mb-0 Son áreas de menor elevación respecto de los terrenos circundantes. Los valles suelen encontrarse entre montañas y pueden estar recorridos por ríos, mientras que algunas depresiones albergan cuerpos de agua.
      Separador
      #t_2_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.3 Tipos de suelos
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img28.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los suelos se clasifican según características como su origen, composición, desarrollo de horizontes y condiciones climáticas. Existen diferentes sistemas de clasificación adoptados por los países, que permiten identificar sus particularidades y reconocer su relación con la fertilidad, la vegetación y las actividades agrícolas. Esta clasificación facilita la caracterización de los terrenos destinados a la producción agroecológica.
      p.mb-5 Los doce tipos de suelos descritos se organizan en grupos para facilitar el reconocimiento de sus características:
      .row.justify-content-center.mb-0
        .col-xl-10
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="zoom-in")
            .row(titulo="Alfisol, andisol y aridisol").ajuste-cajaAcordion.ajuste-vineta
              p Estos tipos de suelos presentan las siguientes características:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Alfisol: se encuentra en climas húmedos, presenta horizontes con arcilla y condiciones de fertilidad favorables para la agricultura y la silvicultura.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Andisol: se forma a partir de materiales volcánicos y contiene minerales como imogolita y ferrihidrita.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Aridisol: predomina en climas áridos y semiáridos, con escasas precipitaciones, vegetación limitada y poca materia orgánica.
            .row(titulo="Entisol, espodosol y gelisol").ajuste-cajaAcordion.ajuste-vineta
              p Las principales características de estos suelos son:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Entisol: se caracteriza por la ausencia de horizontes bien desarrollados y puede encontrarse en diferentes condiciones ambientales.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Espodosol: predomina en climas fríos y húmedos, con suelos ácidos, baja fertilidad y tonalidades rojizas.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Gelisol: se encuentra en regiones frías, como zonas de alta montaña y el Ártico, y presenta suelo permanentemente congelado o permafrost.
            .row(titulo="Histosol, inceptisol y molisol").ajuste-cajaAcordion.ajuste-vineta
              p Estos suelos se distinguen por las siguientes características:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Histosol: se desarrolla principalmente en ambientes pantanosos y se caracteriza por su elevado contenido de materia orgánica.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Inceptisol: es un suelo joven, ampliamente distribuido, que presenta horizontes con escaso desarrollo.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Molisol: predomina en pastizales de regiones semihúmedas; presenta color oscuro y condiciones de fertilidad favorables para la agricultura.
            .row(titulo="Oxisol, ultisol y vertisol").ajuste-cajaAcordion.ajuste-vineta
              p Las características de estos tipos de suelos son:
              ul.fa-ul.mb-3
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Oxisol: se encuentra en regiones tropicales, presenta tonalidades rojizas o anaranjadas y abundancia de minerales oxidados.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  | Ultisol: predomina en climas cálidos y húmedos, presenta horizontes con arcilla, coloración rojiza y baja disponibilidad de algunos nutrientes.
                li.mb-0
                  span.fa-li
                    i.fas.fa-check-circle
                  |  Vertisol: se caracteriza por su elevado contenido de arcilla y la formación de grietas que pueden dificultar las labores agrícolas.
      Separador
      #t_2_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 2.4 Erosión y conservación del suelo
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t2/img29.png')})` }")
        .bloque-texto-g__texto.p-4
          p La erosión es un proceso que desgasta y transforma la superficie terrestre mediante la acción de agentes naturales, como el agua y el viento. Su estudio permite identificar factores que afectan el terreno y comprender la importancia de prevenir la degradación, la contaminación y la pérdida de calidad del suelo mediante prácticas de conservación.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de erosión
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 La erosión presenta diferentes manifestaciones según los agentes que intervienen en el desgaste y transporte de materiales. Su clasificación permite reconocer los procesos que modifican el relieve y afectan las condiciones del suelo.
      p.mb-5 Los principales tipos de erosión se clasifican según el agente que produce el desgaste:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Erosión eólica
                  p.mb-0 Es ocasionada por el viento, que levanta y transporta partículas finas de arena y polvo. Su impacto continuo desgasta las rocas y contribuye a modelar el relieve y transformar los paisajes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img30.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Erosión fluvial
                  p.mb-0 Es producida por los ríos, que desgastan y transportan sedimentos durante su recorrido. Su intensidad depende de la velocidad del agua y las características de las rocas, y contribuye a formar valles y cañones.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img31.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Erosión pluvial
                  p.mb-0 Es causada por el impacto de las gotas de lluvia sobre la superficie terrestre. Desgasta y desprende partículas del suelo, favoreciendo la pérdida de materiales y nutrientes que afectan las actividades agrícolas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img32.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Erosión marina
                  p.mb-0 Es ocasionada por la acción del mar, principalmente mediante el impacto de las olas sobre las rocas costeras. El material también puede experimentar desgaste relacionado con la acción de las sales marinas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img33.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Erosión glaciar
                  p.mb-0 Se produce por el movimiento lento de grandes masas de hielo que arrastran rocas y sedimentos. Este proceso modifica el terreno y contribuye a formar valles glaciares en forma de U.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img34.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Erosión mecánica
                  p.mb-0 Se relaciona con la fragmentación de rocas por cambios de temperatura. El calentamiento y enfriamiento provocan expansión, contracción y fisuras que favorecen su desgaste progresivo.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t2/img35.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Contaminación y degradación del suelo
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 La contaminación del suelo ocurre cuando sustancias tóxicas alteran sus propiedades y afectan a los organismos que lo habitan. Estas sustancias pueden proceder de actividades humanas y alcanzar fuentes hídricas cercanas. Algunas prácticas agropecuarias también contribuyen a la degradación del terreno.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t2/img36.png', alt='' style="width: 500px").m-auto
      p.mb-5 Las fuentes de contaminación y las prácticas que deterioran el suelo se agrupan de la siguiente manera:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img37.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Contaminantes del suelo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprenden sustancias orgánicas e inorgánicas, como metales pesados, hidrocarburos, ácidos y pesticidas. Su acumulación altera las propiedades del suelo, afecta a los organismos y puede contaminar aguas subterráneas o cursos de agua cercanos.
            .row(titulo="Fuentes de contaminación").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Incluyen desechos mineros, industriales, urbanos, domésticos y radiactivos, así como el uso de plaguicidas, los derrames de petróleo y las filtraciones procedentes de vertederos de basura.
            .row(titulo="Prácticas agropecuarias que degradan el suelo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Las labranzas continuas, la fertilización excesiva y el pastoreo con cargas animales muy elevadas pueden deteriorar la calidad del terreno y favorecer procesos de erosión o desertificación.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Conservación y cuidado del suelo
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 El suelo es un recurso limitado que alberga organismos y participa en procesos naturales esenciales para la vida. Su conservación requiere prevenir la contaminación y desarrollar prácticas agrícolas, ganaderas y ambientales que protejan sus propiedades y contribuyan a mantener su capacidad productiva.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t2/img38.png', alt='' style="width: 500px").m-auto
      p.mb-5 Las prácticas de conservación del suelo comprenden las siguientes medidas:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t2/img39.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Prevención de la contaminación").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Evitar la disposición de residuos domésticos e industriales, el vertimiento de productos tóxicos y la descarga de aguas contaminadas sobre el suelo, para proteger sus propiedades y los organismos que lo habitan.
            .row(titulo="Manejo agropecuario responsable").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Desarrollar prácticas agrícolas y ganaderas que preserven las condiciones del suelo, evitando actividades que favorezcan su deterioro y comprometan la sostenibilidad de los sistemas productivos.
            .row(titulo="Reciclaje y protección de la vegetación").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Reciclar materiales como plástico, vidrio y papel, evitar la deforestación de zonas boscosas y promover la reforestación de áreas taladas para contribuir a la conservación del entorno.

</template>

<script>
export default {
  name: 'Tema2',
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
