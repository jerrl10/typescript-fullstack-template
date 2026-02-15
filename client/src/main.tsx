import { render } from "preact";
import { App } from "./App.tsx";
import "./ws.ts";

render(<App/>, document.getElementById("app")!);
