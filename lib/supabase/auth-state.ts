export type AuthActionState =
  | {
      kind: "error" | "message";
      text: string;
    }
  | null;
