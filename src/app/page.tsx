import HeroSection from "@/components/hero-section";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Image from "next/image";

const benefits = [
  {
    value: "item-1",
    title: "Is it accessible?",
    content: "Yes. It adheres to the WAI-ARIA design pattern.",
  },
  {
    value: "item-2",
    title: "Is it accessible2?",
    content: "Yes. It adheres to the WAI-ARIA design pattern2.",
  },
  {
    value: "item-3",
    title: "Is it accessible3?",
    content: "Yes. It adheres to the WAI-ARIA design pattern3.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <section>
        <h2 className="text-center text-4xl mb-3">Benefits</h2>
        <Accordion
          type="single"
          collapsible
          defaultValue="item-1"
          className="max-w-lg rounded-lg border p-3 min-w-2xl"
        >
          {benefits.map((benefit) => (
            <AccordionItem key={benefit.title} value={benefit.value}>
              <AccordionTrigger className="text-xl">{benefit.title}</AccordionTrigger>
              <AccordionContent>{benefit.content}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </div>
  );
}
