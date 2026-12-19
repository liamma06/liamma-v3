import type { Metadata } from "next";
import { BraindumpGallery } from "@/components/BraindumpGallery";

export const metadata: Metadata = { title: "brain dump" };

export default function BraindumpPage() {
  return <BraindumpGallery />;
}
