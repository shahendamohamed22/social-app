import { useForm } from "react-hook-form"
import type { IRegister } from "../../interfaces/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../../validation/registerSchema";
import { registerDefaultValues } from "../../defaultValues/defaultValues";
import { isAxiosError } from "axios";
import { Spinner, toast } from "@heroui/react";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { authContext } from "../../shared/context/AuthContext/AuthContext";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import api from "../../shared/api/axiosRequest";

export default function Register() {
  const [hidePassword, setHidePassword] = useState<boolean>(true)
  const [hideRePassword, setHideRePassword] = useState<boolean>(true)

  const [isLoading, setIsLoading] = useState(false);
  const { login } = useContext(authContext)
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<IRegister>({
    defaultValues: registerDefaultValues,
    resolver: zodResolver(registerSchema)
  });

  async function submitForm(formData: IRegister) {

    if (isLoading) return;

    try {
      setIsLoading(true);
      const { data } = await api.post(`users/signup`, formData)

      toast.success(data.message);
      login(data.data.token)

      setTimeout(() => {
        navigate("/")
      }, 1000)

    } catch (error) {
      if (isAxiosError(error)) {
        toast.danger(error.response?.data.message)
      }
    } finally {
      setIsLoading(false);
    }

  };

  return (
    <>
      <h2 className="text-heading text-lg md:text-xl font-semibold mt-4">Create your acount</h2>
      <h3 className="text-paragraph text-sm xl:text-md font-medium mt-2">Join Loop and start sharing your moments</h3>

      <form onSubmit={handleSubmit(submitForm)} className="w-full space-y-3 mt-4">
        <div>
          <label htmlFor="name" className=" form-label">
            Full Name
          </label>

          <input className="input-field px-4 py-1.5"
            {...register("name")}
            id="name"
            placeholder="Enter your full name"
          />
          {errors.name && <p className="text-red-500 mt-1">{errors.name.message}</p>}
        </div>

        <div className="mt-5">
          <label htmlFor="username" className="form-label">
            Username
          </label>

          <input className="input-field px-4 py-1.5"
            type="text"
            id="username"
            {...register("username")}
            placeholder="Choose a username"
          />

          {errors.username && <p className="text-red-500 mt-1">{errors.username.message}</p>}
        </div>

        <div className="mt-5">
          <label htmlFor="email" className="form-label">
            Email Address
          </label>

          <input className="input-field px-4 py-1.5"
            type="email"
            id="email"
            {...register("email")}
            placeholder="Enter your email"
          />

          {errors.email && <p className="text-red-500 mt-1">{errors.email.message}</p>}
        </div>

        <div className="mt-5">
          <label htmlFor="dateOfBirth" className="form-label">
            Date of Birth
          </label>

          <input className="input-field px-4 py-1.5"
            {...register("dateOfBirth")}
            type="date"
            id="dateOfBirth"
          />

          {errors.dateOfBirth && <p className="text-red-500 mt-1">{errors.dateOfBirth.message}</p>}
        </div>

        <div className="mt-5">
          <label className="form-label">
            Gender
          </label>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-heading">
              <input
                type="radio"
                value="male"
                {...register("gender")}
                className="accent-primary"
              />
              Male
            </label>

            <label className="flex items-center gap-2 text-heading">
              <input
                type="radio"
                value="female"
                {...register("gender")}
                className="accent-primary"
              />
              Female
            </label>
          </div>

          {errors.gender && <p className="text-red-500 mt-1">{errors.gender.message}</p>}
        </div>


        <div className="mt-5">
          <label htmlFor="password" className="form-label">
            Password
          </label>

          <div className="relative">
            <input className="input-field px-4 py-1.5 pr-12"
              {...register("password")}
              id="password"
              type={hidePassword ? "password" : "text"}
              placeholder="Enter your password"
            />
            <button type="button"
              onClick={() => setHidePassword(!hidePassword)}>
              {hidePassword ? <FaRegEye size={25} className="absolute top-1/2 -translate-y-1/2 right-3 text-paragraph" />
                : <FaRegEyeSlash size={25} className="absolute top-1/2 -translate-y-1/2 right-3 text-paragraph" />}
            </button>
          </div>

          {errors.password && <p className="text-red-500 mt-1">{errors.password.message}</p>}
        </div>

        <div className="mt-5">
          <label htmlFor="rePassword" className="form-label">
            Confirm Password
          </label>

          <div className="relative">
            <input className="input-field px-4 py-1.5 pr-12"
              {...register("rePassword")}
              id="rePassword"
              type={hideRePassword ? "password" : "text"}
              placeholder="Confirm your password"
            />
            <button type="button"
              onClick={() => setHideRePassword(!hideRePassword)}>
              {hideRePassword ? <FaRegEye size={25} className="absolute top-1/2 -translate-y-1/2 right-3 text-paragraph" />
                : <FaRegEyeSlash size={25} className="absolute top-1/2 -translate-y-1/2 right-3 text-paragraph" />}
            </button>
          </div>

          {errors.rePassword && <p className="text-red-500 mt-1">{errors.rePassword.message}</p>}
        </div>

        <button
          type="submit"
          className="w-full btn-primary mt-3"
        >
          {isLoading ? <div className="flex items-center justify-center gap-2"><Spinner color="current" /> Creating acount...</div> : "Create acount"}

        </button>
      </form>


    </>
  )
}
