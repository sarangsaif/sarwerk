import { notFound } from "next/navigation";

export const dynamicParams = true;
export const generateStaticParams = () => [];

export default function Missing(): never {
  notFound();
}
