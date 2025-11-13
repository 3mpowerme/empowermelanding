//import SocialIcon from "../ui/SocialIcon";

const productLinks = [
  {
    text: "Registro de Empresa",
    link: "/path",
  },
  {
    text: "Oficina Virtual",
    link: "/path",
  },
  {
    text: "Contabilidad Mensual",
    link: "/path",
  },
  {
    text: "Diseño de Logotipo",
    link: "/path",
  },
  {
    text: "Página Web",
    link: "/path",
  },
  {
    text: "Dominio",
    link: "/path",
  },
  {
    text: "Documentos Legales",
    link: "/path",
  },
  {
    text: "IA Predigtiva",
    link: "/path",
  },
];

const resourceLinks = [
  {
    text: "Blog",
    link: "/path",
  },
  {
    text: "Centro de Ayuda",
    link: "/path",
  },
  {
    text: "Academia",
    link: "/path",
  },
];

const usLinks = [
  {
    text: "Nosotros",
    link: "/path",
  },
  {
    text: "Carreras",
    link: "/path",
  },
  {
    text: "Membresías",
    link: "/path",
  },
  {
    text: "Guía de Marca",
    link: "/path",
  },
];

export default function Footer() {
  return (
    <footer className="bg-white text-black">
      <div className="max-w-8xl mx-auto px-6 pb-16 pt-5 grid md:grid-cols-3 gap-12">
        {/* Izquierda */}
        <div>
          <img src="/images/logo.svg" alt="Logo" className="w-4xs mb-4" />
        </div>

        {/* Centro */}
        <div className="flex flex-wrap flex-row gap-x-24">
          <div>
            <h4 className="font-bold text-black mb-2">Productos</h4>
            <ul className="space-y-1">
              {productLinks.map((l) => (
                <li key={l.text}>
                  <a
                    href={l.link}
                    className="hover:text-primary cursor-pointer text-xs"
                  >
                    {l.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-black mb-2">Resources</h4>
            <ul className="space-y-1">
              {resourceLinks.map((l) => (
                <li key={l.text}>
                  <a
                    href={l.link}
                    className="hover:text-primary cursor-pointer text-xs"
                  >
                    {l.text}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="font-bold text-black mt-2 mb-2">Nosotros</h4>
            <ul className="space-y-1">
              {usLinks.map((l) => (
                <li key={l.text}>
                  <a
                    href={l.link}
                    className="hover:text-primary cursor-pointer text-xs"
                  >
                    {l.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div>
          <div className="flex space-x-4 justify-end">
            <img
              alt="facebook logo"
              src="/images/marketing_source/facebook.svg"
              className="w-6 cursor-pointer"
            />
            <img
              alt="facebook instagram"
              src="/images/marketing_source/instagram.svg"
              className="w-6 cursor-pointer"
            />
            <img
              alt="facebook youtube"
              src="/images/marketing_source/youtube.svg"
              className="w-6 cursor-pointer"
            />
            <img
              alt="facebook tiktok"
              src="/images/marketing_source/tiktok.svg"
              className="w-6 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-6 text-center text-sm text-black">
        <span className="mr-20">
          © {new Date().getFullYear()} Copyright EmpowerMe
        </span>
        <a href="/privacy" className="hover:text-primary cursor-pointer">
          Política de Privacidad
        </a>{" "}
        |{" "}
        <a href="/terms" className="hover:text-primary cursor-pointer">
          Términos y Condiciones
        </a>{" "}
        |{" "}
        <a href="/cookies" className="hover:text-primary cursor-pointer">
          Cookies
        </a>
      </div>
    </footer>
  );
}
