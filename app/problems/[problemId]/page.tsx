import { Id } from "@/convex/_generated/dataModel";
import ProblemShowCase from "@/components/ProblemShowCase";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const ProblemIdPage = async ({
  params,
}: {
  params: Promise<{ problemId: Id<"problems"> }>;
}) => {
  const { problemId } = await params;
  return (
    <>
      <Link
        href="/problems"
        className={buttonVariants({ variant: "outline" }) + " mb-5"}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Go Back
      </Link>
      <ProblemShowCase problemId={problemId} />
    </>
  );
};

export default ProblemIdPage;
