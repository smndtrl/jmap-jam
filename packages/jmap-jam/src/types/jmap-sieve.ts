import type { ID, UTCDate } from "./jmap.ts";

/**
 * JMAP for Sieve Scripts
 *
 * [draft-ietf-jmap-sieve-22](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html)
 */

export type SieveEntities = {
  SieveScript: SieveScript;
};

export type SieveEntity = keyof SieveEntities;

// =================================
// Sieve Scripts
// =================================

/**
 * [draft-ietf-jmap-sieve-22 § 2.1](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-2.1)
 *
 * A SieveScript object represents a Sieve script on the server.
 */
export type SieveScript = {
  /**
   * The id of the SieveScript.
   *
   * @kind immutable
   * @kind server-set
   */
  id: ID;
  /**
   * The name of the script. This is a human-readable string that
   * identifies the script. The name MUST be unique within the account.
   * The name MUST NOT be empty and MUST NOT be longer than 512 octets.
   * The name MUST NOT contain any of the following characters:
   * - NUL (U+0000)
   * - CR (U+000D)
   * - LF (U+000A)
   * - DEL (U+007F)
   * - Any character with a code point greater than U+007F
   */
  name: string;
  /**
   * The id representing the raw octets of the Sieve script content.
   * This may be used to download the raw script content.
   *
   * @kind immutable
   * @kind server-set
   */
  blobId: ID;
  /**
   * The size, in octets, of the raw data for the script (as referenced
   * by the "blobId", i.e., the number of octets in the file the user
   * would download).
   *
   * @kind immutable
   * @kind server-set
   */
  size: number;
  /**
   * A UTC Date – The date the script was created or last modified.
   *
   * @kind immutable
   * @kind server-set
   */
  modifiedAt: UTCDate;
  /**
   * Is this script currently active? Only one script may be active at
   * a time per account.
   *
   * @kind server-set
   */
  isActive: boolean;
};

export type SieveScriptCreate = Omit<
  SieveScript,
  // Fields set by server
  | "id"
  | "blobId"
  | "size"
  | "modifiedAt"
  | "isActive"
>;

/**
 * [draft-ietf-jmap-sieve-22 § 2.2](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-2.2)
 *
 * The content of a Sieve script is stored as a blob. The blob contains
 * the raw octets of the script as it would be stored on the server.
 */
export type SieveScriptContent = {
  /**
   * The id of the blob containing the script content.
   */
  blobId: ID;
  /**
   * The raw content of the script as a string.
   */
  content: string;
};

// =================================
// Sieve Script Filter Conditions
// =================================

/**
 * [draft-ietf-jmap-sieve-22 § 2.5](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-2.5)
 */
export type SieveScriptFilterCondition = {
  /**
   * The script name must match this string to match the condition.
   */
  name?: string;
  /**
   * The script must be active to match the condition.
   */
  isActive?: boolean;
};

// =================================
// Sieve Script Set Arguments
// =================================

/**
 * [draft-ietf-jmap-sieve-22 § 2.4](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-2.4)
 */
export type SieveScriptSetArguments = {
  /**
   * The id of the account to use.
   */
  accountId: ID;
  /**
   * This is a state string as returned by the "SieveScript/get" method
   * (representing the state of all objects of this type in the
   * account). If supplied, the string must match the current state;
   * otherwise, the method will be aborted and a "stateMismatch" error
   * returned. If null, any changes will be applied to the current
   * state.
   */
  ifInState?: string;
  /**
   * A map of a *creation id* (a temporary id set by the client) to
   * SieveScript objects, or null if no objects are to be created.
   */
  create?: Record<ID, SieveScriptCreate>;
  /**
   * A map of an id to a PatchObject to apply to the current
   * SieveScript object with that id, or null if no objects are to be
   * updated.
   */
  update?: Record<ID, Partial<SieveScript>>;
  /**
   * A list of ids for SieveScript objects to destroy, or null if none.
   */
  destroy?: ID[];
  /**
   * If true, the server MUST activate the script after successfully
   * creating it. This is equivalent to setting "isActive": true on the
   * created script. If the script creation fails, this argument is
   * ignored.
   */
  onSuccessActivateScript?: boolean;
  /**
   * If true, the server MUST deactivate the currently active script
   * after successfully creating the new script. This is equivalent to
   * setting "isActive": false on the currently active script. If the
   * script creation fails, this argument is ignored.
   */
  onSuccessDeactivateScript?: boolean;
};

// =================================
// Sieve Script Validate Arguments
// =================================

/**
 * [draft-ietf-jmap-sieve-22 § 2.6](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-2.6)
 */
export type SieveScriptValidateArguments = {
  /**
   * The id of the account to use.
   */
  accountId: ID;
  /**
   * The id of the blob containing the script content to validate.
   */
  blobId: ID;
};

/**
 * [draft-ietf-jmap-sieve-22 § 2.6](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-2.6)
 */
export type SieveScriptValidateResponse = {
  /**
   * The id of the account used for the call.
   */
  accountId: ID;
  /**
   * True if the script is valid, false otherwise.
   */
  isValid: boolean;
  /**
   * A human-readable description of any validation errors found.
   * This is null if the script is valid.
   */
  errorDescription: string | null;
};

// =================================
// Sieve Script Set Errors
// =================================

/**
 * [draft-ietf-jmap-sieve-22 § 6.3](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-6.3)
 */
export enum SieveScriptSetErrorType {
  /**
   * The script content is invalid Sieve syntax.
   */
  InvalidSieve = "invalidSieve",
  /**
   * The script is currently active and cannot be destroyed.
   */
  SieveIsActive = "sieveIsActive"
}

// =================================
// Sieve Capabilities
// =================================

/**
 * [draft-ietf-jmap-sieve-22 § 1.2.1](https://www.ietf.org/archive/id/draft-ietf-jmap-sieve-22.html#section-1.2.1)
 */
export type SieveCapabilities = {
  /**
   * The name and version of the Sieve implementation.
   */
  implementation: string;
  /**
   * The maximum length, in octets, allowed for the name of a SieveScript.
   * For compatibility with ManageSieve, this MUST be at least 512
   * (up to 128 Unicode characters).
   */
  maxSizeScriptName: number;
  /**
   * The maximum size (in octets) of a Sieve script the server is willing
   * to store for the user, or null for no limit.
   */
  maxSizeScript: number | null;
  /**
   * The maximum number of Sieve scripts the server is willing to store
   * for the user, or null for no limit.
   */
  maxNumberScripts: number | null;
  /**
   * The maximum number of Sieve "redirect" actions a script can perform
   * during a single evaluation or null for no limit. Note that this is
   * different from the total number of "redirect" actions a script can
   * contain.
   */
  maxNumberRedirects: number | null;
  /**
   * A list of case-sensitive Sieve capability strings (as listed in
   * Sieve "require" action; see [RFC5228], Section 3.2) indicating the
   * extensions supported by the Sieve engine.
   */
  sieveExtensions: string[];
  /**
   * A list of URI schema parts [RFC3986] for notification methods
   * supported by the Sieve "enotify" [RFC5435] extension, or null if
   * the extension is not supported by the Sieve engine.
   */
  notificationMethods: string[] | null;
  /**
   * A list of URI schema parts [RFC3986] for externally stored list
   * types supported by the Sieve "extlists" [RFC6134] extension, or
   * null if the extension is not supported by the Sieve engine.
   */
  externalLists: string[] | null;
};
