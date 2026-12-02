import { authRoute } from "capzero-auth-express";
export const action = ({ request }) => authRoute(request);
