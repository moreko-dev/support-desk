import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { LuLoader } from "react-icons/lu";
import { useNavigate } from "react-router";
import FormInput from "../components/forms/FormInput";
import FormPassword from "../components/forms/FormPassword";
import useAuth from "../hooks/useAuth";
import { getAuthErrorMessage } from "../lib/supabaseErrors";
import { signIn } from "../services/api/auth";

type AuthFormType = {
  email: string;
  password: string;
};

function Auth() {
  const navigate = useNavigate();
  const { user } = useAuth();
  if (user) navigate("/");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AuthFormType>();

  const handleFormSubmit = async (formData: AuthFormType) => {
    const { error } = await signIn(formData.email, formData.password);
    if (error) {
      toast.error(getAuthErrorMessage(error));
      return;
    }
    navigate("/");
    toast.success("با موفقیت وارد شدید!");
  };

  return (
    <div className="p-2 w-full h-dvh grid place-items-center">
      <div className="bg-gray-100 dark:bg-gray-900 border border-gray-200 not-dark:shadow-lg dark:border-gray-800 max-w-100 w-full p-4 rounded">
        <h1 className="text-center text-2xl mb-4 select-none">خوش برگشتید!</h1>
        <form
          className="flex flex-col gap-2"
          onSubmit={handleSubmit(handleFormSubmit)}
        >
          <FormInput
            labelKey="email"
            label="ایمیل"
            placeholder="ایمیل"
            type="email"
            error={errors.email?.message}
            {...register("email", {
              required: "ایمیل نامعتبر است.",
            })}
          />
          <FormPassword
            labelKey="password"
            label="رمز عبور"
            placeholder="رمز عبور..."
            error={errors.password?.message}
            {...register("password", {
              required: "رمز عبور نامعتبر است.",
            })}
          />
          <button
            className="cursor-pointer flex gap-2 justify-center items-center outline-none p-2 mt-4 not-dark:shadow bg-sky-500 text-gray-50! rounded transition-colors duration-200 hover:bg-sky-600 disabled:brightness-50 disabled:cursor-not-allowed"
            disabled={isSubmitting}
          >
            {isSubmitting && <LuLoader className="animate-spin" />}
            ورود به سیستم
          </button>
        </form>
      </div>
    </div>
  );
}

export default Auth;
