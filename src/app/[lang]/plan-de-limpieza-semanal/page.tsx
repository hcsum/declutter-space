import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChecklistArticleDownloads from "@/components/ChecklistArticleDownloads";
import WeeklyCleaningPlanner from "@/components/WeeklyCleaningPlanner";
import WeeklyPlanDownloads from "@/components/WeeklyPlanDownloads";
import { JsonLd } from "@/components/json-ld";
import {
  buildBreadcrumbSchema,
  buildFaqPageSchema,
  buildLanguageAlternates,
} from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };
const PATH = "/plan-de-limpieza-semanal";
const PREVIEW = "/checklists/es/plan-de-limpieza-semanal.webp";

const faqs = [
  {
    question: "¿Cómo descargo el plan de limpieza semanal en PDF?",
    answer:
      "Pulsa «Descargar plantilla en PDF (2 páginas)» y guarda el archivo. Incluye dos hojas A4: la semana repartida, con una zona por día, y la versión de fin de semana. Si prefieres tu propia versión, edita la plantilla en esta página, pulsa «Imprimir / Guardar como PDF» y elige «Guardar como PDF» en el diálogo del navegador: se imprime solo la hoja, con tus cambios y casillas.",
  },
  {
    question: "¿Hay una versión para Excel o Google Sheets?",
    answer:
      "Sí. «Descargar en Excel (CSV)» baja una hoja con las columnas día, zona y tarea, responsable y hecho. Se abre en Excel, Google Sheets o Numbers y se edita como cualquier hoja de cálculo. El archivo usa punto y coma como separador y UTF-8, así que las tildes y la ñ se ven bien. Si Excel lo muestra todo en una sola columna, ve a Datos → Texto en columnas y elige punto y coma.",
  },
  {
    question: "¿Cómo se llama esta plantilla en mi país?",
    answer:
      "Según el país se llama plantilla de limpieza semanal, hoja de limpieza, cronograma, cuadrante, rol o calendario semanal. Son el mismo documento: una tabla con el día, la zona o tarea, la persona responsable y una casilla para marcar lo hecho. Esta plantilla tiene esas cuatro columnas, así que sirve con cualquiera de esos nombres.",
  },
  {
    question: "¿Puedo cambiar los días, las tareas y los responsables?",
    answer:
      "Sí. Cada día tiene un campo editable. Mueve el texto de una tarea al día que prefieras y añade el nombre de la persona responsable. La plantilla es un punto de partida; puedes sustituir o eliminar cualquier tarea.",
  },
  {
    question: "¿Qué versión uso si trabajo toda la semana?",
    answer:
      "La versión de fin de semana deja el mantenimiento básico entre semana y agrupa la limpieza en dos bloques. Si el fin de semana tampoco está libre, usa la versión repartida y reduce cada zona a una tarea de diez minutos.",
  },
  {
    question: "¿Se guarda el plan para la semana siguiente?",
    answer:
      "El editor no guarda nada al recargar o cerrar la página: los cambios y las casillas viven solo en la pestaña abierta. Descarga tu plan en PDF o en Excel antes de salir si quieres conservarlo. No necesitas cuenta y tus notas no se envían al servidor.",
  },
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if ((await params).lang !== "es") return {};
  return {
    title: "Plan de limpieza semanal: plantilla para imprimir (PDF y Excel)",
    description:
      "Plantilla de limpieza semanal en PDF y Excel: reparte una zona por día o concentra todo el fin de semana. Descarga, edita e imprime gratis, sin registro.",
    alternates: buildLanguageAlternates("es", PATH),
  };
}

