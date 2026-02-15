import { useState, useLayoutEffect } from "preact/hooks";
import { fetchCollection, fetchCollectionItems } from "@/actions";
import { Layout } from "@/partials";
import { useStore } from "@/store";
import { useSubscribe } from "@/hooks";
import "./Collection.css";

export const Collection = ({ id }) => {
  const { self } = useStore();
  const [collection, setCollection] = useState<any>();
  const [loading, setLoading] = useState(true);

  const isOwnCollection = self && self.id == collection?.id;

  async function onRefresh() {
    const [
      collection,
      items
    ] = await Promise.all([
      fetchCollection(id),
      fetchCollectionItems(id)
    ]);
    if (collection) {
      setCollection({
        ...collection,
        items
      });
    }
  }

  useSubscribe({
    entity: "collection",
    callback: (message) => {
      if (message.data.id == collection?.id) {
        onRefresh();
      }
    }
  });

  useSubscribe({
    entity: "collection:item",
    callback: (message) => {
      if (message.data.collectionId == collection?.id) {
        onRefresh();
      }
    }
  });

  useLayoutEffect(() => {
    setCollection(null);
    setLoading(true);

    (async () => {
      await onRefresh()
        .finally(() => setLoading(false));
    })();
  }, [id]);

  return (
    <Layout>
      {!loading && collection && (
        <div id="collection">
          <div class="container">
            <header class="collection-header">
              <h2>{collection.title}</h2>
              <h4>{collection?.items?.length || 0} / 500 cards</h4>
            </header>
            {collection != null && (
              <div class="items">
                <div class="row">
                  {collection.items?.filter(item => !!item.data).map(item => (
                    <div key={item.id} class="col-sm-3">
                      <div class="item">
                        <div class="item-image">
                          <img src={item.data.image_url}/>
                        </div>
                        <footer class="item-footer">
                          <div class="item-count">{item.qty} {item.qty == "1" ? "card" : "cards"}</div>
                          <div class="item-rarity">
                            <div class="lt">#{item.data.collector_number}</div>
                            <div class="rt"></div>
                          </div>
                          <div class="item-name">{item.data.name}</div>
                        </footer>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
      {/* <pre>{JSON.stringify(collection, null, 2)}</pre> */}
    </Layout>
  );
}
