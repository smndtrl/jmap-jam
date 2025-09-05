// Client
export * from "./client.ts";
export { JamClient as default } from "./client.ts";

// -------------------------------------------------
// Types
// -------------------------------------------------

// Request and response contracts
export type * from "./types/contracts.ts";

// JMAP
export type * from "./types/jmap.ts";
export type * as JMAP from "./types/jmap.ts";

// JMAP Mail
export type * from "./types/jmap-mail.ts";
export type * as JMAPMail from "./types/jmap-mail.ts";

// JMAP Sieve
export type {
  SieveScript,
  SieveScriptCreate,
  SieveScriptFilterCondition,
  SieveScriptSetArguments,
  SieveScriptValidateArguments,
  SieveScriptValidateResponse,
  SieveScriptSetErrorType,
  SieveCapabilities,
  SieveScriptContent
} from "./types/jmap-sieve.ts";
export type * as JMAPSieve from "./types/jmap-sieve.ts";

// JMAP Blob
export type {
  Blob,
  BlobCapabilities,
  BlobGetArguments,
  BlobGetResponse,
  BlobLookupArguments,
  BlobLookupResponse,
  BlobLookupResult,
  BlobUploadArguments,
  BlobUploadResponse,
  BlobUploadSetError,
  BlobUploadSetErrorType,
  BlobErrorType,
  DataSourceObject,
  DataSourceBlobId,
  DataSourceData
} from "./types/jmap-blob.ts";
export type * as JMAPBlob from "./types/jmap-blob.ts";
