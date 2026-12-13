import { redirect } from "next/navigation";

// Отдельной страницы со списком услуг нет — услуги показаны на главной.
export default function ServicesIndexPage() {
  redirect("/#services");
}
