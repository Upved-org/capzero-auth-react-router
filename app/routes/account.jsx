import { useLoaderData } from "react-router";
import { sessionIdentity } from "capzero-auth-express";
export async function loader({ request }) {
  const customer = await sessionIdentity(request);
  if (!customer) throw new Response("Access denied.", { status: 401 });
  return customer;
}
export const headers = () => ({ "cache-control": "private, no-store" });
export default function Account() {
  const customer = useLoaderData();
  return (
    <main>
      <h1>Your account</h1>
      <p>
        Signed in as <code>{customer.subject}</code>
      </p>
      <a href="/api/me">Call the protected API</a>
      <form method="post" action="/refresh">
        <button>Refresh session</button>
      </form>
      <form method="post" action="/logout">
        <button>Sign out</button>
      </form>
    </main>
  );
}
