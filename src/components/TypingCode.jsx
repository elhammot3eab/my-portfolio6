import { useEffect, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

/*
 * Scattered single lines of code that are typed, held, erased and typed again.
 * They are small and very faint (layer opacity below) so they never compete with the page text.
 * `pos` is a Tailwind position, `m` = also shown on phones, `drift` = parallax distance in px.
 */
const ITEMS = [
  { pos: 'start-[3%] top-[9%]', lines: ['public class RoadSOS { }', 'var helper = FindNearest(car.Location);'], drift: -90, speed: 34, m: true },
  { pos: 'end-[3%] top-[14%]', lines: ['def analyze(data): return clean(data)', 'stock = df.groupby("medicine").sum()'], drift: 140, speed: 30, m: false },
  { pos: 'start-[2%] top-[31%]', lines: ['for (int i = 0; i < n; i++)', 'while (alive) learn();'], drift: 70, speed: 28, m: false },
  { pos: 'end-[2%] top-[38%]', lines: ['SELECT * FROM pharmacies;', "WHERE medicine = 'available'"], drift: -120, speed: 32, m: true },
  { pos: 'start-[4%] top-[52%]', lines: ['class Pharmacy { }', 'return stock.contains(m);'], drift: -60, speed: 26, m: false },
  { pos: 'end-[4%] top-[60%]', lines: ['if (emergency) notify(helper);', 'const idea = () => build();'], drift: 110, speed: 33, m: false },
  { pos: 'start-[3%] top-[72%]', lines: ['git commit -m "ship it"', 'npm run build'], drift: 90, speed: 30, m: true },
  { pos: 'end-[3%] top-[82%]', lines: ['vector<int> data = {3, 1, 2};', 'sort(data.begin(), data.end());'], drift: -80, speed: 29, m: false },
  { pos: 'start-[22%] top-[3%]', lines: ['int main() { return 0; }', 'print("hello, world")'], drift: -40, speed: 31, m: false },
  { pos: 'end-[24%] top-[93%]', lines: ['async function ship() { }', 'public void RequestHelp(Vehicle car)'], drift: 60, speed: 27, m: true },
  { pos: 'start-[30%] top-[94%]', lines: ['try { deploy(); } catch { fix(); }', '// build things that matter'], drift: -50, speed: 30, m: false },
  { pos: 'end-[30%] top-[4%]', lines: ['{ "idea": "reality" }', 'import React from "react";'], drift: 50, speed: 28, m: false },
];

function Line({ item, index, reduce }) {
  const out = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useSpring(useTransform(scrollYProgress, [0, 1], [0, item.drift]), { stiffness: 60, damping: 22, mass: 0.6 });

  useEffect(() => {
    const el = out.current;
    if (!el) return undefined;
    if (reduce) {
      el.textContent = item.lines[0];
      return undefined;
    }
    let alive = true;
    let timer;
    let n = index;
    const wait = (ms) => new Promise((res) => { timer = window.setTimeout(res, ms); });

    (async () => {
      await wait(300 + index * 520);
      while (alive) {
        const text = item.lines[n % item.lines.length];
        n += 1;
        for (let i = 1; i <= text.length && alive; i += 1) {
          el.textContent = text.slice(0, i);
          await wait(1000 / item.speed + Math.random() * 40);
        }
        await wait(3200 + (index % 4) * 600);
        for (let i = text.length - 1; i >= 0 && alive; i -= 1) {
          el.textContent = text.slice(0, i);
          await wait(22);
        }
        await wait(900 + (index % 3) * 700);
      }
    })();

    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [item, index, reduce]);

  return (
    <motion.div style={reduce ? undefined : { y }} className={`absolute ${item.pos} ${item.m ? '' : 'hidden md:block'}`}>
      <p dir="ltr" className="whitespace-nowrap font-mono text-[11px] leading-6 text-accent sm:text-[13px]">
        <span ref={out} />
        {!reduce && <span className="typing-caret" />}
      </p>
    </motion.div>
  );
}

/** Background layer of faint, scattered code lines that are typed and erased. */
export default function TypingCode() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden opacity-[0.2] dark:opacity-[0.24]">
      {ITEMS.map((item, i) => (
        <Line key={item.pos} item={item} index={i} reduce={reduce} />
      ))}
    </div>
  );
}