export default async function Page({ params }: Props) {
  if ((await params).lang !== "es") notFound();
  return (
    <main className="min-h-screen bg-[#f3f4ec] px-5 pb-20 pt-24 text-[#1a1c18] md:px-8">
      <JsonLd data={buildFaqPageSchema(faqs)} />
      <JsonLd
        data={buildBreadcrumbSchema("es", [
          { name: "Inicio", path: "/" },
          { name: "Rutina de limpieza", path: "/rutina-de-limpieza-del-hogar" },
          { name: "Plan semanal para imprimir", path: PATH },
        ])}
      />
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-[2rem] bg-white px-6 py-10 shadow-sm ring-1 ring-black/5 md:px-10 md:py-14">
          <p className="text-xs font-bold uppercase tracking-widest text-[#59615d]">
            Plantilla gratuita · sin registro · PDF y Excel
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold tracking-[-0.05em] text-[#002d1c] md:text-6xl">
            Plan de limpieza semanal para imprimir
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#414844]">
            Una semana visible, tareas concretas y espacio para repartirlas.
            Elige entre limpiar un poco cada día o concentrar las zonas el fin
            de semana. Descarga la plantilla en blanco, o edítala aquí y guarda
            tu propia versión.
          </p>
          <p className="mt-4 max-w-3xl leading-7 text-[#59615d]">
            Según el país, esta misma hoja se llama plantilla, hoja de limpieza,
            cronograma, cuadrante, rol o calendario semanal. Los nombres cambian;
            las columnas no: día, zona o tarea, responsable y hecho.
          </p>
          <WeeklyPlanDownloads />
          <p className="mt-4 text-sm leading-6 text-[#59615d]">
            2 páginas A4 · versión entre semana y fin de semana · sin cuenta.
          </p>
        </section>

        <WeeklyCleaningPlanner />

        <section
          id="descargar"
          className="scroll-mt-24 rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8"
        >
          <h2 className="text-2xl font-bold text-[#002d1c] md:text-3xl">
            La plantilla en PDF y en Excel
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-[280px_1fr] md:items-start">
            <Image
              src={PREVIEW}
              alt="Primera página de la plantilla de limpieza semanal en PDF: la semana repartida en zonas, con casillas y campo de responsable"
              width={960}
              height={1358}
              sizes="(min-width: 768px) 280px, 80vw"
              className="mx-auto h-auto w-full max-w-[280px] rounded-sm shadow-md"
            />
            <div>
              <h3 className="text-xl font-bold text-[#002d1c]">
                PDF: dos hojas, una para cada forma de limpiar
              </h3>
              <p className="mt-2 leading-7 text-[#414844]">
                La primera hoja reparte una zona por día y deja espacio para el
                repaso diario y una tarea del mes. La segunda concentra la
                limpieza en dos bloques de fin de semana. Las dos llevan
                casillas, un campo de responsable y líneas para notas, y se
                imprimen en A4 sin ajustar nada.
              </p>
              <h3 className="mt-6 text-xl font-bold text-[#002d1c]">
                Excel (CSV): la misma tabla, editable
              </h3>
              <p className="mt-2 leading-7 text-[#414844]">
                El botón de Excel descarga un CSV con las mismas cuatro columnas,
                listo para editar en Excel, Google Sheets o Numbers: cambia
                tareas, añade filas por habitación o pon el nombre de quien
                limpia cada día. Usa el punto y coma como separador y UTF-8, así
                que las tildes y la ñ se ven bien. Si Excel lo abre todo en una columna, ve a
                Datos → Texto en columnas y elige punto y coma.
              </p>
              <p className="mt-4 leading-7 text-[#414844]">
                Si ya has editado la plantilla en el editor de arriba, el botón
                «Descargar mi plan en Excel» guarda tu versión, con los cambios y
                sin volver a escribirla.
              </p>
              <WeeklyPlanDownloads />
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold text-[#002d1c] md:text-3xl">
            Plantilla, hoja, cronograma, cuadrante, rol o calendario: cómo se llama en tu país
          </h2>
          <p className="mt-4 leading-7 text-[#414844]">
            La misma hoja recibe nombres distintos según dónde se busque. Si el
            tuyo no está en la lista, da igual: la estructura no cambia.
          </p>
          <dl className="mt-5 space-y-4 leading-7 text-[#414844]">
            <div>
              <dt className="font-bold text-[#002d1c]">
                Plantilla de limpieza semanal
              </dt>
              <dd>
                La hoja con los días y las tareas; el nombre más habitual en
                España y México.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#002d1c]">Hoja de limpieza</dt>
              <dd>
                La misma plantilla en una sola página, para colgarla en la nevera
                o dentro de un armario.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#002d1c]">Cronograma</dt>
              <dd>
                El calendario de tareas de la semana; se usa mucho en Colombia,
                Argentina y Venezuela.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#002d1c]">Cuadrante</dt>
              <dd>
                En España, sobre todo cuando hay varias personas en casa: quién
                hace qué y qué día.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#002d1c]">Rol</dt>
              <dd>
                En Chile y Perú, la lista de tareas asignadas a cada persona.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#002d1c]">
                Calendario u horario semanal
              </dt>
              <dd>
                Cuando el plan se cuelga en la pared y se marca cada día.
              </dd>
            </div>
          </dl>
          <p className="mt-5 leading-7 text-[#414844]">
            Los seis nombres describen lo mismo: día, zona o tarea, responsable
            y casilla de hecho. Eso es exactamente lo que tiene esta plantilla,
            así que sirve igual si en tu casa la llaman de otra forma.
          </p>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold text-[#002d1c] md:text-3xl">
            Cómo repartir la limpieza semanal por zonas
          </h2>
          <p className="mt-4 leading-7 text-[#414844]">
            Repartir por zonas evita limpiar siempre lo mismo y olvidar el resto.
            La versión «un poco cada día» asigna una zona a cada día: baño,
            cocina, dormitorio, salón, suelos, ropa pendiente y descanso. Si la
            limpieza viene después del desorden, empieza por reducir antes de
            limpiar: la{" "}
            <Link
              href="/es/declutter-checklist/kitchen"
              className="font-semibold text-[#002d1c] underline underline-offset-4"
            >
              cocina
            </Link>
            , el{" "}
            <Link
              href="/es/declutter-checklist/bathroom-laundry"
              className="font-semibold text-[#002d1c] underline underline-offset-4"
            >
              baño
            </Link>
            , el{" "}
            <Link
              href="/es/declutter-checklist/bedroom"
              className="font-semibold text-[#002d1c] underline underline-offset-4"
            >
              dormitorio
            </Link>{" "}
            y el{" "}
            <Link
              href="/es/declutter-checklist/living-room"
              className="font-semibold text-[#002d1c] underline underline-offset-4"
            >
              salón
            </Link>{" "}
            tienen lista descargable.
          </p>
          <p className="mt-4 leading-7 text-[#414844]">
            Diez minutos en una zona concreta valen más que una hora dando
            vueltas por la casa. Si el día se complica, haz solo el repaso diario
            y mueve la zona al siguiente hueco libre: la plantilla está para
            repartir el trabajo, no para cumplirla al pie de la letra.
          </p>
        </section>

        <ChecklistArticleDownloads locale="es" slugs={["kitchen", "bathroom-laundry"]} />

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold text-[#002d1c]">
            Cómo adaptar la plantilla en cinco minutos
          </h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7 text-[#414844]">
            <li>
              Elige una versión según el tiempo que tienes, no según tu semana
              ideal.
            </li>
            <li>
              Quita las tareas que no correspondan a tu casa y reduce las zonas
              grandes a una parte concreta.
            </li>
            <li>
              Cambia las tareas de día copiando el texto y añade responsables.
              Acordad el reparto antes de imprimir.
            </li>
            <li>
              Escoge una sola tarea mensual para esta semana. El resto puede
              esperar.
            </li>
            <li>
              Pulsa «Imprimir / Guardar como PDF» o descarga el archivo de Excel
              y empieza el lunes.
            </li>
          </ol>
          <p className="mt-5 leading-7 text-[#414844]">
            Si necesitas decidir qué hacer a diario, semanalmente o cada mes,
            consulta la{" "}
            <Link
              href="/es/rutina-de-limpieza-del-hogar"
              className="font-semibold text-[#002d1c] underline underline-offset-4"
            >
              guía para crear una rutina de limpieza del hogar
            </Link>
            . Esta página es la plantilla de trabajo.
          </p>
        </section>

        <section className="rounded-[2rem] bg-white px-6 py-8 shadow-sm ring-1 ring-black/5 md:px-8">
          <h2 className="text-2xl font-bold text-[#002d1c]">
            Preguntas sobre el plan de limpieza semanal
          </h2>
          <div className="mt-5 space-y-6">
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <h3 className="text-lg font-bold text-[#002d1c]">{question}</h3>
                <p className="mt-2 leading-7 text-[#414844]">{answer}</p>
              </div>
            ))}
          </div>
        </section>

        <nav
          aria-label="Guías relacionadas"
          className="flex flex-wrap gap-5 rounded-[2rem] bg-[#dcebdd] p-6 font-semibold text-[#002d1c]"
        >
          <Link
            className="underline underline-offset-4"
            href="/es/rutina-de-limpieza-del-hogar"
          >
            Rutina diaria, semanal y mensual →
          </Link>
          <Link
            className="underline underline-offset-4"
            href="/es/como-ordenar-la-cocina"
          >
            Ordenar la cocina antes de limpiar →
          </Link>
          <Link
            className="underline underline-offset-4"
            href="/es/declutter-checklist"
          >
            Lista para reducir la cantidad de cosas →
          </Link>
        </nav>
      </div>
    </main>
  );
}
