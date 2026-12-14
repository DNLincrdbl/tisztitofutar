import { BrandShell } from "@/components/brand/BrandShell";
import { svc } from "@/components/brand/BrandPages";

export default function Layout({ children }: LayoutProps<"/hajotakaritas">) {
  return <BrandShell service={svc("yacht")}>{children}</BrandShell>;
}
