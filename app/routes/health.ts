// Figala's health check (figala.toml: health = "/health"): a resource route without UI.
export function loader() {
  return Response.json({ ok: true });
}
