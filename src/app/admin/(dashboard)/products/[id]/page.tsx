import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminProductForm } from "@/components/admin/AdminProductForm";
import { getAdminProductById } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Edit Product — Admin",
};

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getAdminProductById(id);

  if (!record) {
    notFound();
  }

  return (
    <AdminProductForm
      mode="edit"
      productId={record.product.id}
      initialValues={{
        name: record.product.name,
        slug: record.product.slug,
        shortDescription: record.product.short_description,
        description: record.product.description,
        price: Number(record.product.price),
        category: record.product.category,
        materialSource: record.product.material_source,
        certificationStatus: record.product.certification_status,
        certificationNumber: record.product.certification_number ?? "",
        availability: record.product.availability,
        isSample: record.product.is_sample,
        specifications: Array.isArray(record.product.specifications)
          ? record.product.specifications
          : [],
        applications: Array.isArray(record.product.applications)
          ? record.product.applications
          : [],
        images: record.images.map((img) => ({
          src: img.src,
          alt: img.alt,
          sortOrder: img.sort_order,
        })),
        variants: record.variants.map((v) => ({
          name: v.name,
          price: Number(v.price),
        })),
        materials: record.materials.map((m) => ({
          materialName: m.material_name,
          sourceNote: m.source_note,
        })),
      }}
    />
  );
}
