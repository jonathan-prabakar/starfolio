import ResponsiveImage from "@/components/responsive-image";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { DATA } from "@/data/resume";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

function LogoImage({ src, alt }: { src: string; alt: string }) {
  const [imageError, setImageError] = useState(false);

  if (!src || imageError) {
    return (
      <div className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
    );
  }

  return (
    <ResponsiveImage
      width={40}
      height={40}
      sizes="(min-width: 768px) 2.5rem, 2rem"
      src={src}
      alt={alt}
      className="size-8 md:size-10 p-1 border rounded-full shadow ring-2 ring-border overflow-hidden object-contain flex-none"
      onError={() => setImageError(true)}
    />
  );
}

export default function WorkSection() {
  const [openedCompany, setOpenedCompany] = useState("");
  const [hoveredCompany, setHoveredCompany] = useState("");

  return (
    <Accordion type="single" collapsible value={hoveredCompany || openedCompany} className="w-full grid gap-6">
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") {
              setHoveredCompany(work.company);
            }
          }}
          onPointerLeave={(event) => {
            if (event.pointerType === "mouse") {
              setHoveredCompany("");
            }
          }}
          className="w-full border-b-0 grid gap-2 rounded-lg transition-all duration-300 ease-out hover:bg-muted/40 hover:ring-1 hover:ring-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-0.5 p-2 -m-2"
        >
          <AccordionTrigger
            className="hover:no-underline p-0 cursor-pointer transition-colors rounded-none group [&>svg]:hidden"
            onClick={(event) => {
              // Toggle the explicitly opened row independently of the hover preview.
              event.preventDefault();
              setOpenedCompany(openedCompany === work.company ? "" : work.company);
              setHoveredCompany("");
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-1 justify-between w-full text-left">
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <LogoImage src={work.logoUrl} alt={work.company} />
                <div className="flex-1 min-w-0 gap-0.5 flex flex-col">
                  <div className="font-semibold leading-none flex items-center gap-2">
                    <span className="min-w-0 wrap-break-word">{work.company}</span>
                    <span className="relative inline-flex items-center w-3.5 h-3.5 shrink-0">
                      <ChevronRight
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-300 ease-out",
                          "translate-x-0 opacity-0",
                          "group-hover:translate-x-1 group-hover:opacity-100",
                          "group-data-[state=open]:opacity-0 group-data-[state=open]:translate-x-0"
                        )}
                      />
                      <ChevronDown
                        className={cn(
                          "absolute h-3.5 w-3.5 shrink-0 text-muted-foreground stroke-2 transition-all duration-200",
                          "opacity-0 rotate-0",
                          "group-data-[state=open]:opacity-100 group-data-[state=open]:rotate-180"
                        )}
                      />
                    </span>
                  </div>
                  <div className="font-sans text-sm text-muted-foreground">
                    {work.title}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none pl-0 sm:pl-3">
                <span className="whitespace-nowrap">
                  {work.start} - {work.end ?? DATA.sections.work.presentLabel}
                </span>
              </div>
            </div>
          </AccordionTrigger>
          <AccordionContent className="p-0 ml-0 sm:ml-13 text-xs sm:text-sm text-muted-foreground">
            {work.description}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

