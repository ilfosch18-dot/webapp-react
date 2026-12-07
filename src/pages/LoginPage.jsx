import { useAuth0 } from "@auth0/auth0-react";

export default function LoginPage() {
  const { loginWithRedirect } = useAuth0();

  return (
    <section className="ontainer d-flex flex-column justify-content-center align-items-center text-white">
      <h1>Login</h1>

      <button className="btn btn-danger" onClick={loginWithRedirect}>
        Click to login
      </button>
    </section>
  );
}
