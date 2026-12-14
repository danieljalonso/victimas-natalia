// ============================================================
//  CONFIGURACIÓN DE LA WEB — aquí editas todo lo tuyo
// ============================================================
window.CONFIG = {
  // Datos de tu proyecto de Supabase (Project Settings → API / API Keys).
  // La clave pública (publishable/anon) PUEDE estar en el código: la seguridad
  // la ponen las reglas del archivo supabase.sql. NUNCA pongas aquí la "secret"/"service_role".
  SUPABASE_URL: "https://zmzywseymkledbdzazvg.supabase.co",
  SUPABASE_KEY: "sb_publishable_oRK_4l-_qHgQy7FjG5e3iw_xaLIUC-l",

  // Textos de la asociación. Puedes usar HTML sencillo (<b>, <i>, <br>, <ul><li>…).
  asociacion: {
    nombre: "Asociación de Víctimas de Natalia",
    lema: "Juntos somos más fuertes. Separados, también nos vacila.",
    fundacion: "Fundada en 2026",

    deQueTrata: `
      La <b>Asociación de Víctimas de Natalia</b> nace con el propósito de dar voz a
      todas aquellas personas que, en algún momento, han sido objeto de los comentarios
      de nuestra conocida Natalia.<br><br>
      A través de esta plataforma recogemos las firmas de quienes se suman a la causa,
      con un objetivo claro: que Natalia tome conciencia del alcance real de sus palabras
      y del número de personas que se han visto afectadas por ellas.
    `,

    porQue: `
      Durante demasiado tiempo, los comentarios de Natalia han sido aceptados como parte
      del día a día. Sin embargo, el número de afectados no ha dejado de crecer, tanto
      dentro como fuera del aula.<br><br>
      Creemos que ha llegado el momento de unirnos y hacer visible una realidad compartida
      por muchos. Porque cada firma cuenta, y juntos somos más difíciles de ignorar.
    `,

    objetivos: `
      <ul>
        <li>Luchar contra las críticas de Natalia</li>
        <li>Concienciar a Natalia para que deje de meterse con nosotros</li>
        <li>Saber que no estás solo en este infierno</li>
	<li>Ofrecer ayuda a las presentes y futuras víctimas</li>
      </ul>
    `,
  },

  // Opciones del check «¿De qué la conoces?». Cámbialas libremente.
  opcionesConoces: ["Compañero/a de clase", "Profe", "Amigo/a", "Otro"],
};
