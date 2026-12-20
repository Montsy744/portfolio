import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Home } from "lucide-react";
import { timelineItems, type TimelineItem } from "./../../constants/timeline";
import styles from "./Timeline.module.css";
import CardTitle from "../common/CardTitle";

gsap.registerPlugin(ScrollTrigger);

const LINE_DURATION = 1.2;
const LINE_EASE = "power2.inOut";
const ITEM_START = "top 82%";

interface TimelineProps {
  title?: string;
  items?: TimelineItem[];
}

const Timeline = ({
  title = "Timeline de mon parcours scolaire",
  items = timelineItems,
}: TimelineProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    const line = lineRef.current;
    const fill = fillRef.current;
    if (!root || !body || !line || !fill) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        wide: "(min-width: 56.25rem)",
        reduce: "(prefers-reduced-motion: reduce)",
      },
      (context) => {
        const { wide, reduce } = context.conditions as {
          wide: boolean;
          reduce: boolean;
        };

        const itemEls = Array.from(
          root.querySelectorAll<HTMLElement>("[data-timeline-item]"),
        );

        const dotCenter = (item: HTMLElement) => {
          const dot = item.querySelector<HTMLElement>("[data-timeline-dot]");
          return item.offsetTop + (dot ? dot.offsetHeight / 2 : 0);
        };

        const fitLine = () => {
          const last = itemEls[itemEls.length - 1];
          if (!last) return;
          line.style.bottom = `${body.offsetHeight - dotCenter(last)}px`;
        };

        fitLine();
        ScrollTrigger.addEventListener("refresh", fitLine);
        const cleanup = () =>
          ScrollTrigger.removeEventListener("refresh", fitLine);

        if (reduce) return cleanup;

        const progressOf = (item?: HTMLElement) => {
          if (!item) return 0;
          const height = line.offsetHeight;
          return height ? Math.min(1, dotCenter(item) / height) : 0;
        };

        const growTo = (item?: HTMLElement) =>
          gsap.to(fill, {
            scaleY: progressOf(item),
            duration: LINE_DURATION,
            ease: LINE_EASE,
            overwrite: "auto",
          });

        gsap.set(fill, { scaleY: 0 });

        itemEls.forEach((item, index) => {
          const dot = item.querySelector("[data-timeline-dot]");
          const card = item.querySelector("[data-timeline-card]");
          const isLeft = item.dataset.side === "left";
          const direction = wide ? (isLeft ? -1 : 1) : 1;

          ScrollTrigger.create({
            trigger: item,
            start: ITEM_START,
            onEnter: () => growTo(item),
            onLeaveBack: () => growTo(itemEls[index - 1]),
          });

          gsap
            .timeline({
              scrollTrigger: {
                trigger: item,
                start: ITEM_START,
                toggleActions: "play none none reverse",
              },
            })
            .from(dot, {
              scale: 0,
              rotate: -90,
              duration: 0.5,
              ease: "back.out(1.7)",
            })
            .from(
              card,
              {
                xPercent: direction * 12,
                opacity: 0,
                duration: 0.7,
                ease: "power3.out",
              },
              "-=0.2",
            );
        });

        return cleanup;
      },
    );

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      mm.revert();
    };
  }, []);

  return (
    <section
      id="Timeline"
      className={styles.timeline}
      ref={rootRef}
      aria-labelledby="timelineTitle"
    >
      <CardTitle text={title} haveGoTopBtn={true} />

      <div className={styles.body} ref={bodyRef}>
        <div className={styles.line} ref={lineRef} aria-hidden="true">
          <span className={styles.lineFill} ref={fillRef} />
        </div>

        <ol className={styles.list}>
          {items.map((item, index) => {
            const Icon = item.icon;
            const side = index % 2 === 0 ? "left" : "right";
            const classes = [
              styles.item,
              side === "left" ? styles.itemLeft : styles.itemRight,
              item.upcoming ? styles.itemUpcoming : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <li
                key={item.title}
                className={classes}
                data-timeline-item
                data-side={side}
              >
                <span className={styles.dot} data-timeline-dot>
                  <Icon aria-hidden="true" />
                </span>
                <article className={styles.card} data-timeline-card>
                  <h3>{item.title}</h3>
                  {item.period && (
                    <span className={styles.period}>{item.period}</span>
                  )}
                  <p>{item.text}</p>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Timeline;
