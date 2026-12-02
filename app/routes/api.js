import { protectedApi } from "capzero-auth-express";
export const loader = ({ request }) => protectedApi(request);
