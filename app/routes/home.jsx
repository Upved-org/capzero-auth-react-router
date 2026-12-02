export default function Home() {
  return (
    <main>
      <h1>Customer sign-in</h1>
      <form method="post" action="/login">
        <button>Sign in</button>
      </form>
    </main>
  );
}
