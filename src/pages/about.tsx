import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About" },
    { name: "description", content: "Page a about!" },
  ];
}

export default function About() {
    return <p>About</p>
}
