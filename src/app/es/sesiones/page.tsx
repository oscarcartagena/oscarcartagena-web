import SesionesPage from "@/components/SesionesPage";
import SiteShell from "@/components/SiteShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sesiones 1 a 1 de IA y XR",
  description:
    "Sesión 1 a 1 de 90 minutos con Oscar Cartagena: trae un problema y sal con un sistema de IA o XR definido, en la nube, en local o en una mezcla.",
};

export default function Page() {
  return (
    <SiteShell locale="es">
      <SesionesPage locale="es" />
    </SiteShell>
  );
}
