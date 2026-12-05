import { PortableText } from '@portabletext/react';
import type { EditorialNoteBlockData } from '@/sanity/lib/types';

interface EditorialNoteSectionProps {
  data: EditorialNoteBlockData;
}

export default function EditorialNoteSection({
  data,
}: EditorialNoteSectionProps) {
  return (
    <section className="w-full rounded-[4px] border border-[#c9beb0] bg-[#fffcf6] p-[25px] md:p-[40px]">
      {data.eyebrow && (
        <p className="font-sans text-[13px] font-medium uppercase leading-[18px] tracking-[0.65px] text-[#a33c32]">
          {data.eyebrow}
        </p>
      )}
      <h2 className="mt-[6px] font-serif text-[28px] font-normal leading-[34px] text-[#24211f] md:text-[36px] md:leading-[42px]">
        {data.heading}
      </h2>
      {data.body && data.body.length > 0 && (
        <div className="mt-[16px] max-w-[732px] space-y-[12px] font-sans text-[15px] leading-[24px] text-[#24211f] md:text-[17px] md:leading-[27px]">
          <PortableText value={data.body} />
        </div>
      )}
    </section>
  );
}
