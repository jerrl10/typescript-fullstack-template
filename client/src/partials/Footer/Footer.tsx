import { useStore } from "@/store";
import "./Footer.css";

export const Footer = () => {
  const { version } = useStore();
  return (
    <footer id="footer">
      {version ? (`git hash: ${version}`) : <div class="placeholder"/>}
    </footer>
  );
}
