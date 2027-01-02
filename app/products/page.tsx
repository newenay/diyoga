"use client";

import { useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  features: string[];
}

interface ProductsData {
  products: Product[];
}

interface ModalState {
  isOpen: boolean;
  product: Product | null;
}

type Category = "all" | "Equipment" | "Accessories";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<Category>("all");
  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    product: null,
  });

  // Fetch products from JSON file
  useEffect(() => {
    fetch("/products.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load products");
        }
        return res.json() as Promise<ProductsData>;
      })
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Filter products by selected category
  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "all") {
      return true;
    }
    return product.category === selectedCategory;
  });

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && modalState.isOpen) {
        closeModal();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalState.isOpen]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (modalState.isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalState.isOpen]);

  const openProductModal = (product: Product) => {
    setModalState({ isOpen: true, product });
  };

  const closeModal = () => {
    setModalState({ isOpen: false, product: null });
  };

  const formatPrice = (price: number) => {
    return `$${price.toFixed(2)}`;
  };

  const renderCategoryButton = (
    category: Category,
    label: string
  ) => {
    const isSelected = selectedCategory === category;
    return (
      <button
        key={category}
        onClick={() => setSelectedCategory(category)}
        className={`px-4 py-2 font-medium rounded-lg transition-colors ${
          isSelected
            ? "bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
            : "bg-white hover:bg-zinc-100 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 border border-zinc-300 dark:border-zinc-600"
        }`}
      >
        {label}
      </button>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-4xl flex-col mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-zinc-600 dark:text-zinc-400">Loading products...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
        <main className="flex flex-1 w-full max-w-4xl flex-col mx-auto px-4 py-16">
          <div className="text-center">
            <p className="text-red-600 dark:text-red-400">Error: {error}</p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-zinc-50 font-sans dark:bg-black">
      {/* Navigation Menu */}
      <nav className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo - clickable to go home */}
            <a
              href="/"
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
              aria-label="Go to home page"
            >
              <img
                src="/images/diyoga_temp_logo.png"
                alt="Diyoga Logo"
                className="h-10 w-10 dark:invert"
              />
              <span className="font-semibold text-zinc-900 dark:text-white">
                Diyoga
              </span>
            </a>

            {/* Navigation Links */}
            <div className="flex items-center space-x-6">
              <a
                href="/modal"
                className="text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
              >
                About & Contact
              </a>
              <a
                href="/products"
                className="text-sm font-medium text-blue-600 dark:text-blue-400"
              >
                Products
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Products Grid */}
      <main className="flex flex-1 w-full max-w-6xl flex-col mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-zinc-900 dark:text-white">
            Our Products
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400">
            Discover our collection of premium yoga and meditation accessories
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {renderCategoryButton("all", "All Products")}
          {renderCategoryButton("Equipment", "Equipment")}
          {renderCategoryButton("Accessories", "Accessories")}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white dark:bg-zinc-900 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => openProductModal(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openProductModal(product);
                  }
                }}
                aria-label={`View details for ${product.name}`}
              >
                {/* Product Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                  <span className="text-4xl">
                    {product.category === "Equipment" ? "🧘" : "🧘‍♀️"}
                  </span>
                </div>

                {/* Product Info */}
                <div className="p-6">
                  <span className="text-xs font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                    {product.category}
                  </span>
                  <h3 className="text-xl font-semibold mt-2 text-zinc-900 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mt-2 text-sm line-clamp-2">
                    {product.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-2xl font-bold text-zinc-900 dark:text-white">
                      {formatPrice(product.price)}
                    </span>
                    <button
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProductModal(product);
                      }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-zinc-600 dark:text-zinc-400 text-lg">
                No products found in this category.
              </p>
            </div>
          )}
        </div>

        {/* Results count */}
        {filteredProducts.length > 0 && (
          <p className="text-center text-zinc-600 dark:text-zinc-400 mt-8">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        )}
      </main>

      {/* Product Modal */}
      {modalState.isOpen && modalState.product && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 transition-opacity"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* Modal */}
          <div
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <div
              className="bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl w-full max-w-lg transform transition-all"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="relative">
                <div className="h-40 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 flex items-center justify-center">
                  <span className="text-6xl">
                    {modalState.product.category === "Equipment"
                      ? "🧘"
                      : "🧘‍♀️"}
                  </span>
                </div>
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 transition-colors p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-zinc-800"
                  aria-label="Close modal"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>

              {/* Modal Content */}
              <div className="p-6">
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                  {modalState.product.category}
                </span>
                <h2
                  id="modal-title"
                  className="text-2xl font-bold mt-1 text-zinc-900 dark:text-white"
                >
                  {modalState.product.name}
                </h2>
                <p className="text-3xl font-bold mt-2 text-zinc-900 dark:text-white">
                  {formatPrice(modalState.product.price)}
                </p>
                <p className="text-zinc-600 dark:text-zinc-400 mt-4">
                  {modalState.product.description}
                </p>

                <div className="mt-6">
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-white mb-3">
                    Features
                  </h3>
                  <ul className="space-y-2">
                    {modalState.product.features.map((feature, index) => (
                      <li
                        key={index}
                        className="flex items-start text-zinc-600 dark:text-zinc-400"
                      >
                        <svg
                          className="w-5 h-5 text-green-600 dark:text-green-400 mr-2 flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex gap-4">
                  <button
                    className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white font-semibold rounded-lg transition-colors"
                    onClick={() => {
                      alert(`Added ${modalState.product.name} to cart!`);
                    }}
                  >
                    Add to Cart
                  </button>
                  <button
                    onClick={closeModal}
                    className="px-6 py-3 bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-zinc-900 dark:text-white font-semibold rounded-lg transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
