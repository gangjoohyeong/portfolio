import type { Metadata } from "next";
import { PrintShell } from "@/components/print/print-shell";
import { PortfolioDeck } from "@/components/print/portfolio-deck";

export const metadata: Metadata = {
  title: "포트폴리오",
  robots: { index: false, follow: false },
};

export default function PortfolioPrintPage() {
  return (
    <>
      {/* 장표가 종이 전체를 쓰므로 여백 0 (여백은 장표 안쪽 padding 으로) */}
      <style
        dangerouslySetInnerHTML={{
          __html: "@page { size: A4 landscape; margin: 0; }",
        }}
      />
      <PrintShell>
        <PortfolioDeck />
      </PrintShell>
    </>
  );
}
