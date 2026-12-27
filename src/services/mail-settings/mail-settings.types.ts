export interface MailSettingsDto {
  isEnabled: boolean;
  senderEmail: string;
  senderName: string;
  hasApiKey: boolean;
  isSaved: boolean;
}

export interface SaveMailSettingsDto {
  isEnabled: boolean;
  senderEmail: string;
  senderName: string;
  /** Empty keeps the stored key */
  apiKey: string | null;
}

export interface MailOutcomeDto {
  isSent: boolean;
  isDisabled: boolean;
  error: string | null;
}
