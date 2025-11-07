import { SignupForm } from "@/components/signup-form";
import HeaderBar from "@/components/headerBar";

export function Register() {
  return (
    <div className="flex min-h-svh w-full flex-col p-6 md:p-10">
      <header className="flex w-full justify-center p-6 md:p-10 ">
        <HeaderBar />
      </header>

      <div className="flex flex-1 w-full items-center justify-center">
        <div className="w-full max-w-sm">
          <SignupForm />
        </div>
      </div>
    </div>
  ); 
}
export default Register;
