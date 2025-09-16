"use client";

import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { useEffect, useState } from "react";
import Cookies from "js-cookie";

interface IData {
  store_name: { en: string; bn: string };
  status: string;
}

export default function HomeNew() {
  const [data, setData] = useState<IData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/product`);
        setData(res.data.data);
      } catch (error) {
        console.error("Failed to fetch vendor:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);
  return (
    <div className="container mx-auto mt-20 p-4">
      <Card className="border-none shadow-none py-4">
        <CardContent className="px-5">
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className=" flex-shrink-0">
              {loading ? (
                <div className="w-[80px] h-[80px] rounded-full bg-gray-200 animate-pulse" />
              ) : (
                <>
                  <img
                    src="https://images.icon-icons.com/1857/PNG/96/shop_117803.png"
                    className="w-[80px] h-[80px] rounded-full border object-cover"
                    alt={data?.store_name?.en}
                  />
                </>
              )}
            </div>
            <div className="flex-1 min-w-0">
              {loading ? (
                <div className="h-5 w-64 bg-gray-200 animate-pulse rounded-md" />
              ) : (
                <span className="font-semibold text-lg md:text-xl uppercase">
                  {data?.store_name?.en}
                </span>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
