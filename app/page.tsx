import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { hasSubmission } from "@/lib/responses";

export default async function Home() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  redirect((await hasSubmission(user.id)) ? "/results" : "/survey");
}
