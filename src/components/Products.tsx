import React, { useEffect, useState } from "react";

interface Product {
    id: number;
    title: string;
    description: string;
}

interface ProductsResponse {
    products: Product[];
}

const Products: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchProducts = async (): Promise<void> => {
            try {
                const res = await fetch("https://dummyjson.com/products");

                if (!res.ok) throw new Error("Failed to fetch");

                const data: ProductsResponse = await res.json();
                setProducts(data.products);
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Unknown error");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            <h2>Products List</h2>
            {products.map((item) => (
                <div key={item.id}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                </div>
            ))}
        </div>
    );
};

export default Products;