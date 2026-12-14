import { BrandShell } from "@/components/brand/BrandShell";
import { svc } from "@/components/brand/BrandPages";

export default function Layout({ children }: LayoutProps<"/ozonos-fertotlenites">) {
  return <BrandShell service={svc("ozone")}>{children}</BrandShell>;
}
