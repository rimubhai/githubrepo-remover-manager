import { HeroWorkbench } from "@/components/landing/HeroWorkbench";
import { CapabilityGrid } from "@/components/landing/CapabilityGrid";
import { SecurityCircuit } from "@/components/landing/SecurityCircuit";
import { ClickDeltaCalculator } from "@/components/landing/ClickDeltaCalculator";
import { PreFlightFaq } from "@/components/landing/PreFlightFaq";

export default function HomePage() {
  return (
    <>
      <HeroWorkbench />
      <CapabilityGrid />
      <SecurityCircuit />
      <ClickDeltaCalculator />
      <PreFlightFaq />
    </>
  );
}
