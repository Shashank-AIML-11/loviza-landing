import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

export function render(path: string): string {
  return renderToString(
    <StrictMode>
      <App path={path} />
    </StrictMode>,
  );
}

export { PLANS } from "./lib/plans";
export { FAQS } from "./components/landing/mockData";
