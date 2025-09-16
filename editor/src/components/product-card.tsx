"use client";
import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import Image from "next/image";
import { Skeleton } from "./ui/skeleton";
import { useGetProductsQuery } from "@/redux/services/product";

export default function ProductCard() {
  const { data: product, isLoading, isError } = useGetProductsQuery();
  return (
    <div className="md:mt-15 mt-4 space-y-4 md:space-y-6">
      <div className="text-xl md:text-2xl font-bold px-2 md:px-0">
        <h2>Just For You</h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 md:gap-4">
        {isLoading
          ? // Skeleton loading state
            Array.from({ length: 24 }).map((_, index) => (
              <Card
                key={index}
                className="border-none shadow-none rounded-none overflow-hidden py-0 bg-white"
              >
                <CardContent className="px-0">
                  <Skeleton className="aspect-square animate-none! w-full rounded-none mb-3 md:mb-4 flex justify-center items-center">
                    <span className="text-4xl font-bold font-sans text-gray-300">
                      {" "}
                      Elight
                    </span>
                  </Skeleton>
                  <div className="px-2 mb-3">
                    <Skeleton className="h-6 w-full mb-2 rounded-none " />
                    <Skeleton className="h-6 w-full rounded-none " />
                  </div>
                </CardContent>
              </Card>
            ))
          : // Actual product cards
            product?.map((item: any, index: number) => (
              <Card
                key={index}
                className="border-none shadow-none rounded-none gap-0 overflow-hidden py-0 bg-white"
              >
                <CardContent className="px-0">
                  <div className="relative aspect-square overflow-hidden  bg-gray-10">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={2500}
                      height={2500}
                      className="aspect-square"
                      priority={index === 0}
                    />
                  </div>
                  <p className="text-xs md:text-sm font-sans font-semibold line-clamp-2 mt-3 md:mt-4 px-2">
                    {item.title}
                  </p>
                  {item.price && (
                    <p className="text-sm font-medium text-primary mt-1 md:mt-2 px-2 mb-3">
                      ${item.price.toFixed(2)}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
      </div>
    </div>
  );
}
