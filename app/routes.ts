import { index, route } from "@react-router/dev/routes";
export default [
  index("routes/home.jsx"),
  route("signed-out", "routes/signed-out.jsx"),
  route("account", "routes/account.jsx"),
  route("api/me", "routes/api.js"),
  ...["login", "logout", "callback", "refresh"].map((p) =>
    route(p, "routes/" + p + ".js"),
  ),
];
