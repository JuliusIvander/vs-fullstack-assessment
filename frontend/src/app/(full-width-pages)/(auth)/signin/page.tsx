import SignInForm from "@/components/auth/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Welcome to My Dashboard",
  description: "Welcome to My Dashboard",
};

export default function SignIn() {
  return <SignInForm />;
}
