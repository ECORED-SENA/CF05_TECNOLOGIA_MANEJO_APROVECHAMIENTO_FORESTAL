export default {
  global: {
    Name: 'Edafología integral: propiedades físicas, biológicas y químicas del suelo',
    Description:
      'El diagnóstico del suelo en unidades productivas agroecológicas integra saberes ancestrales y principios de agroecología para reconocer sus propiedades físicas, químicas y biológicas. Mediante indicadores como textura, color, olor, materia orgánica, organismos del suelo y retención de agua, permite valorar sus condiciones de fertilidad y orientar prácticas de manejo sostenible.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
    imagenesDecorativasBanner: [
      {
        clases: ['banner-principal-decorativo-1', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-1.png',
      },
      {
        clases: ['banner-principal-decorativo-2', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-2.png',
      },
      {
        clases: ['banner-principal-decorativo-3', 'd-none', 'd-lg-block'],
        imagen: '@/assets/curso/portada/banner-principal-decorativo-3.png',
      },
    ],
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Agroecología',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo:
              'Principios, tipologías y variables de análisis agroecológico',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Diálogo de saberes y prácticas ancestrales',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Agroecosistemas',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Unidad Productiva Agroecológica (UPA)',
            hash: 't_1_4',
          },
        ],
      },
      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Edafología general y física',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Suelo: componentes, propiedades y funciones',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Perfil del suelo, horizontes y relieve',
            hash: 't_2_2',
          },
          {
            numero: '2.3',
            titulo: 'Tipos de suelos',
            hash: 't_2_3',
          },
          {
            numero: '2.4',
            titulo: 'Erosión y conservación del suelo',
            hash: 't_2_4',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Fuentes hídricas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '3.1',
            titulo: 'Tipos y características de fuentes hídricas',
            hash: 't_3_1',
          },
          {
            numero: '3.2',
            titulo: 'Técnicas ancestrales de valoración y manejo hídrico',
            hash: 't_3_2',
          },
          {
            numero: '3.3',
            titulo: 'Herramientas de medición',
            hash: 't_3_3',
          },
        ],
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Normativa de seguridad y salud en el trabajo',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Gestión de riesgos laborales en campo',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Elementos de Protección Individual (EPI)',
            hash: 't_4_2',
          },
          {
            numero: '4.3',
            titulo: 'Métodos de protección y protocolos de bioseguridad',
            hash: 't_4_3',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/dist.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Aforo',
      significado:
        'procedimiento técnico utilizado para medir el caudal de agua que pasa por una sección en un tiempo determinado.',
    },
    {
      termino: 'Agroecología',
      significado:
        'disciplina científica, práctica agrícola y movimiento social que aplica principios ecológicos al diseño y manejo de sistemas agroalimentarios sostenibles.',
    },
    {
      termino: 'Biodiversidad predial',
      significado:
        'variedad de especies animales, vegetales y microorganismos, tanto planificadas como asociadas, que coexisten en un predio o finca.',
    },
    {
      termino: 'Bioindicadores',
      significado:
        'organismos vivos, como plantas, insectos y macroinvertebrados, cuya presencia, abundancia o comportamiento aportan información sobre las condiciones de un ecosistema o del suelo.',
    },
    {
      termino: 'Diálogo de saberes',
      significado:
        'proceso horizontal y participativo que integra conocimientos científicos con saberes locales y tradicionales.',
    },
    {
      termino: 'Edafología',
      significado:
        'disciplina que estudia la composición, las propiedades, la dinámica y la conservación de los suelos, así como su relación con los seres vivos.',
    },
    {
      termino: 'Elementos de protección individual (EPI)',
      significado:
        'equipos o dispositivos destinados a proteger al trabajador frente a los riesgos que persisten durante las actividades de campo.',
    },
    {
      termino: 'Erosión',
      significado:
        'proceso de desgaste y transporte de materiales del suelo y las rocas por acción de agentes naturales, como el agua, el viento y el hielo.',
    },
    {
      termino: 'Fuentes lénticas',
      significado:
        'cuerpos de agua de movimiento lento o reducido, como lagos, lagunas, embalses y humedales.',
    },
    {
      termino: 'Fuentes lóticas',
      significado:
        'cuerpos de agua que presentan movimiento continuo, como ríos, quebradas y arroyos.',
    },
    {
      termino: 'Horizontes del suelo',
      significado:
        'capas diferenciadas del perfil del suelo, identificadas mediante designaciones como A, E, B y C, según sus características y procesos de formación.',
    },
    {
      termino: 'Materia orgánica',
      significado:
        'componente del suelo procedente de restos vegetales y animales en distintos estados de descomposición, que aporta nutrientes y favorece su estructura.',
    },
    {
      termino: 'Perfil del suelo',
      significado:
        'sección vertical del terreno que permite identificar las diferentes capas u horizontes del suelo, desde la superficie hacia los materiales subyacentes.',
    },
    {
      termino: 'Soberanía alimentaria',
      significado:
        'derecho de los pueblos a definir sus propias políticas agrícolas y alimentarias, priorizando la producción local y sostenible.',
    },
    {
      termino: 'Unidad Productiva Agroecológica (UPA)',
      significado:
        'sistema de producción agrícola, pecuario o mixto, gestionado como una unidad económica y socioambiental bajo principios ecológicos.',
    },
  ],
  referencias: [
    {
      referencia:
        'Baptiste, B. (2026, 23 de abril). Predial ecológico. La República.',
      link: 'https://www.larepublica.co/analisis/brigitte-baptiste-506149/predial-ecologico-4377190',
    },
    {
      referencia:
        'Bordino, J. (2025, 17 de diciembre). Relieve oceánico: qué es, características y estructura. EcologíaVerde.',
      link: 'https://ecologiaverde.elperiodico.com/relieve-oceanico-que-es-caracteristicas-y-estructura-6186.html',
    },
    {
      referencia:
        'Eraso Cruz, S. A. (2023). La importancia de los aportes de las unidades productivas agroecológicas en el desarrollo territorial y ambiental de Guadalajara de Buga [Trabajo de investigación e innovación, Corporación Universitaria Minuto de Dios]. Repositorio Institucional UNIMINUTO.',
      link: 'https://repository.uniminuto.edu/items/c8cc56a4-3f77-4960-ba11-16de9f3d04a3',
    },
    {
      referencia:
        'International Organization for Standardization. (2018). ISO 45001:2018. Sistemas de gestión de la seguridad y salud en el trabajo: requisitos con orientación para su uso.',
      link: 'https://www.iso.org/es/norma/45001',
    },
    {
      referencia:
        'La Vía Campesina. (2021, 14 de octubre). La Vía Campesina: soberanía alimentaria, una propuesta por el futuro del planeta. CLOC-Vía Campesina.',
      link: 'https://cloc-viacampesina.net/la-via-campesina-soberania-alimentaria-una-propuesta-por-el-planeta',
    },
    {
      referencia:
        'Ministerio del Trabajo. (2019, 13 de febrero). Resolución 0312 de 2019, por la cual se definen los estándares mínimos del Sistema de Gestión de la Seguridad y Salud en el Trabajo (SG-SST).',
      link: 'https://www.alcaldiabogota.gov.co/sisjur/normas/Norma1.jsp?i=82666',
    },
    {
      referencia:
        'Parisi, V., Menta, C., Gardi, C., Jacomini, C., & Mozzanica, E. (2005). Microarthropod communities as a tool to assess soil quality and biodiversity: A new approach in Italy. Agriculture, Ecosystems & Environment, 105(1–2), 323–333.',
      link: 'https://doi.org/10.1016/j.agee.2004.02.002',
    },
    {
      referencia:
        'Sposob, G. (2024, 24 de octubre). Relieve. Enciclopedia Humanidades.',
      link: 'https://humanidades.com/relieve/',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional 06 - Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Joinner Enrique Osorio Martínez',
          cargo: 'Experto temático',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Paola Alexandra Moya',
          cargo: 'Evaluadora instruccional',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Jorge David Barbosa Losada',
          cargo: 'Diseñador de contenidos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cielo Damaris Angulo Rodríguez',
          cargo: 'Desarrollador <i>full stack</i>',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Alejandro Delgado Acosta',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Cristhian Giovanni Gordillo Segura',
          cargo: 'Intérprete lenguaje de señas',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Juan Pablo Rojas Polania',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Carlos Eduardo Garavito Parada',
          cargo: 'Animador y productor multimedia',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'María Carolina Tamayo López',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'German Acosta Ramos',
          cargo: 'Locución',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Ricardo Oliveros Zambrano ',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Aixa Natalia Sendoya Fernández',
          cargo: 'Validador de recursos educativos digitales',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Daniel Ricardo Mutis Gómez',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
        {
          nombre: 'Anyerson Wilfredo Pizo Ossa',
          cargo: 'Evaluador para contenidos inclusivos y accesibles',
          centro:
            'Centro Agroempresarial y Desarrollo Pecuario - Regional Huila',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
