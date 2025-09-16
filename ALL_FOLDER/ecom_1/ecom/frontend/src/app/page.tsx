import Image from "next/image";
import { data } from "@/app/data";
import { Card, CardContent } from "@/components/ui/card";
import { FaStar } from "react-icons/fa6";
import Banner from "@/components/banner/page";
export default function Home() {
  const Data = data();
  const usdToBdt = (usd: string | number, rate = 117.5) => {
    const dollar = typeof usd === "string" ? parseFloat(usd) : usd;
    return `${(dollar * rate).toFixed(0)}`;
  };

  return (
    <>
      <div className="container mx-auto mt-20 p-2 xl:px-36">
        <Banner />
        <div className="font-sans mb-2 text-[22px]">Jsut For You</div>
        <div className="grid grid-cols-2 2xl:grid-cols-6 lg:grid-cols-5 md:grid-cols-3 gap-2">
          {Data.map((item, i) => (
            <Card key={i} className="shadow-none border-none rounded-none py-3">
              <CardContent className="px-2">
                <Image
                  src={item.image}
                  alt={item.image}
                  width={2500}
                  height={2500}
                  priority
                  className="w-full"
                />
                <p className="text-xs font-semibold font-sans line-clamp-2 h-[32px]">
                  {item.title}
                </p>
                <p className="font-bold">
                  <span className="font-extrabold text-md">৳</span>
                  {usdToBdt(item.price)}
                </p>
                <p className="flex gap-0.5 text-xs">
                  {Array(Math.round(item.rating))
                    .fill(0)
                    .map((_, i) => (
                      <span key={i}>
                        <FaStar className="text-[#e5780b]" />
                      </span>
                    ))}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
