import { notFound } from "next/navigation";

// Cualquier ruta que no exista bajo /en o /es muestra el 404 traducido.
export default function CatchAll() {
  notFound();
}
