import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex justify-center items-center my-8">
      <Image
        src="https://i.ibb.co/LDTqmLWr/griko.jpg"
        alt="Griko Panel Logo"
        width={160}
        height={160}
        className="rounded-full border-2 border-primary/30 shadow-[0_0_25px_hsl(var(--primary)/0.5)]"
        priority
      />
    </div>
  );
}
