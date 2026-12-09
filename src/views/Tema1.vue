<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 1
        h1 Agroecología
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p La agroecología es una disciplina científica, una práctica agrícola y un movimiento social que aplica principios ecológicos al diseño y manejo de sistemas agroalimentarios sostenibles. Su enfoque supera la sustitución de insumos químicos por orgánicos, pues promueve el rediseño integral de los sistemas productivos para favorecer la equidad, la resiliencia y la eficiencia ecológica.
      #t_1_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.1 Principios, tipologías y variables de análisis agroecológico
      .bloque-texto-g.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img2.png')})` }")
        .bloque-texto-g__texto.p-4
          p La agroecología se fundamenta en principios que favorecen el equilibrio ecológico, la conservación de los recursos naturales y la sostenibilidad productiva. Su aplicación comprende diferentes tipologías según la escala y el enfoque de producción, así como variables ecológicas, productivas y socioeconómicas que permiten caracterizar el funcionamiento de los sistemas agroalimentarios.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Principios de la agroecología
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 Los principios agroecológicos orientan el diseño y manejo de los sistemas productivos mediante prácticas que fortalecen la biodiversidad, el aprovechamiento de los recursos y las interacciones ecológicas. Su aplicación contribuye a conservar la fertilidad del suelo, regular los procesos biológicos y mejorar la sostenibilidad de las actividades agrícolas.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img4.png', alt='' style="width: 500px").m-auto
      p.mb-5 Los cinco principios fundamentales orientan el funcionamiento sostenible de los sistemas agroecológicos:
      .bg-carrusel
        .px-5
          .row.align-items-center.mb-5
            .col-xl-4(data-aos="fade-right")
              figure.d-none.d-xl-block
                img(src='@/assets/curso/temas/t1/img5.png', alt='' style="max-width: 400px").m-auto
            .col-xl-8(data-aos="fade-left")
              SlyderF(columnas="col-lg-6 col-xl-6")
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img6.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Diversificación
                  p.mb-0.text-center Combina especies vegetales y animales en diferentes espacios y momentos del ciclo productivo para favorecer la biodiversidad.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img7.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Reciclaje de nutrientes
                  p.mb-0.text-center Aprovecha la biomasa, los nutrientes y el agua del predio para reducir las pérdidas de recursos.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img8.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Eficiencia y conservación del suelo
                  p.mb-0.text-center Promueve prácticas que mantienen la fertilidad, favorecen la actividad biológica y previenen la erosión.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img9.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Regulación biológica
                  p.mb-0.text-center Favorece el control natural de plagas y enfermedades mediante las interacciones entre organismos del sistema productivo.
                .tarjeta.color-acento-botones.p-4
                  .row.justify-content-center.mb-3
                    .col-8
                      img(src='@/assets/curso/temas/t1/img10.svg' style="max-width: 90px").m-auto
                  h4.mb-3.estilo-text Sinergias
                  p.mb-0.text-center Aprovecha las interacciones positivas entre los componentes del sistema para fortalecer el equilibrio y la eficiencia ecológica.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipologías de la agroecología
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img11.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los sistemas agroecológicos pueden clasificarse según su escala de producción y el enfoque adoptado para su manejo. Estas tipologías permiten reconocer diferentes formas de organización productiva y niveles de transformación, desde unidades destinadas al autoconsumo hasta sistemas comerciales diversificados y propuestas orientadas al rediseño integral de la producción.
      p.mb-5 Las tipologías de la agroecología se organizan a partir de dos criterios de clasificación:
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img12.png', alt="" ).m-auto
              h4.text-center Según la escala
              .caja-3_p
                p.mb-0 Comprende los sistemas familiares destinados principalmente al autoconsumo, las unidades comerciales diversificadas y las experiencias de producción periurbana y urbana. Estas modalidades se diferencian por su ubicación, dimensión y orientación productiva, manteniendo la aplicación de principios agroecológicos.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img13.png', alt="" ).m-auto
              h4.text-center Según el enfoque
              .caja-3_p
                p.mb-0 Incluye la agroecología de sustitución de insumos, considerada una transición básica; la agroecología de rediseño del sistema, orientada a la sostenibilidad a largo plazo; y la agroecología política o movimiento social, relacionada con la transformación de los sistemas agroalimentarios.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Variables de análisis agroecológico
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img14.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El análisis agroecológico considera variables que permiten caracterizar las condiciones ambientales, productivas, sociales y económicas de una unidad productiva. Estos indicadores aportan información sobre el rendimiento, la biodiversidad, la conservación del suelo y la autonomía de los productores, facilitando una valoración integral del funcionamiento y la sostenibilidad del sistema.
      p.mb-5 Las variables de análisis agroecológico se agrupan en dos categorías principales:
      .tarjeta--container.row.justify-content-center.mb-0.m-0(data-aos="zoom-in")
        .col-xl-6.col-md-10.tarjeta.color-acento-contenido.p-5.mb-4.mb-lg-0.text-white
          .row.d-flex.align-items-end.mb-4
            .col-xl-auto.mb-3.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t1/img15.svg', alt='' style="max-width: 100px")
            .col-xl
              h2.mb-0 Variables ecológicas y productivas
          p.mb-0 Incluyen el rendimiento por unidad de área, la diversidad de cultivos, que puede analizarse mediante el índice de Shannon, la cobertura del suelo y el contenido de materia orgánica. Estas variables permiten caracterizar las condiciones ecológicas y el desempeño productivo del sistema.
        .col-xl-6.col-md-10.tarjeta.color-primario.p-5
          .row.d-flex.align-items-end.mb-4
            .col-xl-auto.mb-3.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t1/img16.svg', alt='' style="max-width: 100px")
            .col-xl
              h2.mb-0 Variables socioeconómicas
          p.mb-0 Comprenden el nivel de autonomía energética y frente a los insumos externos, la diversificación de ingresos, la equidad de género y la participación de mano de obra familiar o contratada. Su análisis contribuye a caracterizar las condiciones sociales y económicas de la producción agroecológica.
      Separador
      #t_1_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.2 Diálogo de saberes y prácticas ancestrales
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 La agroecología integra conocimientos científicos y saberes tradicionales para fortalecer la sostenibilidad de los sistemas productivos. Este enfoque promueve la participación comunitaria, las prácticas agrícolas ancestrales y la seguridad y soberanía alimentaria.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img17.png', alt='' style="width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Diálogo de saberes y organización social
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El diálogo de saberes articula conocimientos científicos, locales, tradicionales e indígenas mediante procesos participativos. La organización comunitaria fortalece este intercambio y favorece la autonomía de los productores.
      p.mb-5 El diálogo de saberes y la organización social fortalecen los sistemas agroecológicos mediante los siguientes procesos:
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img19.png', alt="" ).m-auto
              h4.text-center Diálogo de saberes
              .caja-3_p
                p.mb-0 Integra conocimientos científicos, locales, tradicionales e indígenas mediante la participación horizontal para construir soluciones pertinentes, sin imponer perspectivas.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img20.png', alt="" ).m-auto
              h4.text-center Organización social
              .caja-3_p
                p.mb-0 Fortalece el tejido comunitario mediante el intercambio de semillas nativas, los circuitos cortos de comercialización justa y el aprendizaje campesino.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Técnicas ancestrales
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img21.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las técnicas ancestrales reúnen prácticas agrícolas transmitidas entre generaciones, relacionadas con el manejo del suelo, el agua y los cultivos, que contribuyen al aprovechamiento sostenible de los recursos.
      p.mb-5 Entre las prácticas ancestrales recuperadas y fortalecidas en la agroecología se encuentran las siguientes:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img22.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Sistemas tradicionales de cultivo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprenden la milpa mesoamericana y las chinampas, prácticas agrícolas ancestrales que representan diferentes formas de organización y aprovechamiento de los espacios productivos.
            .row(titulo="Manejo del terreno y del agua").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Incluyen las terrazas de cultivo o andenes y las microcuencas de captación de agua, prácticas tradicionales relacionadas con el aprovechamiento del terreno y la gestión hídrica.
            .row(titulo="Biofertilizantes artesanales").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprenden el uso de preparados elaborados mediante conocimientos tradicionales, aprovechados como parte de las prácticas ancestrales de manejo agrícola.
            .row(titulo="Asociación y rotación de cultivos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Son prácticas tradicionales que combinan diferentes especies vegetales o alternan su establecimiento en el tiempo, favoreciendo la diversificación de los sistemas agrícolas.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Seguridad alimentaria y soberanía alimentaria
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 La seguridad y la soberanía alimentaria son conceptos complementarios que abordan el acceso a los alimentos y la autonomía de las comunidades para decidir sobre sus sistemas productivos y alimentarios.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img23.png', alt='' style="width: 500px").m-auto
      p.mb-5 Las características de estos conceptos permiten reconocer sus diferencias y su relación con la agroecología:
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img24.png', alt="" ).m-auto
              h4.text-center Seguridad alimentaria
              .caja-3_p
                p.mb-0 Es la condición en la que todas las personas tienen acceso físico, social y económico permanente a alimentos seguros, suficientes y nutritivos para satisfacer sus necesidades nutricionales y mantener una vida activa y saludable. Comprende dimensiones relacionadas con la disponibilidad, el acceso, la utilización, la estabilidad, la inocuidad y la calidad.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img25.png', alt="" ).m-auto
              h4.text-center Soberanía alimentaria
              .caja-3_p
                p.mb-0 Es el derecho de los pueblos, comunidades y países a definir sus políticas agrícolas y alimentarias, priorizando la producción local, los alimentos saludables y culturalmente apropiados, y el control sobre la tierra, el agua y las semillas. Fue propuesta por La Vía Campesina en 1996, durante la Cumbre Mundial sobre la Alimentación, y sitúa a productores, distribuidores y consumidores en el centro de las decisiones alimentarias.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Dimensiones de la seguridad alimentaria
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 La seguridad alimentaria comprende dimensiones que permiten analizar la disponibilidad, el acceso, el aprovechamiento, la estabilidad y las condiciones de inocuidad y calidad de los alimentos.
      p.mb-5 Las dimensiones de la seguridad alimentaria permiten caracterizar las condiciones de acceso y aprovechamiento de los alimentos:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Disponibilidad
                  p.mb-0 Existencia de alimentos suficientes y de calidad adecuada en los ámbitos local, regional o nacional para satisfacer las necesidades de la población.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img26.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Acceso
                  p.mb-0 Capacidad de las personas para adquirir alimentos mediante recursos económicos o medios físicos que permitan satisfacer sus necesidades alimentarias.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img27.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Utilización o aprovechamiento
                  p.mb-0 Forma en que el organismo aprovecha los nutrientes de los alimentos mediante una alimentación adecuada, agua salubre y condiciones sanitarias apropiadas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img28.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Estabilidad
                  p.mb-0 Continuidad del acceso a los alimentos, sin riesgo de escasez ocasionada por crisis climáticas, económicas o políticas.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img29.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Inocuidad y calidad
                  p.mb-0 Condiciones que garantizan que los alimentos sean adecuados para el consumo humano y no ocasionen daños a la salud.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img30.png', alt='' style="max-width: 500px").m-auto
      .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-0(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img31.png')})` }")
        .bloque-texto-g__texto.p-4
          p En Colombia, la política nacional de seguridad alimentaria se orienta a garantizar que la población disponga y consuma alimentos oportunamente, en cantidad y calidad adecuadas. Este propósito enfrenta desafíos relacionados con la protección de los suelos rurales y la producción sostenible. Según la FAO, el Objetivo de Desarrollo Sostenible 2 busca poner fin al hambre para 2030.
      Separador
      #t_1_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.3 Agroecosistemas
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 Los agroecosistemas son ecosistemas modificados por el ser humano para producir alimentos, fibras y otros bienes. Su funcionamiento depende de las interacciones entre organismos vivos, factores ambientales y prácticas de manejo que influyen en la sostenibilidad productiva.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img32.png', alt='' style="width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos de agroecosistemas
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Los agroecosistemas se clasifican según su diversidad, intensidad productiva y dependencia de insumos externos, lo que permite diferenciar sus formas de organización y manejo.
      p.mb-5 Los agroecosistemas se agrupan en tres categorías según sus características productivas:
      TabsC.color-acento-contenido.mb-5(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Extensivos o tradicionales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img33.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Extensivos o tradicionales
              p.mb-0 Integran policultivos y sistemas agroforestales o silvopastoriles, caracterizados por su diversidad de especies y baja dependencia de insumos externos.
        .py-3.py-md-4(titulo="Intensivos o convencionales")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img34.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Intensivos o convencionales
              p.mb-0 Se caracterizan por monocultivos mecanizados y una alta dependencia de agroquímicos y agua de riego para mantener la producción.
        .py-3.py-md-4(titulo="Agroecológicos o biointensivos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t1/img35.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Agroecológicos o biointensivos
              p.mb-0 Integran agricultura, ganadería y actividades forestales en sistemas diversificados que buscan reproducir el funcionamiento de los ecosistemas naturales.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Características de los agroecosistemas
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 Los agroecosistemas presentan características relacionadas con su delimitación, el intercambio de recursos y la intervención humana necesaria para mantener su funcionamiento productivo.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t1/img36.png', alt='' style="width: 500px").m-auto
      p.mb-5 Las principales características de los agroecosistemas son las siguientes:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img37.png", alt="" style="width: 250px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Límite socioecológico").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 El agroecosistema está delimitado por condiciones bioclimáticas y límites de propiedad o manejo establecidos por el ser humano, que determinan el espacio productivo.
            .row(titulo="Entradas y salidas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Recibe recursos como agua, semillas y trabajo, y genera productos como alimentos y biomasa, además de impactos ambientales asociados con la producción.
            .row(titulo="Subsidios de energía").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Requiere intervención humana continua y aportes adicionales de energía para mantener su estructura y funcionamiento productivo, a diferencia de los ecosistemas naturales.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Componentes sistémicos de los agroecosistemas
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Los agroecosistemas integran elementos vivos, factores ambientales y prácticas humanas que interactúan y condicionan los procesos ecológicos y productivos.
      p.mb-5 Los componentes sistémicos se clasifican según su naturaleza y función:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img38.png', alt="" ).m-auto
              h4.text-center Componentes bióticos
              .caja-3_p
                p.mb-0 Incluyen cultivos, animales domésticos, árboles, insectos y microorganismos del suelo presentes en el agroecosistema.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img39.png', alt="" ).m-auto
              h4.text-center Componentes abióticos
              .caja-3_p
                p.mb-0 Comprenden factores no vivos como clima, luz solar, agua, temperatura y nutrientes del suelo.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img40.png', alt="" ).m-auto
              h4.text-center Intervención humana
              .caja-3_p
                p.mb-0 Abarca prácticas de manejo como riego, fertilización, siembra y cosecha, que regulan la producción.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Áreas sensibles y biodiversidad predial
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img41.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las áreas sensibles son zonas vulnerables a la degradación, mientras que la biodiversidad predial comprende los organismos presentes en una unidad productiva, incorporados deliberadamente o establecidos naturalmente.
      p.mb-5 Estos elementos permiten caracterizar las condiciones ecológicas del predio:
      .tarjeta--container.row.justify-content-center.mb-5.m-0(data-aos="zoom-in")
        .col-xl-6.col-md-10.tarjeta.color-acento-contenido.p-5.mb-4.mb-lg-0.text-white
          .row.d-flex.align-items-end.mb-4
            .col-xl-auto.mb-3.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t1/img42.svg', alt='' style="max-width: 100px")
            .col-xl
              h2.mb-0 Áreas sensibles
          p.mb-0 Son zonas vulnerables a la degradación, como nacientes de agua, rondas hídricas, pendientes propensas a la erosión y parches de bosque nativo.
        .col-xl-6.col-md-10.tarjeta.color-primario.p-5
          .row.d-flex.align-items-end.mb-4
            .col-xl-auto.mb-3.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t1/img43.svg', alt='' style="max-width: 100px")
            .col-xl
              h2.mb-0 Biodiversidad predial
          p.mb-0 Comprende las especies animales, vegetales y microorganismos que coexisten en una finca, considerando la escala local de gestión agrícola y ganadera.
      p.mb-5 La biodiversidad predial se clasifica según el origen de las especies presentes:
      .row.justify-content-center.mb-0
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img44.png', alt="" ).m-auto
              h4.text-center Biodiversidad planificada o introducida
              .caja-3_p
                p.mb-0 Incluye especies incorporadas por el productor para fines económicos o de subsistencia, como cultivos, ganado, árboles frutales y pastos sembrados.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img45.png', alt="" ).m-auto
              h4.text-center Biodiversidad asociada o silvestre
              .caja-3_p
                p.mb-0 Comprende especies establecidas naturalmente, como aves, polinizadores, insectos benéficos, microorganismos, malezas nativas y árboles espontáneos.
      Separador
      #t_1_4.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 1.4 Unidad Productiva Agroecológica (UPA)
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img46.png')})` }")
        .bloque-texto-g__texto.p-4
          p La Unidad Productiva Agroecológica (UPA) es un sistema agrícola, pecuario o mixto gestionado como unidad económica y socioambiental, generalmente una finca o predio familiar. Integra principios agroecológicos para producir alimentos, aprovechar los recursos naturales y fortalecer la sostenibilidad social, económica y ecológica, reduciendo la dependencia de insumos químicos sintéticos.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Características principales de la UPA
      .caja-4(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t1/img47.png', alt='' style="width: 500px").m-auto
          .col-xl.caja-4_p
            p.mb-0 Las unidades productivas agroecológicas se caracterizan por integrar prácticas que favorecen la conservación del suelo, el aprovechamiento de los recursos y la diversificación agrícola. Estas condiciones contribuyen a fortalecer la autonomía alimentaria y la sostenibilidad productiva.
      p.mb-5 Las principales características de una UPA se relacionan con el manejo sostenible de sus recursos:
      .bg-slider.mb-5
        .px-5
          .ajuste-slider(data-aos="zoom-in")
            SlyderA(tipo="b")
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Ciclaje de nutrientes
                  p.mb-0 Transforma los residuos orgánicos de plantas y animales en abonos que enriquecen el suelo y favorecen el aprovechamiento de nutrientes.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img48.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Diversidad de cultivos
                  p.mb-0 Combina especies mediante asociaciones y rotaciones para favorecer el control natural de plagas y evitar el predominio de monocultivos.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img49.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Soberanía alimentaria
                  p.mb-0 Promueve el autoabastecimiento familiar o comunitario y la generación de excedentes para su comercialización en mercados locales.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img50.png', alt='' style="max-width: 500px").m-auto
              .row.justify-content-center.align-items-center
                .col-xl-6.mb-4
                  h4 Uso eficiente del agua y la tierra
                  p.mb-0 Protege las fuentes hídricas y conserva la vida del suelo mediante prácticas de manejo con mínima intervención.
                .col-xl-6
                  figure
                    img(src='@/assets/curso/temas/t1/img51.png', alt='' style="max-width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Entorno y factores de la UPA
      p.mb-5 El funcionamiento de una UPA depende de las interacciones internas del predio y de las condiciones externas que influyen en su producción. Su caracterización comprende el microentorno, el macroentorno y los factores ambientales y climáticos.
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img52.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 El entorno de la UPA se clasifica según el origen y alcance de sus interacciones:
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img53.png', alt="" ).m-auto
              h4.text-center Microentorno
              .caja-3_p
                p.mb-0 Comprende las interacciones directas dentro del predio, entre el suelo, la vegetación, los animales y la familia productora. Estos componentes participan en el funcionamiento cotidiano del sistema agroecológico.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t1/img54.png', alt="" ).m-auto
              h4.text-center Macroentorno
              .caja-3_p
                p.mb-0 Incluye factores externos de carácter sociopolítico, económico y ambiental, como la comunidad, la cuenca hidrográfica, el acceso a mercados, las políticas públicas y el cambio climático.
      p.mb-5 La caracterización de la UPA también considera los siguientes factores:
      .tarjeta--container.row.justify-content-center.mb-5.m-0(data-aos="zoom-in")
        .col-xl-6.col-md-10.tarjeta.color-acento-contenido.p-5.mb-4.mb-lg-0.text-white
          .row.d-flex.align-items-end.mb-4
            .col-xl-auto.mb-3.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t1/img55.svg', alt='' style="max-width: 100px")
            .col-xl
              h2.mb-0 Factores ambientales
          p.mb-0 Comprenden el tipo y la profundidad del suelo, la topografía, la cobertura vegetal, la fauna benéfica, la disponibilidad de fuentes hídricas y la calidad del agua. Estas condiciones permiten caracterizar los recursos naturales del predio.
        .col-xl-6.col-md-10.tarjeta.color-primario.p-5
          .row.d-flex.align-items-end.mb-4
            .col-xl-auto.mb-3.mb-lg-0(data-aos="fade-right")
              figure
                img(src='@/assets/curso/temas/t1/img56.svg', alt='' style="max-width: 100px")
            .col-xl
              h2.mb-0 Factores climáticos
          p.mb-0 Incluyen la precipitación, la temperatura media, la oscilación térmica, la humedad relativa, el brillo solar, los vientos predominantes y los eventos extremos, como heladas y sequías, que influyen en las condiciones productivas.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Procedimientos de validación de componentes ambientales y productivos
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t1/img57.png')})` }")
        .bloque-texto-g__texto.p-4
          p La validación de los componentes ambientales y productivos permite caracterizar las condiciones de una UPA mediante procedimientos participativos, pruebas de campo y seguimiento de indicadores. Estas actividades aportan información para valorar el suelo, la biodiversidad y la sostenibilidad del sistema.
      p.mb-5 Los procedimientos de validación comprenden las siguientes actividades:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t1/img58.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Diagnóstico participativo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Consiste en identificar y representar los recursos de la comunidad y la finca mediante croquis que comparan las condiciones actuales con las deseadas. Favorece la participación de los productores en la caracterización del predio.
            .row(titulo="Evaluación de la calidad del suelo").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Comprende pruebas rápidas de campo para valorar la infiltración, la estructura y la presencia de lombrices. También incluye la prueba de la botella para determinar la textura y el uso de un kit para medir el pH.
            .row(titulo="Monitoreo de biodiversidad y plagas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Incluye el uso de trampas cromáticas o de luz, el conteo de polinizadores y la utilización de índices de parasitismo. Estos procedimientos permiten obtener información sobre los organismos presentes en el sistema productivo.
            .row(titulo="Indicadores de sostenibilidad").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Permiten evaluar periódicamente la productividad, estabilidad, resiliencia, adaptabilidad y equidad de la UPA. La metodología MESMIS constituye un referente para comparar estas condiciones y analizar su evolución a lo largo del tiempo.
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Se invita a reproducir el siguiente pódcast para profundizar en las características de las unidades productivas agroecológicas, sus factores ambientales y procedimientos de valoración:
      .row.align-items-center.m-0.mb-0
        .col-xl
          .row.align-items-center.justify-content-center.caja-5(data-aos="zoom-in")
            .col-auto.mb-4.mb-lg-0
              figure(data-aos="fade-right")
                img(src="@/assets/curso/temas/t1/img59.svg" style="max-width: 220px").m-auto
            .col
              h4.mb-4 Pódcast
              TarjetaAudio.color-acento-contenido.mb-4(
                  texto="&quot;Unidad Productiva Agroecológica: características, entorno y valoración de sus componentes&quot;"
                  :audio="audio1"
                  @audio-hover="mostrarIndicadorTarjetaAudio = false"
                )
                  .indicador--click(v-if="mostrarIndicadorTarjetaAudio")
        .col-xl-auto.d-none.d-xl-block
          figure(data-aos="fade-left")
            img(src="@/assets/curso/temas/t1/img60.png" style="max-width: 510px").m-auto

</template>

<script>
import audio1 from '@/assets/curso/temas/t1/audios/audio-ej.mp3'
export default {
  name: 'Tema1',
  data: () => ({
    audio1,
    mostrarIndicadorTarjetaAudio: true,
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
