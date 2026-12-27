import type { MDXComponents } from "mdx/types";
import { PlanChanges } from "@/components/plan-changes";

const components: MDXComponents = {
  p: (props) => <p className="mt-3 first:mt-0" {...props} />,
  a: (props) => <a className="text-primary underline" {...props} />,
  PlanChanges,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
