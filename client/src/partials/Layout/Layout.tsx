import { Header } from "../Header";
import { Footer } from "../Footer";
import "./Layout.css";

export const Layout = ({ children }) => {
  return (
    <div id="layout">
      <Header/>
      <div class="layout-inner">
        {children}
      </div>
      <Footer/>
    </div>
  );
}
