export default function CardsSection() {
  const cards = [
    {
      id: 1,
      title: "Registro de Empresa",
      description:
        "Desde el registro legal hasta la gestión financiera, nuestra IA simplifica todo el proceso.",
      image: "/images/cards/sign-up.jpg",
    },
    {
      id: 2,
      title: "Oficina Virtual",
      description:
        "24 horas hábiles contadas desde su envío un ejecutivo lo contactará para el proceso de firma.",
      image: "/images/cards/virtual-office.jpg",
    },
    {
      id: 3,
      title: "Contabilidad Mensual",
      description: "Gestión mensual de su contabilidad y finanzas.",
      image: "/images/cards/accounting.jpg",
    },
    {
      id: 4,
      title: "Diseño de Logotipo",
      description:
        "Diseñe y descargue fácilmente su propio logotipo para establecer su marca y sorprender a sus clientes.",
      image: "/images/cards/mac.jpg",
    },
    {
      id: 5,
      title: "Página Web",
      description:
        "Sorprenda a sus futuros clientes con un sitio web impresionante que puede crear en unos sencillos pasos..",
      image: "/images/cards/web-page.jpg",
    },
    {
      id: 6,
      title: "Nombre de Dominio",
      description:
        "Asegúrese de que sus clientes puedan encontrarlo fácilmente en línea protegiendo su nombre de dominio.",
      image: "/images/cards/domain-name.jpg",
    },
    {
      id: 7,
      title: "Protección Empresarial",
      description:
        "Proteja sus activos personales formando fácilmente su empresa.",
      image: "/images/cards/enterprise-protection.jpg",
    },
    {
      id: 8,
      title: "Documentos Legales",
      description:
        "Obtenga acceso a documentos comerciales escritos por abogados y reduzca sus costos legales.",
      image: "/images/cards/legal-documents.jpg",
    },
    {
      id: 9,
      title: "IA Predictiva",
      description:
        "Analicé patrones patrones del mercado `para predecir tendencias y tomé decisiones más inteligentes.",
      image: "/images/cards/ia.jpg",
    },
  ];

  return (
    <section className="bg-gradient-to-b from-[#FFFFFF] to-[#FDECDA] max-w-8xl">
      <div className="py-16 px-6 md:px-12 lg:px-20 max-w-7xl m-auto">
        <h2 className="text-2xl font-bold text-center mb-1 text-black">
          Formalizamos tu negocio
        </h2>
        <p className="text-body text-center mb-20">
          Tanto si ya tienes un negocio como si estás empezando, nuestra
          revolucionaria plataforma de desarrollo empresarial conecta todas las
          herramientas necesarias para construir un negocio exitoso y te ofrece
          asesoramiento personalizado.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="flex border rounded-xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-2 bg-white overflow-hidden"
            >
              <div className="w-1/3 m-auto">
                <img src={card.image} alt={card.title} className="w-full " />
              </div>

              <div className="w-2/3 p-4 flex flex-col justify-center">
                <h3 className="text-xl font-semibold mb-2 text-black">
                  {card.title}
                </h3>
                <p className="text-black">{card.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
