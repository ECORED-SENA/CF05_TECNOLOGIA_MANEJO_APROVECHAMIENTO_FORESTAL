<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>

</template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Cuestionario sobre agroecología, suelos, fuentes hídricas y seguridad en campo',
      titulo: 'Cuestionario',
      introduccion:
        '<b>Objetivo:</b> evaluar los conocimientos adquiridos sobre los principios agroecológicos, las características y propiedades del suelo, la valoración de las fuentes hídricas y las medidas de seguridad y salud en el trabajo, mediante un cuestionario de selección múltiple.',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Cuál práctica corresponde al principio agroecológico de reciclaje de nutrientes?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Incrementar los fertilizantes externos en cada ciclo agrícola.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Retirar los residuos orgánicos para dejar despejado el suelo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Reincorporar los residuos orgánicos como abono para el suelo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Reemplazar la rotación de cultivos por siembras uniformes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 2,
          texto: '¿Qué caracteriza el diálogo de saberes en la agroecología?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Articular conocimientos científicos con saberes tradicionales.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Priorizar los criterios técnicos sin consultar a la comunidad.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Aplicar prácticas externas sin atender las condiciones locales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Sustituir los conocimientos campesinos por protocolos únicos.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 3,
          texto:
            '¿Cuál ejemplo corresponde a la biodiversidad asociada o silvestre de un predio?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Árboles frutales incorporados para la producción comercial.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Animales de granja seleccionados para el manejo productivo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Pastos sembrados para alimentar el ganado de la unidad.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Polinizadores silvestres que llegan naturalmente al predio.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 4,
          texto:
            '¿Qué condición corresponde al macroentorno de una Unidad Productiva Agroecológica?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La actividad de las lombrices en el suelo del predio.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El acceso a mercados y las políticas públicas del entorno.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La distribución del ganado dentro de la finca familiar.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La asociación de cultivos establecida en cada parcela.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 5,
          texto:
            '¿Qué procedimiento permite valorar periódicamente la sustentabilidad de una UPA?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Comparar solamente el costo de los insumos adquiridos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Registrar únicamente los ingresos obtenidos por las ventas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Medir exclusivamente la cosecha de un cultivo principal.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Aplicar indicadores MESMIS para valorar la sustentabilidad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 6,
          texto: '¿Qué función cumple el aire como componente del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Aportar directamente los nutrientes orgánicos a las raíces.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Aumentar la proporción de arcilla en el perfil del terreno.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Permitir la respiración de raíces y organismos del suelo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Sustituir la humedad necesaria para la vida de las plantas.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 7,
          texto:
            '¿Qué práctica tradicional aporta indicios sobre la actividad biológica del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Registrar la pendiente del terreno mediante una nivelación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Enterrar fibras naturales y valorar su descomposición posterior.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Determinar la salinidad del suelo con una sonda electrónica.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Calcular el volumen de agua que circula por una quebrada.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 8,
          texto: '¿Qué característica identifica al horizonte E del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El lavado de arcillas y óxidos que suele aclarar la capa.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'La presencia de roca consolidada sin alteración significativa.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'La concentración de materia orgánica en la capa superficial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La acumulación de minerales en una capa de color oscuro.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 9,
          texto:
            '¿Qué tipo de suelo está asociado con materiales originados por actividad volcánica?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Andisol, formado a partir de materiales de origen volcánico.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Aridisol, relacionado con ambientes de muy baja precipitación.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Entisol, reconocido por horizontes con escaso desarrollo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Histosol, asociado con acumulaciones de materia orgánica.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 10,
          texto:
            '¿Qué práctica favorece la conservación y el cuidado del suelo?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Mantener el suelo desnudo entre los ciclos productivos.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Eliminar la vegetación que protege las laderas del predio.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Concentrar el tránsito de maquinaria sobre áreas húmedas.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Conservar la cobertura vegetal y prevenir la contaminación.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 11,
          texto:
            '¿Cuál de las siguientes corresponde a una fuente hídrica lótica?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Las lagunas y los embalses con corriente reducida.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Los acuíferos que circulan por poros de las rocas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Los ríos y las quebradas con movimiento continuo.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La lluvia y la niebla presentes en la atmósfera.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 12,
          texto:
            '¿Qué indicador se utiliza en una valoración biológica de la calidad hídrica?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El nivel del agua registrado con limnímetros de campo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La comunidad de macroinvertebrados acuáticos del lugar.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'La velocidad del agua registrada con molinetes de campo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La temperatura del agua medida con sondas digitales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 13,
          texto: '¿Para qué se construyen las amunas o zanjas de recarga?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Para almacenar agua superficial en depósitos excavados.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Para infiltrar agua de lluvia captada en zonas altas.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Para medir el caudal con estructuras de geometría fija.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Para recoger descargas mediante recipientes graduados.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 14,
          texto: '¿Cómo se calcula el caudal mediante el método volumétrico?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Dividiendo el volumen recogido entre el tiempo de llenado.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Multiplicando la altura del agua por la longitud del cauce.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Dividiendo la velocidad superficial entre el área del cauce.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Multiplicando la profundidad por el nivel de oxígeno.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 15,
          texto:
            '¿Cómo debe almacenarse el electrodo de pH según el procedimiento descrito?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Guardarlo completamente seco dentro de una funda limpia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Dejarlo sumergido en agua corriente durante el almacenaje.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Envolverlo en un paño seco después de cada medición.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Mantenerlo en solución de almacenamiento de KCl 3 M.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 16,
          texto:
            '¿Cuándo deben identificarse los peligros asociados con una labor de campo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Únicamente después de finalizar cada labor programada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Solo cuando se presenta un accidente durante el trabajo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Antes de iniciar las actividades y de forma continua.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Una vez concluida toda la jornada de trabajo de campo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 17,
          texto:
            '¿Cuál es una medida ergonómica adecuada para levantar una carga?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Extender los brazos mientras se levanta una carga.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Flexionar la espalda y sostener la carga lejos del cuerpo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Girar el tronco mientras se eleva una carga pesada.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Doblar las rodillas y mantener la carga cerca del cuerpo.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 18,
          texto:
            '¿Qué medida contribuye a prevenir riesgos por microorganismos durante el trabajo de campo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Utilizar únicamente gafas de seguridad frente a bacterias.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Emplear guantes impermeables y lavarse bien las manos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Caminar por terrenos húmedos sin protección para los pies.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Evitar la higiene de manos al terminar las tareas de campo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 19,
          texto:
            '¿Quién debe suministrar los elementos de protección individual utilizados en campo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'El empleador, gratuitamente y con mantenimiento periódico.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'La comunidad, únicamente cuando se realiza una campaña.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El trabajador, mediante la compra de sus propios equipos.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'El proveedor, sin responsabilidad de reposición posterior.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
        {
          id: 20,
          texto:
            '¿Qué práctica forma parte de los protocolos de bioseguridad en campo?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Guardar las herramientas sin limpiarlas después de usarlas.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Continuar el trabajo con heridas abiertas sin protegerlas.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Limpiar herramientas y botas para frenar la propagación de patógenos.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Omitir el lavado de manos cuando no haya agua corriente.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto: '¡Muy bien! Ha acertado la respuesta.',
          mensaje_incorrecto: 'Lo sentimos, su respuesta no es la correcta.',
        },
      ],
      mensaje_final_aprobado: '¡Excelente! Ha superado la actividad.',
      mensaje_final_reprobado:
        'Le recomendamos volver a revisar el componente formativo e intentar nuevamente la actividad didáctica.',
    },
  }),
}
</script>
