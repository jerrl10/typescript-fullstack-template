import { Icon } from "@/components";
import "./Wallet.css";

export const Wallet = () => {
  return (
    <div id="wallet">
      <button class="wallet-button">
        <Icon.Wallet/>
        <span>47 SEK</span>
      </button>
    </div>
  );
}
