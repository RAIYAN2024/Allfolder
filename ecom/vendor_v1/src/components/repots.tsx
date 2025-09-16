"use client";
import { ShoppingBag, ShoppingCart, DollarSign } from "lucide-react";
import { useTranslations } from "next-intl";

export default function ReportsPage() {
  const t = useTranslations("Reports");
  return (
    <div className="mt-20">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6 md:mb-8">
        {t("Title")}
      </h1>

      <div className="flex flex-col lg:flex-row gap-4 md:gap-4 ">
        {/* Orders Card */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg  w-full">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              {t("total_orders")}
            </p>
            <p className="text-2xl font-bold text-gray-900">5610</p>
          </div>
        </div>

        {/* Products Card */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg  w-full">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <ShoppingCart className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              {t("total_products")}
            </p>
            <p className="text-2xl font-bold text-gray-900">23</p>
          </div>
        </div>

        {/* Transactions Card */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg  w-full">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              {t("total_transactions")}
            </p>
            <p className="text-2xl font-bold text-gray-900">1942</p>
          </div>
        </div>

        {/* Transactions Card */}
        <div className="flex items-center gap-4 bg-white p-4 rounded-lg w-full">
          <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
              {t("total_transactions")}
            </p>
            <p className="text-2xl font-bold text-gray-900">1942</p>
          </div>
        </div>
      </div>
    </div>
  );
}
