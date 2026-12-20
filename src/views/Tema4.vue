<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span 4
        h1 Normativa de seguridad y salud en el trabajo
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p La seguridad y salud en el trabajo (SST) comprende medidas orientadas a prevenir accidentes y enfermedades durante las actividades de campo. Su aplicación requiere identificar peligros, evaluar riesgos y establecer controles adecuados para proteger al personal frente a condiciones ergonómicas, biológicas y ambientales presentes en las unidades productivas agroecológicas.
      #t_4_1.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.1 Gestión de riesgos laborales en campo
      .caja-4(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl-auto
            figure
              img(src='@/assets/curso/temas/t4/img2.png', alt='' style="width: 500px").m-auto
          .col-xl.caja-4_p
            p.mb-0 La gestión de riesgos laborales permite identificar las condiciones que pueden afectar la seguridad y salud de los trabajadores durante las labores de campo. Comprende la evaluación de peligros, la aplicación de controles preventivos y la adopción de prácticas ergonómicas para reducir la exposición a factores de riesgo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Identificación de peligros y medidas de control
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 La identificación de peligros es fundamental para prevenir accidentes y enfermedades laborales. El marco de seguridad y salud en el trabajo establece la evaluación continua de los riesgos, la capacitación del personal y la implementación de medidas de control según las condiciones de cada actividad.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t4/img3.png', alt='' style="width: 500px").m-auto
      p.mb-5 La prevención de riesgos laborales comprende las siguientes acciones:
      .row.align-items-center.mb-5
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t4/img4.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Identificación y evaluación de peligros").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 La matriz de identificación de peligros permite evaluar continuamente las condiciones laborales y los factores de riesgo específicos antes de iniciar las actividades de campo.
            .row(titulo="Jerarquía de controles").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Las medidas preventivas se organizan en eliminación del peligro, sustitución, controles de ingeniería, controles administrativos y elementos de protección individual (EPI), según el nivel de riesgo.
            .row(titulo="Capacitación y responsabilidades").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Los trabajadores deben recibir capacitación sobre los riesgos y las medidas preventivas. El empleador debe suministrar gratuitamente los EPI y garantizar su mantenimiento y reposición.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Ergonomía y manipulación manual de cargas
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Las labores de campo pueden generar sobreesfuerzos, movimientos repetitivos y posturas forzadas que afectan la salud musculoesquelética. La aplicación de principios ergonómicos contribuye a prevenir lesiones durante la manipulación de cargas y la ejecución de actividades prolongadas.
      p.mb-5 Las principales medidas ergonómicas contribuyen a reducir los esfuerzos físicos durante el trabajo:
      .row.align-items-center.mb-5
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-right")
            .row(titulo="Levantamiento seguro").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Flexionar las rodillas, mantener la espalda recta y aproximar la carga al cuerpo antes de levantarla.
            .row(titulo="Manipulación de cargas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Respetar los límites de peso aplicables y solicitar apoyo mecánico o de otra persona cuando sea necesario.
            .row(titulo="Posturas neutras").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Alternar posiciones y evitar la flexión prolongada o torsión constante de la columna durante las labores de campo.
        .col-xl-auto(data-aos="fade-left")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t4/img5.png", alt="" style="width: 250px").m-auto
      p.mb-5 Las pausas activas permiten reducir la tensión muscular acumulada durante las jornadas de trabajo:
      .row.justify-content-center.mb-5
        .col-xl-5.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t4/img6.png', alt="" ).m-auto
              h4.text-center Realización de micropausas
              .caja-3_p
                p.mb-0 Realizar pausas de 3 a 5 minutos por cada hora de trabajo continuo.
        .col-xl-5.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t4/img7.png', alt="" ).m-auto
              h4.text-center Estiramientos musculares
              .caja-3_p
                p.mb-0 Ejecutar movimientos de estiramiento dirigidos a la zona lumbar, los isquiotibiales, el cuello, las muñecas y los hombros para aliviar la tensión acumulada.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Riesgos biológicos en campo
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img8.png')})` }")
        .bloque-texto-g__texto.p-4
          p Las actividades desarrolladas en entornos agroecológicos pueden exponer al personal a microorganismos, fauna ponzoñosa y vectores transmisores de enfermedades. La identificación de estos peligros, sus vías de entrada y las medidas de protección permite prevenir riesgos durante las labores de campo.
      p.mb-5 Los principales riesgos biológicos se clasifican según sus agentes, vías de entrada y medidas de control:
      .row.justify-content-center.mb-0
        .col-xl-10
          .titulo-sexto.color-acento-contenido.mb-2(data-aos="fade-right")
            h5 Tabla 2.
            span Riesgos biológicos en campo
          .tabla-a(data-aos="zoom-in")
            table
              thead
                tr
                  th.ajuste-border-tabla.texto-left Categoría
                  th.ajuste-border-tabla.texto-left Agentes de riesgo
                  th.ajuste-border-tabla.texto-left Vía de entrada
                  th.texto-left Medidas directas de control
              tbody
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Microorganismos
                  td.ajuste-border-tabla.texto-left Bacterias, hongos, virus y parásitos presentes en el suelo, en el agua no tratada o en la materia orgánica.
                  td.ajuste-border-tabla.texto-left Cutánea (cortes y abrasiones), inhalatoria y digestiva.
                  td.texto-left Usar guantes impermeables, lavarse las manos y consumir agua potable.
                tr
                  td.ajuste-border-tabla.texto-left.text-weight-bold Fauna ponzoñosa
                  td.ajuste-border-tabla.texto-left Serpientes, escorpiones, arañas, abejas y avispas.
                  td.ajuste-border-tabla.texto-left Inoculación mediante picaduras o mordeduras.
                  td.texto-left Inspeccionar previamente el área, utilizar polainas o botas altas y evitar introducir las manos en agujeros.
                tr.ajuste-color-tabla
                  td.ajuste-border-tabla.texto-left.text-weight-bold Vectores
                  td.ajuste-border-tabla.texto-left Mosquitos, garrapatas y pulgas, transmisores de dengue, malaria, fiebre amarilla y enfermedad de Lyme.
                  td.ajuste-border-tabla.texto-left Transcutánea.
                  td.texto-left Utilizar repelentes de insectos (DEET o icaridina), ropa de manga larga y realizar una revisión corporal después de la jornada.
      Separador
      #t_4_2.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.2 Elementos de Protección Individual (EPI)
      .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img9.png')})` }")
        .bloque-texto-g__texto.p-4
          p Los Elementos de Protección Individual (EPI) constituyen la última barrera de protección frente a los riesgos laborales que no han podido eliminarse mediante otras medidas de control. Su selección depende de las condiciones del terreno, los peligros identificados y las actividades realizadas durante el trabajo de campo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Tipos y características de los EPI para campo
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img14.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Los EPI protegen diferentes partes del cuerpo frente a golpes, partículas, agentes biológicos y condiciones ambientales. Su utilización debe responder a los riesgos específicos de cada actividad, considerando las características técnicas de los elementos y su adecuado estado de conservación. Los principales elementos de protección para las actividades de campo son los siguientes:
      TabsC.color-acento-contenido.mb-0(data-aos="zoom-in")
        .py-3.py-md-4(titulo="Protección de cabeza y rostro")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img10.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Protección de cabeza y rostro
              p.mb-0 Casco tipo I con barboquejo para terrenos irregulares y sombreros con protección ultravioleta (UV) para la nuca.
        .py-3.py-md-4(titulo="Protección visual")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img11.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Protección visual
              p.mb-0 Gafas de policarbonato resistentes a impactos y partículas, con filtro UV, claras para sombra y oscuras para exposición solar.
        .py-3.py-md-4(titulo="Protección respiratoria")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img12.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Protección respiratoria
              p.mb-0 Respiradores con filtros N95, FFP2 o P100, según la exposición a polvo, polen o esporas de hongos.
        .py-3.py-md-4(titulo="Protección de manos")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img13.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Protección de manos
              p.mb-0 Guantes de carnaza o vaqueta para manipular vegetación y herramientas; de nitrilo o caucho para contacto con agua contaminada.
        .py-3.py-md-4(titulo="Protección de pies")
          .row.justify-content-center.align-items-center
            .col-xl-5.order-2.order-lg-1
              figure
                img(src='@/assets/curso/temas/t4/img14.png', alt="" ).m-auto
            .col-xl-7.order-1.order-lg-2.mb-4.mb-lg-0
              h4.txt--purpura.mb-4 Protección de pies
              p.mb-0 Botas con puntera reforzada, suela antideslizante y caña alta, de cuero tratado, caucho o PVC, según las condiciones del terreno.
      Separador
      #t_4_3.titulo-segundo.color-acento-contenido(data-aos="fade-right")
        h2 4.3 Métodos de protección y protocolos de bioseguridad
      .caja-2(data-aos="zoom-in").mb-5
        .row.align-items-center
          .col-xl.order-2.order-lg-1.caja-2_p
            p.mb-0 Los métodos de protección y los protocolos de bioseguridad permiten prevenir riesgos durante las actividades de campo. Comprenden medidas de planificación, adecuación de las zonas de trabajo, higiene personal y desinfección de herramientas. Su aplicación contribuye a reducir la exposición a agentes biológicos y condiciones ambientales que pueden afectar la salud de los trabajadores.
          .col-xl-auto.order-1.order-lg-2
            figure
              img(src='@/assets/curso/temas/t4/img15.png', alt='' style="width: 500px").m-auto
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Controles de ingeniería y administrativos
      .row.align-items-center.mb-5
        .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
          figure
            img(src='@/assets/curso/temas/t1/img18.svg', alt='' style="width: 85px").m-auto
        .col-xl
          p.mb-0 Los controles de ingeniería y administrativos comprenden medidas preventivas para organizar las actividades de campo, identificar recursos de atención médica y establecer condiciones seguras de trabajo.
      p.mb-5 Las principales medidas de protección comprenden las siguientes acciones:
      .row.justify-content-center.mb-5
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t4/img16.png', alt="" ).m-auto
              h4.text-center Planificación de rutas
              .caja-3_p
                p.mb-0 Identificar los centros médicos cercanos, la disponibilidad de sueros antiofídicos y las zonas con cobertura móvil antes de desplazarse al terreno.
        .col-xl-4.col-md-9.mb-4.mb-lg-0(data-aos="zoom-in")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t4/img17.png', alt="" ).m-auto
              h4.text-center Control vegetal e inspección
              .caja-3_p
                p.mb-0 Limpiar e inspeccionar la zona de trabajo con herramientas adecuadas antes de intervenir manualmente la cobertura vegetal.
        .col-xl-4.col-md-9(data-aos="fade-left")
          .caja-3.h-100
            .row.justify-content-center.mb-3
              .col-12
                figure.mb-4
                  img(src='@/assets/curso/temas/t4/img18.png', alt="" ).m-auto
              h4.text-center Puntos de hidratación
              .caja-3_p
                p.mb-0 Garantizar agua potable y espacios limpios con sombra para proteger al personal durante las jornadas de calor extremo.
      .titulo-tercer-nivel.mb-5(data-aos="fade-right")
        img.titulo-tercer-nivel__icon(src='@/assets/curso/temas/t1/img3.svg')
        h3.titulo-tercer-nivel__text.mb-0.px-0.py-2 Protocolo sanitario y de bioseguridad en campo
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/t4/img19.png')})` }")
        .bloque-texto-g__texto.p-4
          p El protocolo sanitario establece medidas de higiene, prevención y desinfección para reducir la exposición a agentes patógenos durante las labores de campo. Su aplicación comprende el cuidado personal y la limpieza de los elementos utilizados.
      p.mb-5 Las principales medidas sanitarias y de bioseguridad son las siguientes:
      .row.align-items-center.mb-0
        .col-xl-auto(data-aos="fade-right")
          figure.d-none.d-xl-block
            img(src="@/assets/curso/temas/t4/img20.png", alt="" style="width: 300px").m-auto
        .col-xl
          AcordionA(tipo="a" clase-tarjeta="tarjeta tarjeta--azul")(data-aos="fade-left")
            .row(titulo="Higiene de manos").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Lavarse las manos con agua y jabón antes de comer o tocarse la cara. Si no se dispone de agua corriente, utilizar gel hidroalcohólico con una concentración mínima del 70 %.
            .row(titulo="Esquema de vacunación").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Mantener actualizado el esquema de vacunación según los riesgos del área geográfica, considerando fiebre amarilla, tétanos, hepatitis A y B, y rabia cuando corresponda.
            .row(titulo="Gestión de heridas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Desinfectar y cubrir inmediatamente los cortes o abrasiones con apósitos estériles e impermeables antes de continuar las actividades de campo, cuando las condiciones permitan hacerlo de forma segura.
            .row(titulo="Desinfección de herramientas y botas").ajuste-cajaAcordion.ajuste-vineta
              p.mb-3 Limpiar las herramientas de corte y el calzado al finalizar la jornada para prevenir la dispersión de agentes patógenos o vectores hacia otras zonas.

</template>

<script>
export default {
  name: 'Tema4',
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
