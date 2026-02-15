import { Fragment } from "preact";
import { LocationProvider, Router, Route } from "preact-iso";
import { useStore } from "./store";
import { Portal } from "./components";
import { init } from "./actions";
import * as pages from "./pages";
import "./assets/grid.css"
import "./assets/style.css"

init();

export function App() {
  const { init } = useStore();
  if (!init) {
    return null;
  }
  return (
    <Fragment>
      <Portal name="app"/>
      <LocationProvider>
        <Router>
          <Route path="/" component={pages.Start}/>
          <Route path="/admin" component={pages.Admin}/>
          <Route path="/admin/*" component={pages.Admin}/>
          <Route path="/collections" component={pages.Collections}/>
          <Route path="/collections/create" component={pages.CreateCollection}/>
          <Route path="/collections/edit" component={pages.EditCollection}/>
          <Route path="/collections/:id" component={pages.Collection}/>
          <Route path="/community" component={pages.Community}/>
          <Route path="/login" component={pages.Login}/>
          <Route path="/marketplace" component={pages.Auctions}/>
          <Route path="/marketplace/auction" component={pages.Auction}/>
          <Route path="/marketplace/create" component={pages.CreateAuction}/>
          <Route path="/profile/:name" component={pages.Profile}/>
          <Route path="/profile/:name/*" component={pages.Profile}/>
          <Route path="/register" component={pages.Register}/>
          <Route path="/store" component={pages.Store}/>
          <Route path="/store/category" component={pages.Category}/>
          <Route path="/store/checkout" component={pages.Checkout}/>
          <Route path="/store/checkout/success" component={pages.Confirmation}/>
          <Route path="/store/product" component={pages.Product}/>
          <Route path="/user" component={pages.User}/>
          <Route path="/user/*" component={pages.User}/>
          <Route default component={pages.Error}/>
        </Router>
      </LocationProvider>
    </Fragment>
  );
}
