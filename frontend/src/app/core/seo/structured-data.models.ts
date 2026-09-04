export type JsonLdScalar = string | number | boolean;

export type JsonLdValue = JsonLdScalar | JsonLdObject | readonly JsonLdValue[];

export interface JsonLdObject {
  readonly [key: string]: JsonLdValue;
}
