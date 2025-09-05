import { describe, expectTypeOf, it } from "vitest";
import { JamClient } from "../../client.ts";
import {
  SieveScript,
  SieveScriptCreate,
  SieveScriptFilterCondition,
  SieveScriptValidateResponse,
  SieveScriptSetErrorType,
  SieveCapabilities
} from "../jmap-sieve.ts";

const jam = new JamClient({
  bearerToken: "example",
  sessionUrl: "https://example.com/jmap"
});

describe("SieveScript", () => {
  it("has correct structure", () => {
    expectTypeOf<SieveScript>().toHaveProperty("id");
    expectTypeOf<SieveScript>().toHaveProperty("name");
    expectTypeOf<SieveScript>().toHaveProperty("blobId");
    expectTypeOf<SieveScript>().toHaveProperty("size");
    expectTypeOf<SieveScript>().toHaveProperty("modifiedAt");
    expectTypeOf<SieveScript>().toHaveProperty("isActive");

    expectTypeOf<SieveScript["id"]>().toEqualTypeOf<string>();
    expectTypeOf<SieveScript["name"]>().toEqualTypeOf<string>();
    expectTypeOf<SieveScript["blobId"]>().toEqualTypeOf<string>();
    expectTypeOf<SieveScript["size"]>().toEqualTypeOf<number>();
    expectTypeOf<SieveScript["modifiedAt"]>().toEqualTypeOf<string>();
    expectTypeOf<SieveScript["isActive"]>().toEqualTypeOf<boolean>();
  });

  it("can be created with minimal fields", () => {
    const create: SieveScriptCreate = {
      name: "My Script"
    };

    expectTypeOf(create).toEqualTypeOf<SieveScriptCreate>();
  });

  it("can be retrieved via get method", async () => {
    const [{ list }] = await jam.api.SieveScript.get({
      accountId: "123",
      properties: ["name", "isActive", "size"]
    });

    const [script] = list;

    expectTypeOf(script).toEqualTypeOf<{
      name: string;
      isActive: boolean;
      size: number;
    }>();
  });

  it("can be queried with filters", async () => {
    const [{ ids }] = await jam.api.SieveScript.query({
      accountId: "123",
      filter: {
        isActive: true
      }
    });

    expectTypeOf(ids).toEqualTypeOf<string[]>();
  });

  it("can be created via set method", async () => {
    const [{ created }] = await jam.api.SieveScript.set({
      accountId: "123",
      create: {
        "script1": {
          name: "My New Script"
        }
      }
    });

    expectTypeOf(created).toExtend<{
      script1?: SieveScript;
    }>();
  });

  it("can be updated via set method", async () => {
    const [{ updated }] = await jam.api.SieveScript.set({
      accountId: "123",
      update: {
        "script1": {
          name: "Updated Script Name"
        }
      }
    });

    expectTypeOf(updated).toExtend<{
      script1?: SieveScript | null;
    }>();
  });

  it("can be destroyed via set method", async () => {
    const [{ destroyed }] = await jam.api.SieveScript.set({
      accountId: "123",
      destroy: ["script1", "script2"]
    });

    expectTypeOf(destroyed).toEqualTypeOf<string[] | null>();
  });

  it("supports activation options", async () => {
    const [{ created }] = await jam.api.SieveScript.set({
      accountId: "123",
      create: {
        "script1": {
          name: "My New Script"
        }
      },
      onSuccessActivateScript: true,
      onSuccessDeactivateScript: true
    });

    expectTypeOf(created).toExtend<{
      script1?: SieveScript;
    }>();
  });

  it("can validate script content", async () => {
    const [{ isValid, errorDescription }] = await jam.api.SieveScript.validate({
      accountId: "123",
      blobId: "blob123"
    });

    expectTypeOf(isValid).toEqualTypeOf<boolean>();
    expectTypeOf(errorDescription).toEqualTypeOf<string | null>();
  });
});

describe("SieveScriptFilterCondition", () => {
  it("supports name filtering", () => {
    const filter: SieveScriptFilterCondition = {
      name: "My Script"
    };

    expectTypeOf(filter).toEqualTypeOf<SieveScriptFilterCondition>();
  });

  it("supports active status filtering", () => {
    const filter: SieveScriptFilterCondition = {
      isActive: true
    };

    expectTypeOf(filter).toEqualTypeOf<SieveScriptFilterCondition>();
  });

  it("supports combined filtering", () => {
    const filter: SieveScriptFilterCondition = {
      name: "My Script",
      isActive: false
    };

    expectTypeOf(filter).toEqualTypeOf<SieveScriptFilterCondition>();
  });
});

describe("SieveScriptSetErrorType", () => {
  it("has correct enum structure", () => {
    expectTypeOf(SieveScriptSetErrorType).toHaveProperty("InvalidSieve");
    expectTypeOf(SieveScriptSetErrorType).toHaveProperty("SieveIsActive");
  });
});

describe("SieveCapabilities", () => {
  it("has correct structure", () => {
    const capabilities: SieveCapabilities = {
      implementation: "Cyrus Sieve 3.0.0",
      maxSizeScriptName: 512,
      maxSizeScript: 1024 * 1024, // 1MB
      maxNumberScripts: 10,
      maxNumberRedirects: 5,
      sieveExtensions: ["fileinto", "reject", "vacation"],
      notificationMethods: ["mailto", "xmpp"],
      externalLists: ["ldap", "sql"]
    };

    expectTypeOf(capabilities).toEqualTypeOf<SieveCapabilities>();
  });

  it("allows null values for optional limits", () => {
    const capabilities: SieveCapabilities = {
      implementation: "Cyrus Sieve 3.0.0",
      maxSizeScriptName: 512,
      maxSizeScript: null,
      maxNumberScripts: null,
      maxNumberRedirects: null,
      sieveExtensions: ["fileinto", "reject"],
      notificationMethods: null,
      externalLists: null
    };

    expectTypeOf(capabilities).toEqualTypeOf<SieveCapabilities>();
  });
});

describe("SieveScriptValidateResponse", () => {
  it("has correct structure", () => {
    const response: SieveScriptValidateResponse = {
      accountId: "123",
      isValid: true,
      errorDescription: null
    };

    expectTypeOf(response).toEqualTypeOf<SieveScriptValidateResponse>();
  });

  it("can have error description when invalid", () => {
    const response: SieveScriptValidateResponse = {
      accountId: "123",
      isValid: false,
      errorDescription: "Syntax error at line 5: unexpected token"
    };

    expectTypeOf(response).toEqualTypeOf<SieveScriptValidateResponse>();
  });
});
