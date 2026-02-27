import type {
	BlobCopyArguments,
	BlobCopyResponse,
	ChangesArguments,
	ChangesResponse,
	CopyArguments,
	CopyResponse,
	Email,
	EmailBodyPart,
	EmailCreate,
	EmailFilterCondition,
	EmailImport,
	EmailSubmission,
	EmailSubmissionCreate,
	EmailSubmissionFilterCondition,
	FilterCondition,
	FilterOperator,
	GetArguments,
	GetResponse,
	ID,
	Identity,
	IdentityCreate,
	Request as JMAPRequest,
	Response as JMAPResponse,
	Mailbox,
	MailboxCreate,
	MailboxFilterCondition,
	ProblemDetails,
	PushSubscription,
	PushSubscriptionCreate,
	QueryArguments,
	QueryChangesArguments,
	QueryChangesResponse,
	QueryResponse,
	SearchSnippet,
	SetArguments,
	SetError,
	SetResponse,
	Thread,
	VacationResponse,
	VacationResponseCreate,
	WithoutHeaders,
} from "jmap-rfc-types";
import type { Exact } from "type-fest";
import type { HasAllKeysOfRelated } from "./helpers.ts";

/** Default (built-in) request map: standard JMAP only. Extend via generics for custom methods. */
export type DefaultRequests = {
	// Core -----------------------------------
	"Core/echo": Record<string, any>;
	// Blob -----------------------------------
	"Blob/copy": BlobCopyArguments;
	// Push Subscription ----------------------
	"PushSubscription/get": Omit<GetArguments<PushSubscription>, "accountId">;
	"PushSubscription/set": Omit<
		SetArguments<PushSubscriptionCreate>,
		"accountId" | "ifInState"
	>;
	// Mailbox --------------------------------
	"Mailbox/get": GetArguments<Mailbox>;
	"Mailbox/changes": ChangesArguments;
	"Mailbox/query": QueryArguments<Mailbox, MailboxFilterCondition> & {
		sortAsTree?: boolean;
		filterAsTree?: boolean;
	};
	"Mailbox/queryChanges": QueryChangesArguments<
		Mailbox,
		MailboxFilterCondition
	>;
	"Mailbox/set": SetArguments<MailboxCreate> & {
		onDestroyRemoveEmails?: boolean;
	};
	// Thread ---------------------------------
	"Thread/get": GetArguments<Thread>;
	"Thread/changes": ChangesArguments;
	// Email ----------------------------------
	"Email/get": GetEmailArguments;
	"Email/changes": ChangesArguments;
	"Email/query": QueryArguments<Email, EmailFilterCondition> & {
		collapseThreads?: boolean;
	};
	"Email/queryChanges": QueryChangesArguments<Email, EmailFilterCondition> & {
		collapseThreads?: boolean;
	};
	"Email/set": SetArguments<EmailCreate>;
	"Email/copy": CopyArguments<
		Pick<Email, "id" | "mailboxIds" | "keywords" | "receivedAt">
	>;
	"Email/import": {
		accountId: ID;
		ifInState?: string | null;
		emails: Record<ID, EmailImport>;
	};
	"Email/parse": {
		accountId: ID;
		blobIds: ID[];
		properties?: Array<keyof Email>;
		bodyProperties?: Array<keyof Email>;
		fetchTextBodyValues?: boolean;
		fetchHTMLBodyValues?: boolean;
		fetchAllBodyValues?: boolean;
		maxBodyValueBytes?: number;
	};
	// Search Snippet -------------------------
	"SearchSnippet/get": {
		accountId: ID;
		filter?:
			| FilterOperator<EmailFilterCondition>
			| FilterCondition<EmailFilterCondition>
			| null;
		emailIds: ID[];
	};
	// Identity -------------------------------
	"Identity/get": GetArguments<Identity>;
	"Identity/changes": ChangesArguments;
	"Identity/set": SetArguments<IdentityCreate>;
	// Email Submission -----------------------
	"EmailSubmission/get": GetArguments<EmailSubmission>;
	"EmailSubmission/changes": ChangesArguments;
	"EmailSubmission/query": QueryArguments<
		EmailSubmission,
		EmailSubmissionFilterCondition
	>;
	"EmailSubmission/queryChanges": QueryChangesArguments<
		EmailSubmission,
		EmailSubmissionFilterCondition
	>;
	"EmailSubmission/set": SetArguments<EmailSubmissionCreate> & {
		onSuccessUpdateEmail?: Record<ID, Partial<Email>> | null;
		onSuccessDestroyEmail?: ID[] | null;
	};
	// Vacation Response ----------------------
	"VacationResponse/get": GetArguments<VacationResponse>;
	"VacationResponse/set": SetArguments<VacationResponseCreate>;
};

