import Home from "./home-client";
export default function Page(){
  const enabled = Boolean(process.env.RFQ_OS_ORIGIN) && process.env.RFQ_INTAKE_ENABLED === "true" && (process.env.RFQ_INTAKE_SECRET?.length ?? 0) >= 32;
  return <Home intakeEnabled={enabled}/>;
}
