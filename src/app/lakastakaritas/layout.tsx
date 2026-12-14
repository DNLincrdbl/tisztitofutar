import { BrandShell } from "@/components/brand/BrandShell";
import { svc } from "@/components/brand/BrandPages";

export default function Layout({ children }: LayoutProps<"/lakastakaritas">) {
  return <BrandShell service={svc("home")}>{children}</BrandShell>;
}
