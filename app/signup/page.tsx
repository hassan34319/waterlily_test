import Image from "next/image";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { signUp } from "@/app/actions/auth";
import { AuthForm } from "@/components/auth/auth-form";

export default async function SignupPage() {
  if (await getCurrentUser()) redirect("/");

  return (
    <main className="flex min-h-dvh items-center bg-gradient-to-b from-brand-50 to-white px-4 py-10">
      <div className="mx-auto flex w-full max-w-md flex-col items-center">
        <Image
          src="/waterlily.svg"
          alt="Waterlily"
          width={160}
          height={49}
          priority
          className="mb-8"
        />
        <AuthForm mode="signup" action={signUp} />
      </div>
    </main>
  );
}
