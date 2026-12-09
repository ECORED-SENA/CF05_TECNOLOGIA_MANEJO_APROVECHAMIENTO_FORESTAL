<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      p La síntesis integra los conceptos principales desarrollados en el componente formativo:
      .row.justify-content-center
        .col-lg-10.mb-5.bgs.p-4.brad
          figure
            img(src="@/assets/curso/sintesis.svg", alt="El mapa conceptual sintetiza los cuatro temas del componente formativo Edafología integral: propiedades físicas, biológicas y químicas del suelo. La agroecología integra principios, tipologías, variables de análisis, diálogo de saberes, prácticas ancestrales, agroecosistemas y unidades productivas agroecológicas. La edafología general y física caracteriza los componentes, propiedades y funciones del suelo, su perfil, horizontes, relieve, tipos y procesos de erosión y conservación. Las fuentes hídricas comprenden su clasificación, características, técnicas ancestrales de valoración y manejo, y herramientas de medición. Finalmente, la normativa de seguridad y salud en el trabajo aborda la gestión de riesgos laborales en campo, los elementos de protección individual y los métodos de protección y protocolos de bioseguridad." )
        .col-auto
          a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
            .anexo__icono
              img(src="@/assets/bullets/icono-pdf.svg")
            .anexo__texto
              p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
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
