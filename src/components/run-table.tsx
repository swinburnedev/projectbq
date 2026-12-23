import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Run } from "@/content/types";
import { formatDay, formatKm, formatTime, parseTime } from "@/lib/format";

export function RunTable({ runs }: { runs: Run[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Date</TableHead>
          <TableHead>Run</TableHead>
          <TableHead>Km</TableHead>
          <TableHead>Time</TableHead>
          <TableHead>Pace /km</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {runs.map((run) => (
          <TableRow key={`${run.date} ${run.time}`}>
            <TableCell>{formatDay(run.date)}</TableCell>
            <TableCell>
              {run.name} {run.type === "Race" && <Badge>Race</Badge>}
            </TableCell>
            <TableCell>{formatKm(run.km)}</TableCell>
            <TableCell>{run.time}</TableCell>
            <TableCell>{formatTime(parseTime(run.time) / run.km)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
