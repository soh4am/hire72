import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DevicePreview } from "@/components/preview/DevicePreview";

export const metadata: Metadata = { title: "Device preview", robots: { index: false, follow: false } };

export function generateStaticParams() {
  return [{ device: "laptop" }, { device: "phone" }];
}

export default async function PreviewPage({ params }: { params: Promise<{ device: string }> }) {
  const { device } = await params;
  if (device !== "laptop" && device !== "phone") notFound();
  return <DevicePreview device={device} />;
}
