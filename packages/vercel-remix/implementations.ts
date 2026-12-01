import { webcrypto } from "node:crypto";
import { createSessionStorage } from "@remix-run/node";

import { createKvSessionStorageFactory } from "./sessions";

export const createKvSessionStorage = createKvSessionStorageFactory(
  createSessionStorage,
  (array) => webcrypto.getRandomValues(array)
);
