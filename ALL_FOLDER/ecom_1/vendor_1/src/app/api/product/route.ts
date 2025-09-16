import { NextResponse } from "next/server";
import { Product } from "@/types/product";
const API_BASE_URL = process.env.API_BASE_URL as string;
export async function GET(): Promise<
  NextResponse<{ error: string } | Product[]>
> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/vendor`, {
      headers: {
        "X-API-KEY": process.env.API_KEY as string,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const products: Product[] = await response.json();
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 }
    );
  }
}

interface PostRequestBody {
  name: string;
  price: string;
  description: string;
  image?: File;
}

export async function POST(
  request: Request
): Promise<NextResponse<{ error: string } | Product>> {
  try {
    const formData = await request.formData();
    const body: PostRequestBody = {
      name: formData.get("name") as string,
      price: formData.get("price") as string,
      description: formData.get("description") as string,
    };

    const image = formData.get("image") as File | null;
    if (image) {
      body.image = image;
    }

    const response = await fetch(`${API_BASE_URL}/api/products`, {
      method: "POST",
      headers: {
        "X-API-KEY": process.env.API_KEY as string,
      },
      body: formData,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || "Failed to create product");
    }

    const product: Product = await response.json();
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "An unknown error occurred",
      },
      { status: 500 }
    );
  }
}
