export interface SubmissionResult {
  readonly success: boolean;
  readonly error?: string;
  readonly downloadUrl?: string;
  readonly expiresInSeconds?: number;
}

export interface NewsletterPayload {
  readonly email: string;
  readonly source?: string;
  readonly _hp?: string;
}

export interface LeadCapturePayload {
  readonly name: string;
  readonly email: string;
  readonly company?: string;
  readonly role?: string;
  readonly assetTitle: string;
  readonly assetType: string;
  readonly assetFile?: string;
  readonly _hp?: string;
}

export interface DemoRequestPayload {
  readonly name: string;
  readonly email: string;
  readonly company?: string;
  readonly focus?: string;
  readonly _hp?: string;
}

async function postToSubmitFunction(action: string, data: unknown): Promise<SubmissionResult> {
  try {
    const response = await fetch('/.netlify/functions/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action, data }),
    });

    const result = (await response.json().catch(() => ({}))) as {
      success?: boolean;
      error?: string;
      downloadUrl?: string;
      expiresInSeconds?: number;
    };

    if (!response.ok || !result.success) {
      return {
        success: false,
        error: result.error || 'Submission failed. Please try again.',
      };
    }

    return {
      success: true,
      downloadUrl: result.downloadUrl,
      expiresInSeconds: result.expiresInSeconds,
    };
  } catch (err) {
    console.error(`Submission error [${action}]:`, err);
    return {
      success: false,
      error: 'Network error occurred. Please check your connection and try again.',
    };
  }
}

export function subscribeToNewsletter(payload: NewsletterPayload): Promise<SubmissionResult> {
  const email = payload.email.trim();
  if (!email || !email.includes('@')) {
    return Promise.resolve({ success: false, error: 'Please enter a valid work email.' });
  }
  return postToSubmitFunction('newsletter', {
    email,
    source: payload.source || 'Website Footer',
    _hp: payload._hp ?? '',
  });
}

export function captureLead(payload: LeadCapturePayload): Promise<SubmissionResult> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  if (!name || !email || !email.includes('@')) {
    return Promise.resolve({ success: false, error: 'Please enter your name and a valid work email.' });
  }
  return postToSubmitFunction('lead_capture', {
    name,
    email,
    company: payload.company?.trim() || '',
    role: payload.role?.trim() || '',
    assetTitle: payload.assetTitle,
    assetType: payload.assetType,
    assetFile: payload.assetFile || '',
    _hp: payload._hp ?? '',
  });
}

export function submitDemoRequest(payload: DemoRequestPayload): Promise<SubmissionResult> {
  const name = payload.name.trim();
  const email = payload.email.trim();
  if (!name || !email || !email.includes('@')) {
    return Promise.resolve({ success: false, error: 'Please enter your name and a valid work email.' });
  }
  return postToSubmitFunction('demo_request', {
    name,
    email,
    company: payload.company?.trim() || '',
    focus: payload.focus?.trim() || 'General',
    _hp: payload._hp ?? '',
  });
}
