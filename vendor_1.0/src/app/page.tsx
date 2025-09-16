"use client";

import {
  useGetUserInfoQuery,
  useLogoutMutation,
} from "@/redux/services/authApi";
import Cookies from "js-cookie";
import { useRouter } from "next/navigation";

export default function Home() {
  const { data: user, isLoading } = useGetUserInfoQuery();
  const [logout] = useLogoutMutation();
  const router = useRouter();
  const handleLogout = async () => {
    const res = await logout().unwrap();
    if (res.success) {
      Cookies.remove("accessToken");
      Cookies.remove("refreshToken");
      router.push("/login");
    }
  };
  return (
    <>
      <div className="container mx-auto mt-20 p-2">
        <div className="">
          {isLoading ? "Loading..." : ""}
          {user?.name}
        </div>
        <button
          onClick={handleLogout}
          className="py-1 px-2 bg-red-500 text-white rounded-md cursor-pointer"
        >
          Logout
        </button>
      </div>
    </>
  );
}
