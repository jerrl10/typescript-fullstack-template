import { Route, Router } from "preact-iso";
import { useState, useLayoutEffect } from "preact/hooks";
import { useSubscribe } from "@/hooks";
import { fetchProfile } from "@/actions";
import { Layout } from "@/partials";
import { useStore } from "@/store";
import * as pages from "./pages";
import "./Profile.css";

export const Profile = ({ name }) => {
  const { self } = useStore();
  const [profile, setProfile] = useState<any>();
  const [loading, setLoading] = useState(true);

  const isOwnProfile = self && self.name == name;

  async function onRefresh() {
    return await fetchProfile(name)
      .then(profile => {
        if (profile) {
          setProfile(profile);
        }
      });
  }

  useSubscribe({
    entity: "collection",
    callback: (message) => {
      if (message.data.userId == profile?.user.id) {
        onRefresh();
      }
    }
  });

  useLayoutEffect(() => {
    setProfile(null);
    setLoading(true);

    (async () => {
      await onRefresh()
        .finally(() => setLoading(false));
    })();
  }, [name]);

  if (!loading && !profile) {
    return (
      <Layout>
        <div id="profile">
          The profile '{name}' does not exist.
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {!loading && profile && (
        <div id="profile">
          <div class="container">
            {isOwnProfile && (
              <div class="goto">
                <a href="/user">
                  Go to settings
                </a>
                <br/>
                <br/>
              </div>
            )}
            <h2>Profile for '{name}' (id: {profile.user.id})</h2>
            <div class="temp-links">
              <a href={`/profile/${profile.user.name}`}>Collections</a>
              <a href={`/profile/${profile.user.name}/reviews`}>Reviews</a>
            </div>
            <Router>
              <Route path="/" component={pages.Collections} collections={profile?.collections}/>
              <Route path="/reviews" component={pages.Reviews}/>
            </Router>
          </div>
        </div>
      )}
    </Layout>
  );
}
