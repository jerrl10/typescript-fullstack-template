import { useState } from "preact/hooks";
import { useForm } from "react-hook-form";
import { createAuction } from "@/actions";
import { Layout } from "@/partials";
import { Button, Form, Input, Shake } from "@/components";
import "./CreateAuction.css";

interface AuctionForm {
  title: string;
}

export const CreateAuction = () => {
  const [shake, setShake] = useState(false);

  const {
    register,
    handleSubmit,
    formState: {
      errors
    }
  } = useForm<AuctionForm>({
    mode: "onSubmit",
    shouldFocusError: false
  });

  async function onSubmit(data: AuctionForm) {
    await createAuction(data)
      .catch(() => setShake(true));
  }

  function onInvalid() {
    setShake(true);
  }

  return (
    <Layout>
      <div id="create-auction">
        <div class="container">
          <div class="row">
            <div class="col-xs-2"></div>
            <div class="col-xs-4">
              <Form onSubmit={handleSubmit(onSubmit, onInvalid)}>
                <h2>Create auction</h2>
                <Input title="Title" placeholder="Auction title" error={!!errors.title} {...register("title", { required: true })}/>
                <Shake shake={shake} onShake={() => setShake(false)}>
                  <Button type="submit">Create auction</Button>
                </Shake>
              </Form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
