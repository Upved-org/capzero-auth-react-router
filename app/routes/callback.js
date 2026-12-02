import { authRoute } from "capzero-auth-express";
export const loader = ({ request }) => authRoute(request);
