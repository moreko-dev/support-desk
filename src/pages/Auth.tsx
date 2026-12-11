import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import FormInput from "../components/forms/FormInput";
import FormPassword from "../components/forms/FormPassword";

type AuthFormType = {
  email: string;
  password: string;
};

function Auth() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AuthFormType>();
  const navigate = useNavigate();

  const handleFormSubmit = (data: AuthFormType) => {
    if (data.email === "test@gmail.com" && data.password === "12341234") {
      navigate("/");
      toast.success("با موفقیت وارد شدید.");
    } else {
      toast.error("نام کاربری یا رمز عبور اشتباه است!");
    }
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
          <button className="cursor-pointer outline-none p-2 mt-4 not-dark:shadow bg-sky-500 text-gray-50! rounded transition-colors duration-200 hover:bg-sky-600">
            ورود به سیستم
          </button>
        </form>
      </div>
    </div>
  );
}

export default Auth;
