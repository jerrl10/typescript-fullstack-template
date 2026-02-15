import { Router, Route } from "preact-iso";
import { useStore } from "@/store";
import { Error } from "@/pages";
import { Layout } from "@/partials";
import { AdminSidebar } from "./partials";
import * as pages from "./pages";
import "./Admin.css";

export const Admin = () => {
  const { init, self } = useStore();

  if (!init) {
    // Wait for user to fetch.
    return;
  }

  if (!self || !self.hasClaim("Admin")) {
    return <Error status={401}/>;
  }

  return (
    <Layout>
      <div id="admin">
        <div class="container">
          <div class="row">
            <div class="col-sm-4">
              <AdminSidebar/>
            </div>
            <div class="col-sm-8">
              <Router>
                <Route path="/categories" component={pages.AdminCategories}/>
                <Route path="/collections" component={pages.AdminCollections}/>
                <Route path="/orders" component={pages.AdminOrders}/>
                <Route path="/products" component={pages.AdminProducts}/>
                <Route path="/settings" component={pages.AdminSettings}/>
                <Route path="/users" component={pages.AdminUsers}/>
                <Route default component={pages.AdminCollections}/>
              </Router>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
