import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { servicesData } from "../servicesData";

type Props = {
  params: Promise<{ service: string }>;
};

export default async function ServicePage({ params }: Props) {
  const { service: serviceSlug } = await params;
  const service = servicesData[serviceSlug as keyof typeof servicesData];

  if (!service) return notFound();

  return (
    <div className="min-h-screen max-w-6xl mx-auto px-6 py-20">
      <Link
        href="/#services"
        className="inline-block mb-8 rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100"
      >
        ← Back to Services
      </Link>

      <h1 className="text-4xl font-bold mb-6">{service.title}</h1>

      <p className="text-lg text-slate-600 mb-10">
        {service.description}
      </p>

      <div className="grid gap-6 md:grid-cols-3">
        {service.images.map((img, index) => (
          <Image
            key={index}
            src={img}
            alt={service.title}
            width={400}
            height={300}
            className="rounded-xl object-cover"
          />
        ))}
      </div>
    </div>
  );
}