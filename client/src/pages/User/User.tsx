import { Router, Route } from "preact-iso";
import { Layout } from "@/partials";
import * as pages from "@/pages";
import { UserSidebar } from "./partials";

export const User = () => {
  return (
    <Layout>
      <div id="user">
        <div class="container">
          <div class="row">
            <div class="col-sm-4">
              <UserSidebar/>
            </div>
            <div class="col-sm-8">
              <Router>
                <Route path="/messages" component={pages.Messages}/>
                <Route path="/orders" component={pages.Orders}/>
                <Route path="/settings" component={pages.Settings}/>
                <Route path="/wallet" component={pages.Wallet}/>
              </Router>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
