import type { ID } from "./jmap.ts";

/**
 * JMAP Blob Management Extension
 *
 * [rfc9404](https://www.rfc-editor.org/rfc/rfc9404.html)
 */

export type Entities = {
  Blob: Blob;
};

export type Entity = keyof Entities;

// =================================
// Blob Capabilities
// =================================

/**
 * [rfc9404 § 3.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-3.1)
 *
 * The presence of the capability `urn:ietf:params:jmap:blob` in the accountCapabilities 
 * property of an account represents support for additional API methods on the Blob datatype.
 */
export type BlobCapabilities = {
  /**
   * The maximum size of the blob (in octets) that the server will allow to be created
   * (including blobs created by concatenating multiple data sources together).
   * 
   * Clients MUST NOT attempt to create blobs larger than this size.
   * If this value is `null`, then clients are not required to limit the size of the blob
   * they try to create, though servers can always reject creation of blobs regardless of size.
   */
  maxSizeBlobSet: number | null;
  /**
   * The maximum number of DataSourceObjects allowed per creation in a Blob/upload.
   * 
   * Servers MUST allow at least 64 DataSourceObjects per creation.
   */
  maxDataSources: number;
  /**
   * An array of data type names that are supported for `Blob/lookup`. 
   * If the server does not support lookups, then this will be the empty list.
   * 
   * Note that the supportedTypeNames list may include private types that are not in the
   * "JMAP Data Types" registry defined by this document. Clients MUST ignore type names
   * they do not recognise.
   */
  supportedTypeNames: string[];
  /**
   * An array of supported digest algorithms that are supported for `Blob/get`. 
   * If the server does not support calculating blob digests, then this will be the empty list.
   * 
   * Algorithms in this list MUST be present in the "HTTP Digest Algorithm Values" registry
   * defined by [RFC3230]; however, in JMAP, they must be lowercased, e.g., "md5" rather than "MD5".
   * 
   * Clients SHOULD prefer algorithms listed earlier in this list.
   */
  supportedDigestAlgorithms: string[];
};

// =================================
// Blob Data Sources
// =================================

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 *
 * A DataSourceObject represents a source of data to be concatenated together to form a blob.
 */
export type DataSourceObject = 
  | DataSourceBlobId
  | DataSourceData;

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 *
 * A DataSourceBlobId represents data from an existing blob.
 */
export type DataSourceBlobId = {
  /**
   * The type of data source.
   */
  type: "blobId";
  /**
   * The id of the blob to use as the data source.
   */
  blobId: ID;
};

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 *
 * A DataSourceData represents raw data to be included directly.
 */
export type DataSourceData = {
  /**
   * The type of data source.
   */
  type: "data";
  /**
   * The raw octets of the data, encoded as base64url [RFC4648].
   */
  data: string;
};

// =================================
// Blob Object
// =================================

/**
 * [rfc9404 § 4](https://www.rfc-editor.org/rfc/rfc9404.html#section-4)
 *
 * A blob is a sequence of zero or more octets.
 * 
 * JMAP [RFC8620] defines the `Blob/copy` method, which is unchanged by this specification
 * and is selected by the `urn:ietf:params:jmap:core` capability.
 */
export type Blob = {
  /**
   * The id of the Blob.
   * 
   * @kind immutable
   * @kind server-set
   */
  id: ID;
  /**
   * The size, in octets, of the blob data.
   * 
   * @kind immutable
   * @kind server-set
   */
  size: number;
  /**
   * The media type of the blob data, if known.
   * 
   * @kind immutable
   * @kind server-set
   */
  type?: string;
  /**
   * The raw octets of the blob data, encoded as base64url [RFC4648].
   * This property is only present when explicitly requested via the `data` property
   * in a Blob/get call.
   * 
   * @kind immutable
   */
  data?: string;
  /**
   * The digest of the blob data using the specified algorithm.
   * This property is only present when explicitly requested via the `digest` property
   * in a Blob/get call.
   * 
   * @kind immutable
   */
  digest?: Record<string, string>;
};

// =================================
// Blob/upload Method
// =================================

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 *
 * This is similar to a Foo/set in [RFC8620], but it creates a new blob from the
 * concatenation of the data sources provided.
 */
export type BlobUploadArguments = {
  /**
   * The id of the account to use.
   */
  accountId: ID;
  /**
   * A map of creation id to DataSourceObject, or null if no blobs are to be created.
   */
  create?: Record<string, DataSourceObject[]> | null;
};

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 */
export type BlobUploadResponse = {
  /**
   * The id of the account used for the call.
   */
  accountId: ID;
  /**
   * A map of the creation id to an object containing any properties of the created
   * Blob object that were not sent by the client. This includes all server-set
   * properties (such as the `id` in most object types) and any properties that were
   * omitted by the client and thus set to a default by the server.
   * 
   * This argument is null if no Blob objects were successfully created.
   */
  created: Record<string, Blob> | null;
  /**
   * A map of the creation id to a SetError object for each record that failed to be
   * created, or null if all successful.
   */
  notCreated: Record<string, BlobUploadSetError> | null;
};

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 */
export type BlobUploadSetError = {
  /**
   * The type of error.
   */
  type: BlobUploadSetErrorType;
  /**
   * A description of the error to help with debugging that includes an explanation
   * of what the problem was. This is a non-localised string and is not intended to
   * be shown directly to end users.
   */
  description: string | null;
};

