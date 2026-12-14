import { BrandShell } from "@/components/brand/BrandShell";
import { svc } from "@/components/brand/BrandPages";

export default function Layout({ children }: LayoutProps<"/ruhatisztitas">) {
  return <BrandShell service={svc("dress")}>{children}</BrandShell>;
}
