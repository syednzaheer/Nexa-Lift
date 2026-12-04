"use client";
import Link from "next/link";
import { useRef } from "react";
import { services } from "@/content/services";

const positions = ["strategy", "technology", "brand", "finance", "sales", "people", "growth"];
const shortNames = ["Foundation", "Technology", "Brand", "Finance", "Sales", "People", "Growth"];
const modules = services.map((service, index) => ({
  name: service.name,
  shortName: shortNames[index],
  href: `/services/${service.slug}`,
  className: `engine-node--${positions[index]}`,
  code: service.no,
}));

export function BusinessEngine() {
  const scene = useRef<HTMLDivElement>(null);
  function move(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !scene.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    scene.current.style.setProperty("--tilt-x", `${-y * 12}deg`);
    scene.current.style.setProperty("--tilt-y", `${x * 15}deg`);
  }
  function reset() {
    scene.current?.style.setProperty("--tilt-x", "0deg");
    scene.current?.style.setProperty("--tilt-y", "0deg");
  }
  return <div className="engine-stage" role="group" onPointerMove={move} onPointerLeave={reset} aria-label="Explore NexaLift business capabilities">
    <div className="engine-orbit engine-orbit--outer" aria-hidden="true" />
    <div className="engine-orbit engine-orbit--inner" aria-hidden="true" />
    <div className="engine-scene" ref={scene}>
      <div className="engine-shadow" aria-hidden="true" />
      <div className="engine-platform" aria-hidden="true"><span>NL / 01—07</span><b>BUSINESS<br/>ENGINE</b><i>BUILT TO MOVE</i></div>
      {modules.map(module => <Link key={module.code} href={module.href} className={`engine-node ${module.className}`} aria-label={`Explore ${module.name}`}><span>{module.code}</span><b>{module.shortName}</b><i aria-hidden="true"/></Link>)}
    </div>
    <p className="engine-caption"><span>01—07</span> Seven capabilities, connected around your next move.</p>
  </div>;
}
