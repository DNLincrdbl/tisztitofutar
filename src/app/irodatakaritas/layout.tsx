import { BrandShell } from "@/components/brand/BrandShell";
import { svc } from "@/components/brand/BrandPages";

export default function Layout({ children }: LayoutProps<"/irodatakaritas">) {
  return <BrandShell service={svc("office")}>{children}</BrandShell>;
}
