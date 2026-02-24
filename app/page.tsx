"use client";
import Header from "@/components/Header";
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";

export default function Home() {
  const problems = useQuery(api.problems.getBlind75);
  return (
    <>
      <Header />
      <main>
        <h1>Home</h1>
        {problems?.map((problem) => (
          <div key={problem._id}>
            <h2>{problem.title}</h2>
            <p>{problem.difficulty}</p>
            <p>{problem.topic}</p>
          </div>
        ))}
      </main>
    </>
  );
}
