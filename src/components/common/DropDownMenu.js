/* eslint-disable react/display-name */
import { X } from "lucide-react";
import { forwardRef } from "react";

const DropdownMenu = forwardRef((props, ref) => {
  const deployLinks = [
    {
      text: "Registro LLC",
      link: "/path",
      icon: "/images/menu/fluent_document-sparkle-20-regular.svg",
    },
    {
      text: "Registro de Agente",
      link: "/path",
      icon: "/images/menu/tabler_users.svg",
    },
    {
      text: "Licencias y Permisos",
      link: "/path",
      icon: "/images/menu/mi_document.svg",
    },
    {
      text: "Constructor de Logo",
      link: "/path",
      icon: "/images/menu/heroicons_paint-brush.svg",
    },
    {
      text: "Dominio",
      link: "/path",
      icon: "/images/menu/tdesign_internet.svg",
    },
    {
      text: "Página Web",
      link: "/path",
      icon: "/images/menu/gg_website.svg",
    },
    {
      text: "Email Corporativo",
      link: "/path",
      icon: "/images/menu/iconamoon_email.svg",
    },
    {
      text: "IA predictiva",
      link: "/ia-predictiva",
      icon: "/images/menu/streamline_artificial-intelligence-spark.svg",
    },
  ];

  const manageLinks = [
    {
      text: "Impuestos y contabilidad",
      link: "/path",
      icon: "/images/menu/hugeicons_taxes.svg",
    },
    {
      text: "Facturas y Contabilidad",
      link: "/path",
      icon: "/images/menu/majesticons_calculator-line.svg",
    },
    {
      text: "Servicios Legales",
      link: "/path",
      icon: "/images/menu/hugeicons_legal-document-01.svg",
    },
    {
      text: "Marca",
      link: "/path",
      icon: "/images/menu/solar_copyright-linear.svg",
    },
    {
      text: "Creación de Empresa",
      link: "/path",
      icon: "/images/menu/tabler_folder.svg",
    },
  ];

  const growingLinks = [
    {
      text: "Tarjeta Digital",
      link: "/path",
      icon: "/images/menu/material-symbols_id-card-outline.svg",
    },
    {
      text: "Diseño Gráfico",
      link: "/path",
      icon: "/images/menu/icon-park-outline_graphic-design.svg",
    },
    {
      text: "Coaching Empresarial",
      link: "/path",
      icon: "/images/menu/carbon_business-metrics.svg",
    },
    {
      text: "Plan de Negocios",
      link: "/path",
      icon: "/images/menu/carbon_business-processes.svg",
    },
  ];

  const resourcesLinks = [
    {
      title: "Blog",
      description:
        "Artículos de orientación que cubren todo el recorrido empresarial",
    },
    {
      title: "Centro de Ayuda",
      description:
        "Respuestas y apoyo sobre cómo utilizar eficazmente nuestra plataforma",
    },
    {
      title: "LLC por Estados",
      description:
        "Una guía detallada para establecer un LLC en todos los Estados",
    },
  ];

  const Services = () => {
    return (
      <div className="flex flex-row flex-wrap gap-x-20 justify-center">
        <div className="flex flex-col gap-y-2">
          <div className="text-primary font-bold py-2 px-12 text-center rounded-xs bg-purple-100">
            <img
              src="/images/menu/uil_rocket.svg"
              className="w-5 h-auto inline mr-2"
            />
            <span>Despegar</span>
          </div>
          {deployLinks.map((l) => (
            <a
              key={l.text}
              href={l.link}
              className="text-black cursor-pointer hover:text-primary text-center flex flex-row gap-x-3"
            >
              <img src={l.icon} className="w-5 h-auto" />
              {l.text}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-y-2">
          <div className="text-primary font-bold py-2 px-12 text-center rounded-xs bg-purple-100">
            <img
              src="/images/menu/qlementine-icons_library-16.svg"
              className="w-5 h-auto inline mr-2"
            />
            <span>Administrar</span>
          </div>
          {manageLinks.map((l) => (
            <a
              key={l.text}
              href={l.link}
              className="text-black cursor-pointer hover:text-primary text-center flex flex-row gap-x-3"
            >
              <img src={l.icon} className="w-5 h-auto" />
              {l.text}
            </a>
          ))}
        </div>
        <div className="flex flex-col gap-y-2">
          <div className="text-primary font-bold py-2 px-12 text-center rounded-xs bg-purple-100">
            <img
              src="/images/menu/growing.svg"
              className="w-5 h-auto inline mr-2"
            />
            <span>Crecimiento</span>
          </div>
          {growingLinks.map((l) => (
            <a
              key={l.text}
              href={l.link}
              className="text-black cursor-pointer hover:text-primary text-center flex flex-row gap-x-3"
            >
              <img src={l.icon} className="w-5 h-auto" />
              {l.text}
            </a>
          ))}
        </div>
      </div>
    );
  };

  const Resources = () => {
    return (
      <div className="flex flex-row flex-wrap gap-x-5 justify-center">
        {resourcesLinks.map((r) => (
          <div
            key={r.title}
            className="p-6 bg-bluey shadow:md hover:shadow-lg rounded-md w-64 cursor-pointer"
          >
            <div className="mb-2">
              <h2 className="font-bold text-md text-primary">{r.title}</h2>
            </div>
            <p className="text-xs text-body">{r.description}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      className="fixed w-full pt-10 bg-white h-full top-0 sm:top-20"
      ref={ref}
    >
      <X
        onClick={props.onClose}
        className="z-50 text-black right-10 absolute top-5"
      />
      {props.menu === "services" && <Services />}
      {props.menu === "resources" && <Resources />}
    </div>
  );
});

export default DropdownMenu;
