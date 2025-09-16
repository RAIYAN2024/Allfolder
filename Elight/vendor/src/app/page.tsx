"use client";
import AuthHeader from "@/components/auth-header";
import { useGetUserInfoQuery } from "@/redux/services/authApi";
export default function Home() {
  const { data, isLoading } = useGetUserInfoQuery();
  return (
    <>
      <AuthHeader />
      <div className="container mt-36 p-2 mx-auto">
        {isLoading ? "Loading...." : ""}
        <span>{data?.name}</span>
      </div>
    </>
  );
}
