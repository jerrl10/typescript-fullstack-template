import { useStore } from "@/store";
import { Cart, Search, Wallet } from "@/partials";
import "./Header.css";

export const Header = () => {
  const { self } = useStore();

  const loggedIn = !!self;
  const notLoggedIn = !loggedIn;

  return (
    <header id="header">
      <div class="lt">
        <Search />
      </div>
      <div class="md">
        <div class="links">
          <a href="/">Home</a>
          <a href="/store">Store</a>
          <a href="/marketplace">Marketplace</a>
          <a href="/community">Community</a>
        </div>
      </div>
      <div class="rt">
        <Cart/>
        <div class="user">
          {loggedIn && (
            <div class="user-links">
              {/* <Wallet/> */}
              <span>Logged in as <a href="/user">{self.name}</a></span>
            </div>
          )}
          {notLoggedIn && (
            <div class="user-links">
              <a href="/register">Register</a>
              <a href="/login">Login</a>
            </div>
          )}
          {self?.hasClaim("Admin") && (
            <div class="admin-links">
              <a href="/admin">Admin</a>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
