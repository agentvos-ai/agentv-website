import { 
  NewsletterSchema, 
  LeadCaptureSchema, 
  ContactSchema, 
  BookDemoSchema,
  NewsletterData, 
  LeadCaptureData, 
  ContactData, 
  BookDemoData 
} from './definitions';

interface SubmissionResult {
  success: boolean;
  error?: string;
}

async function submitToServerless(action: string, data: unknown): Promise<SubmissionResult> {
  try {
    const response = await fetch('/.netlify/functions/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ action, data }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      return {
        success: false,
        error: result.error || 'Submission failed. Please try again.',
      };
    }

    return { success: true };
  } catch (error: any) {
    console.error(`Submission error [${action}]:`, error);
    return {
      success: false,
      error: 'Network error occurred. Please check your connection and try again.',
    };
  }
}

export async function subscribeToNewsletter(data: NewsletterData): Promise<SubmissionResult> {
  try {
    const validatedData = NewsletterSchema.parse(data);
    return await submitToServerless('newsletter', validatedData);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      const messages = (error.issues || error.errors || []).map((e: any) => e.message).join(', ');
      return { success: false, error: messages || 'Invalid email address.' };
    }
    return { success: false, error: 'Failed to join newsletter. Please try again.' };
  }
}

export async function captureLead(data: LeadCaptureData): Promise<SubmissionResult> {
  try {
    const validatedData = LeadCaptureSchema.parse(data);
    return await submitToServerless('lead_capture', validatedData);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      const messages = (error.issues || error.errors || []).map((e: any) => e.message).join(', ');
      return { success: false, error: messages || 'Please complete all required fields.' };
    }
    return { success: false, error: 'Failed to submit request. Please try again.' };
  }
}

export async function submitContactRequest(data: ContactData): Promise<SubmissionResult> {
  try {
    const validatedData = ContactSchema.parse(data);
    return await submitToServerless('contact', validatedData);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      const messages = (error.issues || error.errors || []).map((e: any) => e.message).join(', ');
      return { success: false, error: `Validation Error: ${messages || 'Invalid form input.'}` };
    }
    return { success: false, error: error.message || 'Failed to send message. Please try again.' };
  }
}

export async function requestDemo(data: BookDemoData): Promise<SubmissionResult> {
  try {
    const validatedData = BookDemoSchema.parse(data);
    return await submitToServerless('demo_request', validatedData);
  } catch (error: any) {
    if (error.name === 'ZodError') {
      const messages = (error.issues || error.errors || []).map((e: any) => e.message).join(', ');
      return { success: false, error: messages || 'Please complete all required fields.' };
    }
    return { success: false, error: 'Failed to request demo. Please try again.' };
  }
}
