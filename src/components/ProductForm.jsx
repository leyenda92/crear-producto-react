import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productSchema } from "../schemas/productSchema";
import { createProduct } from "../api/productApi";
import { mapApiErrors } from "../utils/errorMapper";
import ImageUpload from "./ImageUpload";
import { useState } from "react";
import { useProductStore } from "../context/ProductContext";

export default function ProductForm() {
  const [progress, setProgress] = useState(0);
  const [success, setSuccess] = useState(false);
  const { addProduct } = useProductStore();

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting }
  } = useForm({
    resolver: zodResolver(productSchema),
    mode: "onChange"
  });

  const onSubmit = async data => {
    try {
      setSuccess(false);
      setProgress(0);

      const formData = new FormData();
      Object.entries(data).forEach(([k, v]) => formData.append(k, v));

      await createProduct(formData, setProgress);

      addProduct({
        id: crypto.randomUUID(),
        name: data.name,
        price: data.price,
        email: data.email,
        image: URL.createObjectURL(data.image)
        });
      setSuccess(true);
    } catch (error) {
      const apiErrors = mapApiErrors(error);
      Object.entries(apiErrors).forEach(([field, message]) =>
        setError(field, { message })
      );
    }
  };

  return (
  <form className="form-card" onSubmit={handleSubmit(onSubmit)}>
    <h2>Crear Producto</h2>

    <div className={`field ${errors.name ? "error" : ""}`}>
      <input placeholder="Nombre" {...register("name")} />
      <p>{errors.name?.message}</p>
    </div>

    <div className={`field ${errors.email ? "error" : ""}`}>
      <input placeholder="Email" {...register("email")} />
      <p>{errors.email?.message}</p>
    </div>

    <div className={`field ${errors.price ? "error" : ""}`}>
      <input
        type="number"
        placeholder="Precio"
        {...register("price", { valueAsNumber: true })}
      />
      <p>{errors.price?.message}</p>
    </div>

    <div className={`field ${errors.password ? "error" : ""}`}>
      <input
        type="password"
        placeholder="Contraseña"
        {...register("password")}
      />
      <p>{errors.password?.message}</p>
    </div>

    <ImageUpload onChange={file => setValue("image", file)} />

    {isSubmitting && (
      <div className="progress">
        <div style={{ width: `${progress}%` }} />
      </div>
    )}

    <button disabled={isSubmitting}>
      {isSubmitting ? "Enviando..." : "Crear Producto"}
    </button>

    {success && <p className="success-msg">✅ Producto creado correctamente</p>}
  </form>
);

}
