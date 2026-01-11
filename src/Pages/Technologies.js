import React from "react";
import { techStackDetails } from "../Details";

function Technologies() {
  const techStack = [
    "html",
    "css",
    "js",
    "react",
    "redux",
    "tailwind",
    "bootstrap",
    "next",
    "node",
    "php",
    "laravel",
    "jsExpress",
  ]
    .map((key) => ({ key, src: techStackDetails[key] }))
    .filter(({ src }) => Boolean(src));

  const tools = [
    "vscode",
    "git",
    "github",
    "figma",
    "npm",
    "postman",
    "myAdmin",
    "pgAdmin",
    "supabase",
  ]
    .map((key) => ({ key, src: techStackDetails[key] }))
    .filter(({ src }) => Boolean(src));
  return (
    <main className="container mx-auto max-width pt-10 pb-20 ">
      <section>
        <h1 className="text-2xl text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Tech Stack
        </h1>
        <p className="text-content py-2 lg:max-w-3xl">
          Technologies I've been working with recently
        </p>
      </section>
      <section className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 items-center gap-10 pt-6">
        {React.Children.toArray(
          techStack.map(({ key, src }) => <img src={src} title={key} alt={key} />)
        )}
      </section>
      <section>
        <h1 className="text-2xl pt-10 text-dark-heading dark:text-light-heading md:text-4xl xl:text-5xl xl:leading-tight font-bold">
          Tools
        </h1>
      </section>
      <section className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 items-center gap-10 pt-6">
        {React.Children.toArray(tools.map(({ key, src }) => <img src={src} title={key} alt={key} />))}
      </section>
    </main>
  );
}

export default Technologies;
