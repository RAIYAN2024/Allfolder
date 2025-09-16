import BannerSlider from "@/components/banner-slider";
import Header from "@/components/header";
import ProductCard from "@/components/product-card";

async function getBanners() {
  const res = await fetch("http://localhost:4100/api/banner", {
    cache: "no-store", // always fresh (or "force-cache" if you want SSR cache)
  });
  const data = await res.json();
  return data.banners;
}

export default async function HomePage() {
  const banners = await getBanners();
  return (
    <>
      <Header />
      <div className="container mx-auto p-2  xl:px-36">
        <BannerSlider banners={banners} />
        <ProductCard />
      </div>
    </>
  );
}
