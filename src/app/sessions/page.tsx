import SesionesPage from "@/components/SesionesPage";
import SiteShell from "@/components/SiteShell";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "1-on-1 AI and XR Sessions",
  description:
    "A 90-minute 1-on-1 session with Oscar Cartagena: bring a problem and leave with a defined AI or XR system, in the cloud, local or a mix.",
};

export default function Page() {
  return (
    <SiteShell locale="en">
      <SesionesPage locale="en" />
    </SiteShell>
  );
}
