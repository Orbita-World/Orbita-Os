import { notFound } from "next/navigation";
const pages: Record<string, [string, string]> = {
  login: ["Log in", "Accounts are not built yet. They need the database."],
  register: ["Register", "Accounts are not built yet. They need the database."],
  dashboard: ["Dashboard", "Your websites will appear here once accounts exist."],
  marketplace: ["Marketplace", "No products are on sale yet."],
  checkout: ["Checkout", "Payments are switched off. Do not send money for anything here."],
  admin: ["Admin", "The admin area is not built yet."],
  contact: ["Contact", "A contact address has not been added yet."],
  privacy: ["Privacy Policy", "Not written yet. It is required before public launch."],
  terms: ["Terms and Conditions", "Not written yet. They are required before public launch."],
};
export default async function Page({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  if (!Object.hasOwn(pages, page)) notFound();
  const [title, body] = pages[page];
  return <main className="mx-auto max-w-3xl px-5 py-6"><h1 className="text-3xl font-extrabold">{title}</h1><p className="mt-4">{body}</p></main>;
}
