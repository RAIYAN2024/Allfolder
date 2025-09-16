import StickyHeader from "@/components/header";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
export default function Home() {
  return (
    <>
      <StickyHeader />
      <div className="container mx-auto xl:mt-20 p-2">
        <div className="flex xl:justify-start gap-3 mb-20">
          <div className="max-w-[30rem] w-full">
            <Card className="border-none shadow-none">
              <CardContent>
                <div className="flex flex-col md:flex-row justify-start md:items-center gap-3">
                  <div className="flex-shrunk-0">
                    <Image
                      src="/founder.jpg"
                      alt="logo"
                      width={80}
                      height={80}
                      className="rounded-full"
                      priority
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-md font-bold font-sans">
                      Teacher:
                    </span>
                    <span className="text-md font-bold">MD Zarif AL Imran</span>
                    <span className="text-md font-bold">Founder:</span>
                    <span className="text-md font-bold">ZBAC</span>
                    <span className="font-bold fonst-sans">
                      Studies at Rangpur Medical College Hospital
                    </span>
                  </div>
                </div>
                {/* <span>Stady at RANGPUR MEDICAL CALEGE</span> */}
              </CardContent>
            </Card>

            <Card className="border-none shadow-none mt-5">
              <CardContent>
                <div className="flex flex-col md:flex-row justify-start md:items-center gap-3">
                  <div className="flex-shrunk-0">
                    <Image
                      src="/developer_2.jpg"
                      alt="logo"
                      width={80}
                      height={80}
                      priority
                      className="rounded-full"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-md font-bold font-sans">
                      Developer:
                    </span>
                    <span className="text-md font-bold">MD RAIYAN SIDDIK</span>
                    <span>❤️শিরায় শিরায় রক্ত জারিফ ভাইয়ার বক্ত❤️</span>
                    <span className="text-md font-bold">Description:</span>
                    {/* <span className="font-bold">Studies at CPSCBUSMS</span> */}
                    <span className="font-bold">
                      I am not a good student but i never give up
                    </span>
                  </div>
                </div>
                {/* <span>Stady at RANGPUR MEDICAL CALEGE</span> */}
              </CardContent>
            </Card>
          </div>

          {/* <Image src="/biology.png" alt="" fill className="w-full h-auto" /> */}
        </div>
        <div className="font-bold mb-3">
          😊শুধুমাত্র এইচএসসি ২০২৬ এর জন্য ভন্ডো লাভার বায়োলজি😊
        </div>
        <span className="uppercase font-bold">ZBAC চলো জীববিজ্ঞান পড়ি</span>
        <div className="grid xl:grid-cols-4 md:grid-col-4 sm:grid-cols-2 gap-3 mt-3">
          <Card className="border-none shadow-none">
            <CardContent className="px-4">
              <div>
                <span className="font-bold">Lecture : 1</span>
              </div>
              <div>
                <span className="font-bold">অধ্যায় : ৪</span>
              </div>
              <div>
                <span className="font-bold text-sm">অনুজীব</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-none">
            <CardContent className="px-4">
              <div>
                <span className="font-bold">Lecture : 2</span>
              </div>
              <div>
                <span className="font-bold">অধ্যায় : ৪</span>
              </div>
              <div>
                <span className="font-bold text-sm">অনুজীব</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-none">
            <CardContent className="px-4">
              <div>
                <span className="font-bold">Lecture : 3</span>
              </div>
              <div>
                <span className="font-bold">অধ্যায় : ৪</span>
              </div>
              <div>
                <span className="font-bold text-sm">অনুজীব</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-none">
            <CardContent className="px-4">
              <div>
                <span className="font-bold">Lecture : 4</span>
              </div>
              <div>
                <span className="font-bold">অধ্যায় : ৪</span>
              </div>
              <div>
                <span className="font-bold text-sm">অনুজীব</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
