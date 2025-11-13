import type { NextApiRequest, NextApiResponse } from "next";
import productData from "../../../data/products.json";

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  description: string;
}

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Product[] | { message: string }>
) {
  if (req.method === "GET") {
    res.status(200).json(productData);
  }
}
