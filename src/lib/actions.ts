import Airtable from 'airtable';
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

// Airtable Configuration (Configure these in your .env file)
const AIRTABLE_API_KEY = import.meta.env.VITE_AIRTABLE_API_KEY; 
const AIRTABLE_BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;
const SUBSCRIBERS_TABLE = import.meta.env.VITE_AIRTABLE_SUBSCRIBERS_TABLE || "Subscribers";
const LEADS_TABLE = import.meta.env.VITE_AIRTABLE_LEADS_TABLE || "Insight Leads";
const CONTACT_TABLE = import.meta.env.VITE_AIRTABLE_CONTACT_TABLE || "Contacts";

// Initialization with check
let base: any = null;
if (AIRTABLE_API_KEY && AIRTABLE_BASE_ID) {
  base = new Airtable({ apiKey: AIRTABLE_API_KEY }).base(AIRTABLE_BASE_ID);
}

export async function subscribeToNewsletter(data: NewsletterData) {
  try {
    if (!base) {
      console.warn('Airtable not configured. Skipping subscription.');
      return { success: false, error: 'Airtable integration not configured.' };
    }
    
    const validatedData = NewsletterSchema.parse(data);
    
    await base(SUBSCRIBERS_TABLE).create([
      {
        fields: {
          Email: validatedData.email,
          Source: validatedData.source || 'Website Footer',
          DateJoined: new Date().toISOString(),
          Status: 'Active'
        }
      }
    ]);
    
    return { success: true };
  } catch (error) {
    console.error('Airtable Subscription Error:', error);
    return { success: false, error: 'Failed to join. Please try again.' };
  }
}

export async function captureLead(data: LeadCaptureData) {
  try {
    if (!base) {
      console.warn('Airtable not configured. Skipping lead capture.');
      return { success: false, error: 'Airtable integration not configured.' };
    }

    const validatedData = LeadCaptureSchema.parse(data);
    
    await base(LEADS_TABLE).create([
      {
        fields: {
          Name: validatedData.name,
          Email: validatedData.email,
          Organization: validatedData.company,
          Role: validatedData.role,
          Asset: validatedData.assetTitle,
          Type: validatedData.assetType,
          Date: new Date().toISOString()
        }
      }
    ]);
    
    return { success: true };
  } catch (error) {
    console.error('Airtable Lead Capture Error:', error);
    return { success: false, error: 'Failed to submit. Please try again.' };
  }
}
export async function submitContactRequest(data: ContactData) {
  try {
    if (!base) {
      console.warn('Airtable not configured. Skipping contact submission.');
      return { success: false, error: 'Airtable integration not configured.' };
    }

    const validatedData = ContactSchema.parse(data);
    
    const fields: any = {
      FirstName: validatedData.firstName,
      LastName: validatedData.lastName,
      Email: validatedData.email,
      Subject: validatedData.subject,
      Message: validatedData.message,
      Date: new Date().toISOString(),
      Status: 'New'
    };

    if (validatedData.phone) fields.Phone = validatedData.phone;
    if (validatedData.company) fields.Company = validatedData.company;
    if (validatedData.title) fields.Title = validatedData.title;
    if (validatedData.industry) fields.Industry = validatedData.industry;

    await base(CONTACT_TABLE).create([{ fields }]);
    
    return { success: true };
  } catch (error: any) {
    console.error('FULL CONTACT ERROR:', error);
    
    // Handle Zod validation errors
    if (error.name === 'ZodError') {
      const issues = error.issues || error.errors || [];
      const messages = issues.map((e: any) => e.message).join(', ');
      return { success: false, error: `Validation Error: ${messages || 'Invalid input'}` };
    }

    return { success: false, error: error.message || 'Failed to send message. Please try again.' };
  }
}

export async function requestDemo(data: BookDemoData) {
  try {
    if (!base) {
      console.warn('Airtable not configured. Skipping demo request.');
      return { success: false, error: 'Airtable integration not configured.' };
    }

    const validatedData = BookDemoSchema.parse(data);
    
    await base(LEADS_TABLE).create([
      {
        fields: {
          Name: validatedData.name,
          Email: validatedData.email,
          Organization: validatedData.company,
          Role: 'Demo Request',
          Asset: `Private Demo: ${validatedData.focus}`,
          Type: 'Demo',
          Date: new Date().toISOString()
        }
      }
    ]);
    
    return { success: true };
  } catch (error) {
    console.error('Airtable Demo Request Error:', error);
    return { success: false, error: 'Failed to request demo. Please try again.' };
  }
}
