import { useState } from "preact/hooks";
import { Icon } from "@/components";
import "./Search.css";

export const Search = () => {
  const [text, setText] = useState("");
  return (
    <div id="search">
      <Icon.Search/>
      <input placeholder="Search..." value={text} onInput={e => setText((e.target as HTMLInputElement).value)}/>
    </div>
  );
}
