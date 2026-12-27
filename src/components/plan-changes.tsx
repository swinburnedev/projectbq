import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

/** For weekly summaries: what the plan said next to what happened or changed. */
export function PlanChanges({ rows }: { rows: [what: string, planned: string, now: string][] }) {
  return (
    <div className="mt-5">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <span className="sr-only">Part of the plan</span>
            </TableHead>
            <TableHead>Planned</TableHead>
            <TableHead>Now</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map(([what, planned, now]) => (
            <TableRow key={what}>
              <TableHead scope="row" className="whitespace-nowrap">
                {what}
              </TableHead>
              <TableCell>{planned}</TableCell>
              <TableCell className="font-medium">{now}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
