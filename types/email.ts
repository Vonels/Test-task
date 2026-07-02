export type EmailTone = "Professional" | "Friendly" | "Casual" | "Persuasive";

export type EmailLength = "Short" | "Medium" | "Long";

export interface GenerateEmailRequest {
  topic: string;
  tone: EmailTone;
  length: EmailLength;
}

export interface GenerateEmailResponse {
  email: string;
}
