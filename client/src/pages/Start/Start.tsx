import { logout } from "@/actions";
import { Button, Modal, ModalContent, Timer } from "@/components";
import { Layout } from "@/partials";
import { useStore } from "@/store";
import "./Start.css";

export const Start = () => {
  const { self } = useStore();
  return (
    <Layout>
      <div id="start">
        <Modal show={false}>
          <ModalContent>
            Hello, world.
          </ModalContent>
        </Modal>
        <Timer/>
        <br/>
        <h2>{self ? "You are logged in." : "You are not logged in."}</h2>
        {self && (
          <Button variant="text" onClick={async () => await logout()}>
            Logout
          </Button>
        )}
      </div>
    </Layout>
  );
}
