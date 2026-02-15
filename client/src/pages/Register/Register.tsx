import { Redirect } from "@/components";
import { Layout } from "@/partials";
import { useStore } from "@/store";
import "./Register.css";

export const Register = () => {
  const { self } = useStore();

  if (self) {
    return <Redirect to="/"/>;
  }

  return (
    <Layout>
      <div id="register">
        Register
      </div>
    </Layout>
  );
}
