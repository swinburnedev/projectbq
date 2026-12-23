import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

type Request = { uri: string; headers: Record<string, { value: string }> };
type Response = { statusCode: number };

// Runs the CloudFront function exactly as the template holds it
const template = readFileSync(new URL("./site.yaml", import.meta.url), "utf8");
const source = template
  .split("FunctionCode: !Sub\n        - |\n")[1]
  .split("        - Credentials:")[0];

function run(uri: string, password: string, authorization?: string) {
  const credentials = password && btoa(`bq:${password}`);
  const handler = new Function(
    `${source.replace("${Credentials}", credentials)}; return handler;`,
  )() as (event: { request: Request }) => Request | Response;
  return handler({
    request: { uri, headers: authorization ? { authorization: { value: authorization } } : {} },
  });
}

describe("preview password", () => {
  const password = "a-long-password";

  it.each([undefined, "Basic", `Basic ${btoa("bq:wrong")}`, `Bearer ${btoa(`bq:${password}`)}`])(
    "refuses %s",
    (authorization) => {
      expect(run("/", password, authorization)).toMatchObject({ statusCode: 401 });
    },
  );

  it("covers files as well as pages", () => {
    expect(run("/index.txt", password)).toMatchObject({ statusCode: 401 });
  });

  it("lets the right password through", () => {
    expect(run("/", password, `Basic ${btoa(`bq:${password}`)}`)).toMatchObject({ uri: "/index.html" });
  });

  it("is off when the password is empty", () => {
    expect(run("/", "")).toMatchObject({ uri: "/index.html" });
  });
});

describe("index.html lookup", () => {
  it.each([
    ["/", "/index.html"],
    ["/weeks/2026-12-14/", "/weeks/2026-12-14/index.html"],
    ["/weeks/2026-12-14", "/weeks/2026-12-14/index.html"],
    ["/weeks/2026-12-14/index.txt", "/weeks/2026-12-14/index.txt"],
    ["/_next/static/chunks/app.js", "/_next/static/chunks/app.js"],
  ])("maps %s to %s", (uri, expected) => {
    expect(run(uri, "")).toMatchObject({ uri: expected });
  });
});