/** @deprecated Use DefaultRequests. Kept for backward compatibility. */
export type Requests = DefaultRequests;

export type Methods<R = DefaultRequests> = keyof R;

/** Default (built-in) response map: standard JMAP only. Extend via CustomResp for custom methods. */
export type DefaultResponses<A> = HasAllKeysOfRelated<
	DefaultRequests,
	{
		// Core -----------------------------------
		"Core/echo": A;
		// Blob -----------------------------------
		"Blob/copy": BlobCopyResponse;
		// Push Subscription ----------------------
		"PushSubscription/get": Omit<
			GetResponse<PushSubscription, A>,
			"state" | "accountId"
		>;
		"PushSubscription/set": Omit<
			SetResponse<PushSubscription, A>,
			"accountId" | "oldState" | "newState"
		>;
		// Mailbox --------------------------------
		"Mailbox/get": GetResponse<Mailbox, A>;
		"Mailbox/changes": ChangesResponse & {
			updatedProperties: Array<keyof Mailbox> | null;
		};
		"Mailbox/query": QueryResponse;
		"Mailbox/queryChanges": QueryChangesResponse;
		"Mailbox/set": SetResponse<Mailbox, A>;
		// Thread ---------------------------------
		"Thread/get": GetResponse<Thread, A>;
		"Thread/changes": ChangesResponse;
		// Email ----------------------------------
		"Email/get": GetEmailResponse<A>;
		"Email/changes": ChangesResponse;
		"Email/query": QueryResponse;
		"Email/queryChanges": QueryChangesResponse;
		"Email/set": SetResponse<Email, A>;
		"Email/copy": CopyResponse<Email>;
		"Email/import": {
			accountId: ID;
			oldState: string | null;
			newState: string;
			created: Record<ID, Email> | null;
			notCreated: Record<ID, SetError> | null;
		};
		"Email/parse": {
			accountId: ID;
			parsed: Record<ID, Email> | null;
			notParsable: ID[] | null;
			notFound: ID[] | null;
		};
		// Search Snippet -------------------------
		"SearchSnippet/get": {
			accountId: ID;
			list: SearchSnippet[];
			notFound: ID[] | null;
		};
		// Identity -------------------------------
		"Identity/get": GetResponse<Identity, A>;
		"Identity/changes": ChangesResponse;
		"Identity/set": SetResponse<Identity, A>;
		// Email Submission -----------------------
		"EmailSubmission/get": GetResponse<EmailSubmission, A>;
		"EmailSubmission/changes": ChangesResponse;
		"EmailSubmission/query": QueryResponse;
		"EmailSubmission/queryChanges": QueryChangesResponse;
		"EmailSubmission/set": SetResponse<EmailSubmission, A>;
		// Vacation Response ----------------------
		"VacationResponse/get": GetResponse<VacationResponse, A>;
		"VacationResponse/set": SetResponse<VacationResponse, A>;
	}
>;

/** @deprecated Use DefaultResponses. Kept for backward compatibility. */
export type Responses<A> = DefaultResponses<A>;

/**
 * Get the arguments for a method.
 * Use generic R for extended contracts.
 */
export type GetArgs<
	R extends Record<string, unknown>,
	Method extends keyof R,
	T,
