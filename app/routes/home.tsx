import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "React Router on Figala" }];
}

export async function loader() {
  return { renderedAt: new Date().toISOString() };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return (
    <main>
      <h1>React Router on Figala</h1>
      <p>Rendered by the server at {loaderData.renderedAt}.</p>
      <p>Edit <code>app/routes/home.tsx</code> and push: every push deploys.</p>
    </main>
  );
}
