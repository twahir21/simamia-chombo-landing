"use client";

import type { ComponentProps } from "react";
import NextLink from "next/link";
import { useT } from "./client";
import { localPath } from "./translate";

/** next/link that stays in the visitor's language. Write `href` without a language. */
export default function Link({ href, ...props }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  return <NextLink href={localPath(href, useT().lang)} {...props} />;
}
