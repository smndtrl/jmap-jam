import { describe, expectTypeOf, it } from "vitest";
import { JamClient } from "../../client.ts";
import {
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
  DataSourceObject,
  DataSourceBlobId,
  DataSourceData
} from "../jmap-blob.ts";

const jam = new JamClient({
  bearerToken: "example",
  sessionUrl: "https://example.com/jmap"
});

describe("JMAP Blob", () => {
  describe("Blob object", () => {
    it("has correct properties", () => {
      expectTypeOf<Blob>().toHaveProperty("id").toBeString();
      expectTypeOf<Blob>().toHaveProperty("size").toBeNumber();
      expectTypeOf<Blob>().toHaveProperty("type").toEqualTypeOf<string | undefined>();
      expectTypeOf<Blob>().toHaveProperty("data").toEqualTypeOf<string | undefined>();
      expectTypeOf<Blob>().toHaveProperty("digest").toEqualTypeOf<Record<string, string> | undefined>();
    });

    it("has all required properties", () => {
      expectTypeOf<keyof Blob>().toEqualTypeOf<"id" | "size" | "type" | "data" | "digest">();
    });
  });

  describe("BlobCapabilities", () => {
    it("has correct properties", () => {
      expectTypeOf<BlobCapabilities>().toHaveProperty("maxSizeBlobSet").toEqualTypeOf<number | null>();
      expectTypeOf<BlobCapabilities>().toHaveProperty("maxDataSources").toBeNumber();
      expectTypeOf<BlobCapabilities>().toHaveProperty("supportedTypeNames").toEqualTypeOf<string[]>();
      expectTypeOf<BlobCapabilities>().toHaveProperty("supportedDigestAlgorithms").toEqualTypeOf<string[]>();
    });

    it("has all required properties", () => {
      expectTypeOf<keyof BlobCapabilities>().toEqualTypeOf<
        "maxSizeBlobSet" | "maxDataSources" | "supportedTypeNames" | "supportedDigestAlgorithms"
      >();
    });
  });

  describe("DataSourceObject", () => {
    it("DataSourceBlobId has correct structure", () => {
      expectTypeOf<DataSourceBlobId>().toEqualTypeOf<{
        type: "blobId";
        blobId: string;
      }>();
    });

    it("DataSourceData has correct structure", () => {
      expectTypeOf<DataSourceData>().toEqualTypeOf<{
        type: "data";
        data: string;
      }>();
    });

    it("DataSourceObject is a union of both types", () => {
      expectTypeOf<DataSourceObject>().toEqualTypeOf<DataSourceBlobId | DataSourceData>();
    });
  });

  describe("Blob/upload", () => {
    it("BlobUploadArguments has correct structure", () => {
      expectTypeOf<BlobUploadArguments>().toHaveProperty("accountId").toBeString();
      expectTypeOf<BlobUploadArguments>().toHaveProperty("create").toEqualTypeOf<
        Record<string, DataSourceObject[]> | null | undefined
      >();
    });

    it("BlobUploadResponse has correct structure", () => {
      expectTypeOf<BlobUploadResponse>().toHaveProperty("accountId").toBeString();
      expectTypeOf<BlobUploadResponse>().toHaveProperty("created").toEqualTypeOf<Record<string, Blob> | null>();
      expectTypeOf<BlobUploadResponse>().toHaveProperty("notCreated").toEqualTypeOf<
        Record<string, BlobUploadSetError> | null
      >();
    });

    it("BlobUploadSetError has correct structure", () => {
      expectTypeOf<BlobUploadSetError>().toHaveProperty("type").toEqualTypeOf<BlobUploadSetErrorType>();
      expectTypeOf<BlobUploadSetError>().toHaveProperty("description").toEqualTypeOf<string | null>();
    });

  });

  describe("Blob/get", () => {
    it("BlobGetArguments has correct structure", () => {
      expectTypeOf<BlobGetArguments>().toHaveProperty("accountId").toBeString();
      expectTypeOf<BlobGetArguments>().toHaveProperty("ids").toEqualTypeOf<string[]>();
      expectTypeOf<BlobGetArguments>().toHaveProperty("properties").toEqualTypeOf<
        Array<keyof Blob> | null | undefined
      >();
      expectTypeOf<BlobGetArguments>().toHaveProperty("data").toEqualTypeOf<boolean | undefined>();
      expectTypeOf<BlobGetArguments>().toHaveProperty("digest").toEqualTypeOf<string[] | undefined>();
    });

    it("BlobGetResponse has correct structure", () => {
      expectTypeOf<BlobGetResponse>().toHaveProperty("accountId").toBeString();
      expectTypeOf<BlobGetResponse>().toHaveProperty("list").toEqualTypeOf<Blob[]>();
      expectTypeOf<BlobGetResponse>().toHaveProperty("notFound").toEqualTypeOf<string[]>();
    });
  });

  describe("Blob/lookup", () => {
    it("BlobLookupArguments has correct structure", () => {
      expectTypeOf<BlobLookupArguments>().toHaveProperty("accountId").toBeString();
      expectTypeOf<BlobLookupArguments>().toHaveProperty("blobIds").toEqualTypeOf<string[]>();
      expectTypeOf<BlobLookupArguments>().toHaveProperty("typeNames").toEqualTypeOf<
        string[] | null | undefined
      >();
    });

    it("BlobLookupResult has correct structure", () => {
      expectTypeOf<BlobLookupResult>().toHaveProperty("id").toBeString();
      expectTypeOf<BlobLookupResult>().toHaveProperty("matchedIds").toEqualTypeOf<Record<string, string[]>>();
    });

    it("BlobLookupResponse has correct structure", () => {
      expectTypeOf<BlobLookupResponse>().toHaveProperty("accountId").toBeString();
      expectTypeOf<BlobLookupResponse>().toHaveProperty("list").toEqualTypeOf<BlobLookupResult[]>();
      expectTypeOf<BlobLookupResponse>().toHaveProperty("notFound").toEqualTypeOf<string[]>();
    });
  });


  describe("Integration with JamClient", () => {
    it("Blob/upload method exists on client", () => {
      expectTypeOf(jam.api.Blob.upload).toBeFunction();
    });

    it("Blob/get method exists on client", () => {
      expectTypeOf(jam.api.Blob.get).toBeFunction();
    });

    it("Blob/lookup method exists on client", () => {
      expectTypeOf(jam.api.Blob.lookup).toBeFunction();
    });
  });

  describe("Type safety", () => {
    it("Blob properties are correctly typed", () => {
      expectTypeOf<keyof Blob>().toEqualTypeOf<"id" | "size" | "type" | "data" | "digest">();
    });

    it("BlobUploadArguments create property accepts correct type", () => {
      expectTypeOf<NonNullable<BlobUploadArguments["create"]>>().toEqualTypeOf<
        Record<string, DataSourceObject[]>
      >();
    });

    it("BlobGetArguments properties accepts valid Blob properties", () => {
      expectTypeOf<NonNullable<BlobGetArguments["properties"]>>().toEqualTypeOf<Array<keyof Blob>>();
    });

    it("BlobLookupArguments typeNames is optional", () => {
      expectTypeOf<BlobLookupArguments["typeNames"]>().toEqualTypeOf<string[] | null | undefined>();
    });

    it("DataSourceObject union works correctly", () => {
      expectTypeOf<DataSourceObject>().toEqualTypeOf<
        | { type: "blobId"; blobId: string }
        | { type: "data"; data: string }
      >();
    });

    it("BlobLookupResult matchedIds is correctly typed", () => {
      expectTypeOf<BlobLookupResult["matchedIds"]>().toEqualTypeOf<Record<string, string[]>>();
    });

    it("Blob digest property is correctly typed", () => {
      expectTypeOf<NonNullable<Blob["digest"]>>().toEqualTypeOf<Record<string, string>>();
    });

    it("Blob data property is correctly typed", () => {
      expectTypeOf<NonNullable<Blob["data"]>>().toBeString();
    });

    it("Blob type property is correctly typed", () => {
      expectTypeOf<NonNullable<Blob["type"]>>().toBeString();
    });

    it("Blob size property is correctly typed", () => {
      expectTypeOf<Blob["size"]>().toBeNumber();
    });

    it("Blob id property is correctly typed", () => {
      expectTypeOf<Blob["id"]>().toBeString();
    });
  });
});