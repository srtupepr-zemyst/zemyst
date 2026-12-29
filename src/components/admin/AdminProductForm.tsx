"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  Delete02Icon,
  PlusSignIcon,
} from "@hugeicons/core-free-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { createProduct, updateProduct } from "@/lib/actions/admin-products";
import { productFormSchema, type ProductFormInput } from "@/lib/validations";

type ProductFormProps = {
  mode: "create" | "edit";
  productId?: string;
  initialValues?: Partial<ProductFormInput>;
};

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function AdminProductForm({
  mode,
  productId,
  initialValues,
}: ProductFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [slugTouched, setSlugTouched] = useState(mode === "edit");

  const [name, setName] = useState(initialValues?.name ?? "");
  const [slug, setSlug] = useState(initialValues?.slug ?? "");
  const [shortDescription, setShortDescription] = useState(
    initialValues?.shortDescription ?? ""
  );
  const [description, setDescription] = useState(
    initialValues?.description ?? ""
  );
  const [price, setPrice] = useState(
    initialValues?.price !== undefined ? String(initialValues.price) : "0"
  );
  const [category, setCategory] = useState(initialValues?.category ?? "");
  const [materialSource, setMaterialSource] = useState(
    initialValues?.materialSource ?? ""
  );
  const [certificationStatus, setCertificationStatus] = useState<
    "pending" | "obtained" | "not_applicable"
  >(initialValues?.certificationStatus ?? "pending");
  const [certificationNumber, setCertificationNumber] = useState(
    initialValues?.certificationNumber ?? ""
  );
  const [availability, setAvailability] = useState<
    "in-stock" | "out-of-stock" | "pre-order"
  >(initialValues?.availability ?? "in-stock");
  const [isSample, setIsSample] = useState(initialValues?.isSample ?? false);

  const [specifications, setSpecifications] = useState<
    { key: string; value: string }[]
  >(initialValues?.specifications ?? []);
  const [applications, setApplications] = useState<string[]>(
    initialValues?.applications ?? []
  );
  const [images, setImages] = useState<
    { src: string; alt: string; sortOrder: number }[]
  >(initialValues?.images ?? []);
  const [variants, setVariants] = useState<{ name: string; price: number }[]>(
    initialValues?.variants ?? []
  );
  const [materials, setMaterials] = useState<
    { materialName: string; sourceNote: string }[]
  >(initialValues?.materials ?? []);

  const handleNameChange = (value: string) => {
    setName(value);
    if (!slugTouched) {
      setSlug(toSlug(value));
    }
  };

  const handleCertificationStatusChange = (
    value: "pending" | "obtained" | "not_applicable"
  ) => {
    setCertificationStatus(value);
    if (value !== "obtained") {
      setCertificationNumber("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const payload: ProductFormInput = {
      name,
      slug,
      shortDescription,
      description,
      price: Number(price),
      category,
      materialSource,
      certificationStatus,
      certificationNumber:
        certificationStatus === "obtained" ? certificationNumber : "",
      availability,
      isSample,
      specifications: specifications.filter(
        (s) => s.key.trim() && s.value.trim()
      ),
      applications: applications.map((a) => a.trim()).filter(Boolean),
      images: images
        .filter((i) => i.src.trim())
        .map((i, idx) => ({
          src: i.src.trim(),
          alt: i.alt.trim(),
          sortOrder: Number.isFinite(i.sortOrder) ? i.sortOrder : idx,
        })),
      variants: variants
        .filter((v) => v.name.trim())
        .map((v) => ({ name: v.name.trim(), price: Number(v.price) || 0 })),
      materials: materials
        .filter((m) => m.materialName.trim())
        .map((m) => ({
          materialName: m.materialName.trim(),
          sourceNote: m.sourceNote.trim(),
        })),
    };

    const parsed = productFormSchema.safeParse(payload);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      setSubmitting(false);
      return;
    }

    try {
      const result =
        mode === "edit" && productId
          ? await updateProduct(productId, parsed.data)
          : await createProduct(parsed.data);

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        mode === "edit" ? "Product updated" : "Product created"
      );
      router.push("/admin/products");
      router.refresh();
    } catch {
      toast.error("Unable to save product.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              strokeWidth={2}
              className="size-3.5"
              aria-hidden="true"
            />
            Back to Products
          </Link>
          <h1 className="mt-2 font-heading text-2xl font-semibold text-charcoal">
            {mode === "edit" ? "Edit Product" : "New Product"}
          </h1>
        </div>
      </div>

      {/* Core details */}
      <div className="space-y-5 rounded-3xl border border-border bg-white p-6">
        <h2 className="font-heading text-base font-semibold text-charcoal">
          Core Information
        </h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="prod-name"
              className="mb-1 block text-xs font-medium text-charcoal"
            >
              Product Name *
            </label>
            <Input
              id="prod-name"
              value={name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g., Rice Stubble Food Tray"
              required
              className="bg-ivory/60"
            />
          </div>

          <div>
            <label
              htmlFor="prod-slug"
              className="mb-1 block text-xs font-medium text-charcoal"
            >
              Slug *
            </label>
            <Input
              id="prod-slug"
              value={slug}
              onChange={(e) => {
                setSlugTouched(true);
                setSlug(toSlug(e.target.value));
              }}
              placeholder="rice-stubble-food-tray"
              required
              className="bg-ivory/60 font-mono text-xs"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label
              htmlFor="prod-price"
              className="mb-1 block text-xs font-medium text-charcoal"
            >
              Base Price (USD) *
            </label>
            <Input
              id="prod-price"
              type="number"
              step="0.01"
              min="0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="bg-ivory/60"
            />
          </div>

          <div>
            <label
              htmlFor="prod-category"
              className="mb-1 block text-xs font-medium text-charcoal"
            >
              Category *
            </label>
            <Input
              id="prod-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              placeholder="e.g., Food Service"
              required
              className="bg-ivory/60"
            />
          </div>

          <div>
            <label
              htmlFor="prod-availability"
              className="mb-1 block text-xs font-medium text-charcoal"
            >
              Availability
            </label>
            <Select
              value={availability}
              onValueChange={(value) =>
                setAvailability(
                  (value as "in-stock" | "out-of-stock" | "pre-order") ??
                    "in-stock"
                )
              }
            >
              <SelectTrigger id="prod-availability" className="w-full bg-ivory/60">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="in-stock">In Stock</SelectItem>
                <SelectItem value="out-of-stock">Out of Stock</SelectItem>
                <SelectItem value="pre-order">Pre-order</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label
            htmlFor="prod-material-source"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Primary Material Source
          </label>
          <Input
            id="prod-material-source"
            value={materialSource}
            onChange={(e) => setMaterialSource(e.target.value)}
            placeholder="Agricultural waste: rice stubble"
            className="bg-ivory/60"
          />
        </div>

        <div>
          <label
            htmlFor="prod-short-desc"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Short Description
          </label>
          <Input
            id="prod-short-desc"
            value={shortDescription}
            onChange={(e) => setShortDescription(e.target.value)}
            className="bg-ivory/60"
          />
        </div>

        <div>
          <label
            htmlFor="prod-desc"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Full Description
          </label>
          <Textarea
            id="prod-desc"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="bg-ivory/60"
          />
        </div>

        {/* Certification rule */}
        <div className="grid gap-4 rounded-2xl border border-sage/45 bg-ivory/60 p-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="prod-cert-status"
              className="mb-1 block text-xs font-medium text-charcoal"
            >
              Certification Status
            </label>
            <Select
              value={certificationStatus}
              onValueChange={(value) =>
                handleCertificationStatusChange(
                  (value as "pending" | "obtained" | "not_applicable") ??
                    "pending"
                )
              }
            >
              <SelectTrigger id="prod-cert-status" className="w-full bg-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="obtained">Obtained</SelectItem>
                <SelectItem value="not_applicable">Not Applicable</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {certificationStatus === "obtained" ? (
            <div>
              <label
                htmlFor="prod-cert-number"
                className="mb-1 block text-xs font-medium text-charcoal"
              >
                Certification Number *
              </label>
              <Input
                id="prod-cert-number"
                value={certificationNumber}
                onChange={(e) => setCertificationNumber(e.target.value)}
                placeholder="Traceable certificate ID"
                required
                className="bg-white"
              />
            </div>
          ) : (
            <p className="self-center text-xs text-muted-foreground">
              Certification number must remain empty unless status is set to
              &ldquo;Obtained&rdquo;.
            </p>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <Checkbox
            id="prod-is-sample"
            checked={isSample}
            onCheckedChange={(checked) => setIsSample(checked === true)}
          />
          <label htmlFor="prod-is-sample" className="text-xs text-charcoal">
            Mark as sample data (displays &ldquo;Sample data&rdquo; badge)
          </label>
        </div>
      </div>

      {/* Specifications */}
      <div className="space-y-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-semibold text-charcoal">
            Specifications
          </h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setSpecifications([...specifications, { key: "", value: "" }])
            }
          >
            <HugeiconsIcon
              icon={PlusSignIcon}
              strokeWidth={2}
              className="size-3.5"
              aria-hidden="true"
            />
            Add row
          </Button>
        </div>
        {specifications.map((spec, idx) => (
          <div key={idx} className="grid gap-2 sm:grid-cols-12">
            <Input
              placeholder="Key"
              value={spec.key}
              onChange={(e) => {
                const next = [...specifications];
                next[idx] = { ...next[idx], key: e.target.value };
                setSpecifications(next);
              }}
              className="bg-ivory/60 sm:col-span-5"
            />
            <Input
              placeholder="Value"
              value={spec.value}
              onChange={(e) => {
                const next = [...specifications];
                next[idx] = { ...next[idx], value: e.target.value };
                setSpecifications(next);
              }}
              className="bg-ivory/60 sm:col-span-6"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove specification"
              onClick={() =>
                setSpecifications(specifications.filter((_, i) => i !== idx))
              }
              className="text-destructive"
            >
              <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Applications */}
      <div className="space-y-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-semibold text-charcoal">
            Applications
          </h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setApplications([...applications, ""])}
          >
            <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} className="size-3.5" />
            Add application
          </Button>
        </div>
        {applications.map((app, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <Input
              placeholder="e.g., Takeaway meal service"
              value={app}
              onChange={(e) => {
                const next = [...applications];
                next[idx] = e.target.value;
                setApplications(next);
              }}
              className="bg-ivory/60"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove application"
              onClick={() =>
                setApplications(applications.filter((_, i) => i !== idx))
              }
              className="text-destructive"
            >
              <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Images (manual URLs only — upload deferred) */}
      <div className="space-y-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-heading text-base font-semibold text-charcoal">
              Images
            </h2>
            <p className="text-xs text-muted-foreground">
              Use local paths (e.g. /images/product-1.jpg) or external URLs.
              File upload is deferred.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setImages([
                ...images,
                { src: "", alt: "", sortOrder: images.length },
              ])
            }
          >
            <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} className="size-3.5" />
            Add image
          </Button>
        </div>
        {images.map((img, idx) => (
          <div key={idx} className="grid gap-2 sm:grid-cols-12">
            <Input
              placeholder="/images/product-1.jpg"
              value={img.src}
              onChange={(e) => {
                const next = [...images];
                next[idx] = { ...next[idx], src: e.target.value };
                setImages(next);
              }}
              className="bg-ivory/60 sm:col-span-5"
            />
            <Input
              placeholder="Alt description"
              value={img.alt}
              onChange={(e) => {
                const next = [...images];
                next[idx] = { ...next[idx], alt: e.target.value };
                setImages(next);
              }}
              className="bg-ivory/60 sm:col-span-5"
            />
            <Input
              type="number"
              min="0"
              value={img.sortOrder}
              onChange={(e) => {
                const next = [...images];
                next[idx] = {
                  ...next[idx],
                  sortOrder: Number(e.target.value) || 0,
                };
                setImages(next);
              }}
              className="bg-ivory/60 sm:col-span-1"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove image"
              onClick={() => setImages(images.filter((_, i) => i !== idx))}
              className="text-destructive"
            >
              <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Variants */}
      <div className="space-y-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-semibold text-charcoal">
            Variants
          </h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setVariants([...variants, { name: "", price: 0 }])}
          >
            <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} className="size-3.5" />
            Add variant
          </Button>
        </div>
        {variants.map((variant, idx) => (
          <div key={idx} className="grid gap-2 sm:grid-cols-12">
            <Input
              placeholder="Variant name (e.g., Pack of 50)"
              value={variant.name}
              onChange={(e) => {
                const next = [...variants];
                next[idx] = { ...next[idx], name: e.target.value };
                setVariants(next);
              }}
              className="bg-ivory/60 sm:col-span-7"
            />
            <Input
              type="number"
              step="0.01"
              min="0"
              placeholder="Price"
              value={variant.price}
              onChange={(e) => {
                const next = [...variants];
                next[idx] = {
                  ...next[idx],
                  price: Number(e.target.value) || 0,
                };
                setVariants(next);
              }}
              className="bg-ivory/60 sm:col-span-4"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove variant"
              onClick={() => setVariants(variants.filter((_, i) => i !== idx))}
              className="text-destructive"
            >
              <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Materials */}
      <div className="space-y-4 rounded-3xl border border-border bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-base font-semibold text-charcoal">
            Raw Materials
          </h2>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setMaterials([...materials, { materialName: "", sourceNote: "" }])
            }
          >
            <HugeiconsIcon icon={PlusSignIcon} strokeWidth={2} className="size-3.5" />
            Add material
          </Button>
        </div>
        {materials.map((mat, idx) => (
          <div key={idx} className="grid gap-2 sm:grid-cols-12">
            <Input
              placeholder="Material name"
              value={mat.materialName}
              onChange={(e) => {
                const next = [...materials];
                next[idx] = { ...next[idx], materialName: e.target.value };
                setMaterials(next);
              }}
              className="bg-ivory/60 sm:col-span-5"
            />
            <Input
              placeholder="Source note"
              value={mat.sourceNote}
              onChange={(e) => {
                const next = [...materials];
                next[idx] = { ...next[idx], sourceNote: e.target.value };
                setMaterials(next);
              }}
              className="bg-ivory/60 sm:col-span-6"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Remove material"
              onClick={() => setMaterials(materials.filter((_, i) => i !== idx))}
              className="text-destructive"
            >
              <HugeiconsIcon icon={Delete02Icon} strokeWidth={2} className="size-4" />
            </Button>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3">
        <Link
          href="/admin/products"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "bg-white"
          )}
        >
          Cancel
        </Link>
        <Button type="submit" disabled={submitting} size="lg">
          {submitting
            ? "Saving..."
            : mode === "edit"
              ? "Save Changes"
              : "Create Product"}
        </Button>
      </div>
    </form>
  );
}