> = Exact<R[Method], T>;

/**
 * Get the response data for a method with specific arguments.
 * Merges default responses with CustomResp for extended contracts.
 */
export type GetResponseData<
	R extends Record<string, unknown>,
	CustomResp extends Record<string, unknown>,
	Method extends keyof R,
	Args,
> = Method extends keyof (DefaultResponses<Args> & CustomResp)
	? (DefaultResponses<Args> & CustomResp)[Method]
	: never;

export type RequestOptions = {
	fetchInit?: RequestInit;
	using?: JMAPRequest["using"];
	createdIds?: JMAPRequest["createdIds"];
};

/** Local invocation for extended contract R. */
export type LocalInvocation<
	R extends Record<string, unknown>,
	Method extends keyof R,
	Args extends Exact<R[Method], Args>,
> = [Method, Args];

/** @deprecated Use LocalInvocation<R, Method, Args> for extensions. */
export type LocalInvocationDefault<
	Method extends Methods<DefaultRequests>,
	Args extends Exact<DefaultRequests[Method], Args>,
> = [Method, Args];

export type Meta = {
	sessionState: JMAPResponse["sessionState"];
	createdIds: JMAPResponse["createdIds"];
	response: Response;
};

export type GetResult<
	Data,
	HandleErrors extends "throw" | "return",
> = HandleErrors extends "throw"
	? Data
	:
			| {
					data: Data;
					error: null;
			  }
			| {
					data: null;
					error: ProblemDetails;
			  };

/**
 * This is an interface for a Proxy-based API that functions similarly to this example:
 *
 * @example
 * ```ts
 * const api = {
 *   Email: {
 *     get: (args) => jam.request(["Email/get", args]),
 *     changes: (args) => jam.request(["Email/changes", args]),
 *     // ...
 *   },
 *   Mailbox: {
 *     get: (args) => jam.request(["Mailbox/get", args]),
 *     query: (args) => jam.request(["Mailbox/query", args]),
 *     // ...
 *   },
 *   // ...
 * }
 * ```
 */
/** Proxy API for extended contract R with custom responses CustomResp. */
export type ProxyAPI<
	R extends Record<string, unknown> = DefaultRequests,
	CustomResp extends Record<string, unknown> = Record<string, never>,
> = {
	[Entity in keyof R as Entity extends `${infer EntityName}/${string}`
		? EntityName
		: never]: {
		[Method in Extract<
			keyof R,
			`${Entity extends `${infer E}/${string}` ? E : never}/${string}`
		> as Method extends `${string}/${infer MethodName}` ? MethodName : never]: <
			A extends R[Method],
		>(
			args: A,
			options?: RequestOptions,
		) => Promise<[(DefaultResponses<A> & CustomResp)[Method], Meta]>;
	};
};

/** @deprecated Use ProxyAPI<R, CustomResp> for extensions. */
export type ProxyAPIDefault = ProxyAPI<DefaultRequests, Record<string, never>>;

export type GetEmailArguments = {
	accountId: ID;
	ids?: ReadonlyArray<ID> | null;
	properties?: ReadonlyArray<keyof Email> | null;
	bodyProperties?: Array<keyof EmailBodyPart>;
	fetchTextBodyValues?: boolean;
	fetchHTMLBodyValues?: boolean;
	fetchAllBodyValues?: boolean;
	maxBodyValueBytes?: number;
};

type FilterEmailProperties<Properties extends GetEmailArguments["properties"]> =
	ReadonlyArray<
		Properties extends ReadonlyArray<infer Prop extends string>
			? {
					[Key in Prop]: Key extends keyof Email ? Email[Key] : never;
				}
			: WithoutHeaders<Email>
	>;

export type GetEmailResponse<Args> = Args extends GetEmailArguments
	? {
			accountId: ID;
			state: string;
			list: FilterEmailProperties<Args["properties"]>;
			notFound: ReadonlyArray<ID>;
		}
	: never;
