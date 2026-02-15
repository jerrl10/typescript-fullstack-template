import _ from "lodash";
import "./Collections.css";

export const Collections = ({ collections }) => {
  if (!collections) {
    return null;
  }

  return (
    <div id="collections">
      <div class="collections">
        {!!collections.length && (
          <div class="row">
            {collections.map(collection => (
              <div key={collection.id} class="col-sm-4">
                <a href={`/collections/${collection.id}`} class={"collection" + (collection.type == "PRIVATE" ? " is-private" : "")}>
                  <div class="collection-image">
                    <div class="collection-private">
                      Private
                    </div>
                    <div class="collection-actions">
                      <button class="collection-button" onClick={() => {}}>
                        Open collection
                      </button>
                    </div>
                  </div>
                  <footer class="collection-footer">
                    <div class="collection-count">{collection.itemCount} items</div>
                    <div class="collection-title">{collection.title}</div>
                    <div class="collection-description">{collection.description}</div>
                  </footer>
                </a>
              </div>
            ))}
          </div>
        )}
      </div>
      <ul>
        {collections.map(collection => (
          <li><a href={`/collections/${collection.id}`}>Collection (id: {collection.id}) {collection.title}</a></li>
        ))}
      </ul>
    </div>
  );
}
