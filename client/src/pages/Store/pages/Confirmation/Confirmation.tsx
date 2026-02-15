import { Layout } from "@/partials";
import { clearCheckout } from "@/actions";
import { useStore } from "@/store";
import { Button } from "@/components";
import "./Confirmation.css";

export const Confirmation = () => {
  const { init, checkout } = useStore();
  return init && (
    <Layout>
      <div id="confirmation">
        <h1>{checkout.order ? "Order confirmed." : "No order found."}</h1>
        {checkout.order && (<pre>{JSON.stringify(checkout.order, null, 2)}</pre>)}
        <br/>
        <br/>
        {!!checkout.order && (
          <Button onClick={() => clearCheckout()}>
            Clear
          </Button>
        )}
      </div>
    </Layout>
  );
};
