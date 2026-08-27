import { AegisDemo } from "./AegisDemo";
import { FraudDemo } from "./FraudDemo";
import { ScannerDemo } from "./ScannerDemo";
import { SentinelDemo } from "./SentinelDemo";
import { UsernameDemo } from "./UsernameDemo";

export function ProjectDemo({ id }: { id: string }) {
  if (id === "sentinel-vision") return <SentinelDemo />;
  if (id === "fraud-localizer") return <FraudDemo />;
  if (id === "aegis-guard") return <AegisDemo />;
  if (id === "black-watch") return <UsernameDemo />;
  if (id === "vulnerability-checker") return <ScannerDemo />;
  return null;
}