/**
 * [rfc9404 § 4.1](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.1)
 */
export enum BlobUploadSetErrorType {
  /**
   * The blob would exceed the server's maximum blob size limit.
   */
  TooLarge = "tooLarge",
  /**
   * The number of data sources exceeds the server's maximum limit.
   */
  TooManyDataSources = "tooManyDataSources",
  /**
   * One or more of the blobIds in the data sources do not exist.
   */
  BlobNotFound = "blobNotFound",
  /**
   * The data source contains invalid base64url data.
   */
  InvalidData = "invalidData"
}

// =================================
// Blob/get Method
// =================================

/**
 * [rfc9404 § 4.2](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.2)
 *
 * This method allows a client to retrieve the raw data of a blob, or information about
 * a blob, without a separate round trip.
 */
export type BlobGetArguments = {
  /**
   * The id of the account to use.
   */
  accountId: ID;
  /**
   * The ids of the Blob objects to return.
   */
  ids: ID[];
  /**
   * If supplied, only the properties listed in the array are returned for each Blob object.
   * If null, all properties of the object are returned. The id property of the object is
   * always returned, even if not explicitly requested.
   * 
   * If an invalid property is requested, the call MUST be rejected with an "invalidArguments" error.
   */
  properties?: Array<keyof Blob> | null;
  /**
   * If true, the `data` property will be included in the response for each blob.
   * This can be expensive for large blobs, so clients should only request this when needed.
   */
  data?: boolean;
  /**
   * If supplied, the `digest` property will be included in the response for each blob,
   * calculated using the specified algorithms. The algorithms must be from the
   * `supportedDigestAlgorithms` list in the account capabilities.
   */
  digest?: string[];
};

/**
 * [rfc9404 § 4.2](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.2)
 */
export type BlobGetResponse = {
  /**
   * The id of the account used for the call.
   */
  accountId: ID;
  /**
   * An array of the Blob objects requested. This is the empty array if no objects were found
   * or if the `ids` argument passed in was also an empty array. The results MAY be in a
   * different order to the `ids` in the request arguments.
   */
  list: Blob[];
  /**
   * This array contains the ids passed to the method for records that do not exist.
   * The array is empty if all requested ids were found or if the `ids` argument passed in
   * was either null or an empty array.
   */
  notFound: ID[];
};

// =================================
// Blob/lookup Method
// =================================

/**
 * [rfc9404 § 4.3](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.3)
 *
 * This method allows a client to discover which objects reference any particular blob.
 * This can be useful when JMAP is proxied through a system that applies additional
 * access restrictions.
 */
export type BlobLookupArguments = {
  /**
   * The id of the account to use.
   */
  accountId: ID;
  /**
   * The blob ids to look up.
   */
  blobIds: ID[];
  /**
   * The data types to search for references. If null, all supported data types will be searched.
   * The types must be from the `supportedTypeNames` list in the account capabilities.
   */
  typeNames?: string[] | null;
};

/**
 * [rfc9404 § 4.3](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.3)
 */
export type BlobLookupResponse = {
  /**
   * The id of the account used for the call.
   */
  accountId: ID;
  /**
   * An array of BlobLookupResult objects, one for each blob that was found and has references.
   */
  list: BlobLookupResult[];
  /**
   * This array contains the blob ids passed to the method for blobs that do not exist
   * or have no references. The array is empty if all requested blob ids were found and
   * have references.
   */
  notFound: ID[];
};

/**
 * [rfc9404 § 4.3](https://www.rfc-editor.org/rfc/rfc9404.html#section-4.3)
 */
export type BlobLookupResult = {
  /**
   * The id of the blob that was looked up.
   */
  id: ID;
  /**
   * A map of data type names to arrays of object ids that reference this blob.
   * The keys are the data type names, and the values are arrays of object ids of that type.
   */
  matchedIds: Record<string, ID[]>;
};

// =================================
// Error Types
// =================================

/**
 * [rfc9404 § 6.2](https://www.rfc-editor.org/rfc/rfc9404.html#section-6.2)
 */
export enum BlobErrorType {
  /**
   * The server does not recognise this data type, or the capability to enable it is not
   * present in the current Request Object.
   */
  UnknownDataType = "unknownDataType"
}
