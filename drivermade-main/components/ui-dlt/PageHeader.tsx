import Image from "next/image";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  imageSrc?: string;
}

export default function PageHeader({ title, subtitle, imageSrc = "/images/user_car_2.png" }: PageHeaderProps) {
  return (
    <section className="relative h-[40vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover object-center"
          priority
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>
      <div className="container relative z-10 mx-auto px-4 text-center mt-16">
        <h1 className="text-4xl md:text-5xl font-bold font-heading text-white tracking-tight mb-4">{title}</h1>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">{subtitle}</p>
      </div>
    </section>
  );
}
