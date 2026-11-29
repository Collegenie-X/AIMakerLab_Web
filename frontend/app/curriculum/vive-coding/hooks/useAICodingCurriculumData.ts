import { useEffect, useState } from "react";
import type { ServiceId } from "../components/ServiceArt";

/** 바이브 코딩 수업 페이지 데이터 (public/curriculum/vive-coding.json) */

export interface Stat { value: string; label: string }
export interface FlowStep { id: string; title: string; minutes: number; desc: string }
export interface Role { id: string; title: string; desc: string }
export interface Service { id: ServiceId; name: string; kind: string; color: string; url: string; oneLiner: string }
export interface BasicWeek { week: number; service: ServiceId; build: string; learn: string[]; output: string }
export interface Stage { id: string; no: string; title: string; weeks: number[]; activity: string; output: string; color: string }
export interface AdvWeek { week: number; stage: string; class: string; ref: ServiceId }
export interface Example { title: string; who: string; model: ServiceId }
export interface CompareRow { id: string; label: string; basic: string; advanced: string }
export interface IconItem { id: string; title: string; desc: string }

export interface ViveCodingData {
  hero: { badge: string; title: string; subtitle: string; stats: Stat[] };
  classFlow: { title: string; subtitle: string; steps: FlowStep[]; roles: Role[] };
  services: Service[];
  basic: {
    label: string;
    period: string;
    goal: string;
    inClass: { id: string; title: string; minutes: number }[];
    weeks: BasicWeek[];
    graduation: string;
  };
  advanced: {
    label: string;
    period: string;
    goal: string;
    stages: Stage[];
    weeks: AdvWeek[];
    examples: Example[];
    next: string;
  };
  compare: { rows: CompareRow[] };
  outputs: IconItem[];
  prep: IconItem[];
  cta: { title: string; buttonText: string; buttonLink: string; secondaryText: string; secondaryLink: string };
}

export function useViveCodingCurriculumData() {
  const [data, setData] = useState<ViveCodingData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/curriculum/vive-coding.json")
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP error! status: ${r.status}`);
        return r.json();
      })
      .then((json) => alive && setData(json))
      .catch((err) => alive && setError(err instanceof Error ? err : new Error("Unknown error")))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, []);

  return { data, loading, error };
}
