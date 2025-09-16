"use client";
import { useEffect, useRef, useState } from "react";

interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  price?: string;
}

export default function S3ImageManager() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const productNameRef = useRef<HTMLInputElement>(null);
  const productDescRef = useRef<HTMLTextAreaElement>(null);

  // Handle file select
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;

    if (!f.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const removeSelectedImage = () => {
    setFile(null);
    setPreview(null);
  };

  const handleUpload = () => {
    if (!file) {
      alert("Please select an image to upload.");
      return;
    }
    if (!productNameRef.current?.value.trim()) {
      alert("Please enter a product name.");
      return;
    }

    setProgress(0);
    let progressVal = 0;
    const interval = setInterval(() => {
      progressVal += 5;
      setProgress(progressVal);

      if (progressVal >= 100) {
        clearInterval(interval);

        // Simulate adding product
        const newProduct: Product = {
          id: Date.now().toString(),
          name: productNameRef.current?.value || "Unnamed",
          description: productDescRef.current?.value || "",
          imageUrl: preview || "",
          price: "$99.99",
        };

        setProducts((prev) => [newProduct, ...prev]);
        resetForm();
        alert("Upload complete! (Simulated)");
      }
    }, 150);
  };

  const resetForm = () => {
    setFile(null);
    setPreview(null);
    if (productNameRef.current) productNameRef.current.value = "";
    if (productDescRef.current) productDescRef.current.value = "";
    setProgress(0);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this product?")) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
    }
  };

  useEffect(() => {
    // Simulate loading products
    setTimeout(() => {
      setProducts([
        {
          id: "1",
          name: "Wireless Headphones",
          description:
            "Noise cancelling wireless headphones with premium sound quality.",
          price: "$199.99",
        },
        {
          id: "2",
          name: "Smart Watch",
          description:
            "Feature-rich smartwatch with health monitoring and notifications.",
          price: "$249.99",
        },
        {
          id: "3",
          name: "Portable Speaker",
          description:
            "Waterproof Bluetooth speaker with 360° sound and long battery life.",
          price: "$129.99",
        },
        {
          id: "4",
          name: "Phone Charger",
          description:
            "Fast charging USB-C charger with built-in cable management.",
          price: "$39.99",
        },
      ]);
      setLoading(false);
    }, 2000);
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Amazon S3 Image Manager
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Upload, manage, and display product images using Amazon S3,
          Express.js, and Mongoose with this comprehensive solution.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Upload Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-6 text-slate-800 flex items-center">
            <i className="fas fa-cloud-upload-alt mr-3 text-blue-500"></i>
            Upload Product Image
          </h2>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Product Name
            </label>
            <input
              type="text"
              ref={productNameRef}
              placeholder="Enter product name"
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Product Description
            </label>
            <textarea
              ref={productDescRef}
              placeholder="Enter product description"
              rows={3}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            ></textarea>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Product Image
            </label>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="fileInput"
                className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer bg-slate-50 hover:bg-slate-100"
              >
                <div className="flex flex-col items-center justify-center pt-5 pb-6">
                  <i className="fas fa-cloud-upload-alt text-3xl text-slate-400 mb-2"></i>
                  <p className="mb-2 text-sm text-slate-500">
                    <span className="font-semibold">Click to upload</span> or
                    drag and drop
                  </p>
                  <p className="text-xs text-slate-500">
                    PNG, JPG, GIF up to 10MB
                  </p>
                </div>
                <input
                  id="fileInput"
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileSelect}
                />
              </label>
            </div>
          </div>

          {/* Progress */}
          {progress > 0 && (
            <div className="mb-6">
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium text-slate-700">
                  Upload Progress
                </span>
                <span className="text-sm font-medium text-slate-700">
                  {progress}%
                </span>
              </div>
              <div className="h-2 bg-slate-200 rounded">
                <div
                  className="h-2 bg-blue-500 rounded transition-all"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Preview */}
          {preview && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Image Preview
              </label>
              <div className="relative inline-block">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-40 h-40 object-cover rounded-lg shadow-md"
                />
                <button
                  onClick={removeSelectedImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs shadow-md"
                >
                  <i className="fas fa-times"></i>
                </button>
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center"
          >
            <i className="fas fa-upload mr-2"></i>
            Upload to S3 Bucket
          </button>
        </div>

        {/* Instructions Placeholder */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-6 text-slate-800 flex items-center">
            <i className="fas fa-code mr-3 text-purple-500"></i>
            Server Implementation
          </h2>
          <p className="text-slate-600">
            (In real app, connect this frontend to your Express + AWS S3 API.)
          </p>
        </div>
      </div>

      {/* Gallery */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-6 text-slate-800 flex items-center">
          <i className="fas fa-images mr-3 text-green-500"></i>
          Product Gallery
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="border border-slate-200 rounded-lg overflow-hidden"
                >
                  <div className="animate-pulse h-48 w-full bg-slate-200"></div>
                  <div className="p-4 space-y-2">
                    <div className="animate-pulse h-5 w-3/4 bg-slate-200"></div>
                    <div className="animate-pulse h-4 w-full bg-slate-200"></div>
                    <div className="animate-pulse h-4 w-1/2 bg-slate-200"></div>
                  </div>
                </div>
              ))
            : products.map((p) => (
                <div
                  key={p.id}
                  className="border border-slate-200 rounded-lg overflow-hidden"
                >
                  <div className="h-48 bg-slate-100 flex items-center justify-center">
                    {p.imageUrl ? (
                      <img
                        src={p.imageUrl}
                        alt={p.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <i className="fas fa-camera text-3xl text-slate-300"></i>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-slate-800 mb-1">
                      {p.name}
                    </h3>
                    <p className="text-sm text-slate-600 mb-2">
                      {p.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">
                        {p.price || ""}
                      </span>
                      <button
                        onClick={() => handleDelete(p.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
}
