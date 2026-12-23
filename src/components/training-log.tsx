"use client";

import { useState } from "react";
import { RunTable } from "@/components/run-table";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import type { Run } from "@/content/types";

const TYPES: Run["type"][] = ["Easy", "Long", "Workout", "Race"];
const PAGE = 12;

/** Expects runs newest first. */
export function TrainingLog({ runs }: { runs: Run[] }) {
  const [type, setType] = useState("");
  const [shown, setShown] = useState(PAGE);
  const matching = type ? runs.filter((run) => run.type === type) : runs;

  return (
    <section className="band bg-accent" id="log">
      <div className="wrap">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2>Training log</h2>
          <label className="flex items-center gap-2.5 text-[15px] text-muted-foreground">
            Show
            <NativeSelect
              value={type}
              onChange={(event) => {
                setType(event.target.value);
                setShown(PAGE);
              }}
            >
              <option value="">All runs</option>
              {TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </NativeSelect>
          </label>
        </div>
        <RunTable runs={matching.slice(0, shown)} />
        {matching.length > shown && (
          <Button variant="outline" className="mt-4.5" onClick={() => setShown(shown + 20)}>
            Show more runs
          </Button>
        )}
      </div>
    </section>
  );
}
