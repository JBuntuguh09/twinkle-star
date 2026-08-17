"use client";

import { LoginResponse } from "@/components/utils/Interfaces";
import useRequests from "@/components/utils/UseRequests";
import { ArrowRight, Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import Cookies from "js-cookie";

export default function LoginForm() {
  const router = useRouter()
  const {httpPostAsync} = useRequests()
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false) 

  const navigateTo=async()=>{

    try {
      setIsLoading(true)
      const res: LoginResponse = await httpPostAsync("/auth/login", {
          username: email,
          password: password
      })

      if(res.status){
        Cookies.set("userId", res.data.user.id.toString() || "")
        Cookies.set("token", res.data.access_token || "")
        Cookies.set("username", res.data.user.username || "")
        let name = res.data.user.person.firstName + " "+res.data.user.person.lastName
        if(res.data.user.person.middleName !== null){
          name = res.data.user.person.firstName + " "+res.data.user.person.lastName+" "+res.data.user.person.lastName
        }
        Cookies.set("name", name)
        Cookies.set("branchId", res.data.user.person.branch.id.toString() || "")
        Cookies.set("branchName", res.data.user.person.branch.name || "")
        Cookies.set("orgId", res.data.user.person.branch.organization?.id.toString() || "")


        toast.success("Successfully logged in")
        router.push('/dashboard')
      }else{
        toast.error(res.message + ": Error. Failed to login. Please try again......")
        
      }

      
    } catch (error: any) {
      toast.error(error.message)
    
    }finally{
      setIsLoading(false)
    }
  }
  return (
   <div>

      <h2 className="text-3xl font-bold mb-2">
        Welcome Back
      </h2>

      <p className="text-gray-500 mb-8">
        Sign in to continue
      </p>

      {/* EMAIL */}
      <div className="mb-5">
        <label className="text-sm font-medium text-gray-600">
          Email
        </label>

        <div className="flex items-center border rounded-lg mt-2 px-3 focus-within:border-blue-500 transition outline-black outline-2">
          <Mail className="text-gray-800 w-4 h-4" />

          <input
            type="email"
            placeholder="you@example.com"
            className="w-full p-3 outline-none"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
         
        </div>
      </div>

      {/* PASSWORD */}
      <div className="mb-3">
        <label className="text-sm font-medium text-gray-600">
          Password
        </label>

        <div className="flex items-center border rounded-lg mt-2 px-3 focus-within:border-blue-500 transition  outline-black outline-2">
          <Lock className="text-gray-800 w-4 h-4" />

          <input
            type={showPassword?"text":"password"}
            placeholder="••••••••"
            className="w-full p-3 outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
           <button onClick={()=> setShowPassword(!showPassword)}>
            {!showPassword ? <EyeOff /> : <Eye/>}
          </button>
        </div>
      </div>

      {/* FORGOT PASSWORD */}
      <div className="flex justify-end mb-6">
        <Link href={"/auth/forgot-password"}  className="text-sm text-blue-600 hover:underline">
          Forgot password?
        </Link>
      </div>

      {/* LOGIN BUTTON */}
      <button
      disabled={isLoading}
      onClick={()=>navigateTo()}
        className="flex items-center justify-center gap-2 w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
      >
        Sign In
        <ArrowRight size={18} />
      </button>

      {/* SIGN UP */}
      <p className="text-center text-sm text-gray-500 mt-6">
        Don't have an account?{" "}
        <Link href={"/register"} className="text-blue-600 cursor-pointer hover:underline">
          Sign up
        </Link>
      </p>

    </div>
  );
}