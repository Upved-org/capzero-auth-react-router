import {
  isRouteErrorResponse,
  useLoaderData,
  useRouteError,
} from "react-router";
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

export function ErrorBoundary() {
  const error = useRouteError();
  if (!isRouteErrorResponse(error) || error.status !== 401)
    return (
      <main>
        <h1>Account unavailable</h1>
        <p>Try again after the service recovers.</p>
      </main>
    );
  return (
    <main>
      <h1>Access denied</h1>
      <form action="/refresh" method="post">
        <button>Refresh session</button>
      </form>
      <form action="/login" method="post">
        <button>Sign in again</button>
      </form>
    </main>
  );
}
