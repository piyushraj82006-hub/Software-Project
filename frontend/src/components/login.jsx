import { loginUser } from "../Services/api";

function Login() {
  async function handleLogin() {
    const response = await loginUser({
      email: "test@gmail.com",
      password: "1234"
    });

    alert(response.message);
  }

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
