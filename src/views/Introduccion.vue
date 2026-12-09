<template lang="pug">
  .curso-main-container.introduccion
    BannerInterno
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
      .titulo-principal.color-acento-contenido
        .titulo-principal__numero
          span
            i.fas.fa-info
        h1 Introducción
      .bloque-texto-g.bloque-texto-g--inverso.color-secundario.p-3.p-sm-4.p-md-5.mb-5(data-aos="zoom-in")
        .bloque-texto-g__img(
          :style="{ backgroundImage: `url(${require_src('@/assets/curso/temas/intro/img1.png')})` }")
        .bloque-texto-g__texto.p-4
          p El diagnóstico del suelo en una unidad productiva agroecológica constituye una base para comprender sus condiciones y orientar el manejo sostenible de los cultivos. Desde la agroecología, este proceso integra conocimientos ancestrales y criterios técnicos para reconocer el suelo como un sistema vivo, dinámico y diverso, cuyas propiedades físicas, químicas y biológicas influyen en la fertilidad y el equilibrio del entorno.
      .row.justify-content-center.align-items-center.mb-0
        .col-xl-auto.col-md-9.mb-4.mb-lg-0(data-aos="fade-right")
          figure
            img(src='@/assets/curso/temas/intro/img2.png', alt=''  style="width: 500px").m-auto
        .col-xl
          .caja-1.mb-3(data-aos="fade-left")
            p.mb-0 La valoración de estas propiedades combina indicadores tradicionales, como el color, la textura, el olor, la presencia de lombrices y las plantas indicadoras, con herramientas de medición y análisis. También considera la estructura del suelo, sus horizontes, la materia orgánica y la retención de humedad. El reconocimiento del relieve, la erosión y las fuentes hídricas contribuye a comprender las relaciones entre el suelo, el agua y las actividades productivas.
          .row
            .col-xl-auto.d-none.d-xl-block(data-aos="zoom-in")
              figure
                img(src='@/assets/curso/temas/intro/img3.svg', alt='' style="width: 80px").m-auto
            .col-xl
              p.mb-0 Esta caracterización permite identificar fortalezas y posibles afectaciones de la unidad productiva, así como fundamentar decisiones sobre abonos orgánicos, rotación de cultivos, abonos verdes y cobertura del suelo. Asimismo, incorpora prácticas ancestrales de manejo hídrico y medidas de seguridad y salud en el trabajo durante las labores de campo, favoreciendo la conservación de los recursos y la sostenibilidad de la producción agroecológica.

</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
