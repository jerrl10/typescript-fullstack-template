import { useStore } from "@/store";
import "./UserSidebar.css";

export const UserSidebar = () => {
  const { self } = useStore();
  return (
    <aside id="user-sidebar">
      <h4>{self.name}</h4>
      <a href={`/profile/${self.name}`}>Profile</a>
      <a href={`/profile/${self.name}`}>Collections</a>
      <a href={`/profile/${self.name}/reviews`}>Reviews</a>
      <a href="/user/messages">Messages</a>
      <a href="/user/wallet">Wallet</a>
      <a href="/user/orders">Your orders</a>
      <a href="/user/settings">Settings</a>
    </aside>
  );
}
