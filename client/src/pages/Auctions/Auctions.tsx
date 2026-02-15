import { useLayoutEffect, useState } from "preact/hooks";
import { Layout } from "@/partials";
import { fetchAuctions } from "@/actions";
import { useStore } from "@/store";
import { Button } from "@/components";
import "./Auctions.css";

export const Auctions = () => {
  const [init, setInit] = useState(false);
  const { auctions } = useStore();

  useLayoutEffect(() => {
    (async () => {
      await fetchAuctions();
      setInit(true);
    })();
  }, []);

  return (
    <Layout>
      <div id="auctions">
        {!!auctions.length && (
          <ul>
            {auctions.map(auction => (
              <li>
                <a href={"/marketplace/"}>#{auction.id}</a>
              </li>
            ))}
          </ul>
        )}
        {init && !auctions.length && (
          <div class="empty">
            <h2>No auctions yet.</h2>
          </div>
        )}
        {false && (
          <Button href="/marketplace/create">Create New Auction</Button>
        )}
      </div>
    </Layout>
  );
}
