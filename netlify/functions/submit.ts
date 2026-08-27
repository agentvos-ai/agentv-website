import Airtable from 'airtable';

interface NetlifyEvent {
  httpMethod: string;
  body: string | null;
  headers: Record<string, string | undefined>;
}

interface NetlifyResponse {
  statusCode: number;
  headers?: Record<string, string>;
  body: string;
}

export const handler = async (event: NetlifyEvent): Promise<NetlifyResponse> => {
  // CORS / Method validation
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'POST, OPTIONS'
      },
      body: ''
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  const apiKey = process.env.AIRTABLE_API_KEY;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const subscribersTable = process.env.AIRTABLE_SUBSCRIBERS_TABLE || 'Subscribers';
  const leadsTable = process.env.AIRTABLE_LEADS_TABLE || 'Insight Leads';
  const contactTable = process.env.AIRTABLE_CONTACT_TABLE || 'Contacts';

  if (!apiKey || !baseId) {
    console.error('Airtable credentials missing in server environment.');
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Server integration not configured.' })
    };
  }

  const base = new Airtable({ apiKey }).base(baseId);

  try {
    const payload = JSON.parse(event.body || '{}');
    const { action, data } = payload;

    if (!action || !data) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Invalid request payload.' })
      };
    }

    switch (action) {
      case 'newsletter': {
        if (!data.email || typeof data.email !== 'string') {
          return {
            statusCode: 400,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Valid email is required.' })
          };
        }

        await base(subscribersTable).create([
          {
            fields: {
              Email: data.email.trim(),
              Source: data.source || 'Website Footer',
              DateJoined: new Date().toISOString(),
              Status: 'Active'
            }
          }
        ]);
        break;
      }

      case 'lead_capture': {
        if (!data.name || !data.email) {
          return {
            statusCode: 400,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Name and email are required.' })
          };
        }

        await base(leadsTable).create([
          {
            fields: {
              Name: data.name.trim(),
              Email: data.email.trim(),
              Organization: data.company || '',
              Role: data.role || '',
              Asset: data.assetTitle || '',
              Type: data.assetType || '',
              Date: new Date().toISOString()
            }
          }
        ]);
        break;
      }

      case 'contact': {
        if (!data.firstName || !data.email || !data.message) {
          return {
            statusCode: 400,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'First name, email, and message are required.' })
          };
        }

        const fields: Record<string, string> = {
          FirstName: data.firstName.trim(),
          LastName: (data.lastName || '').trim(),
          Email: data.email.trim(),
          Subject: data.subject || 'Website Contact Form',
          Message: data.message.trim(),
          Date: new Date().toISOString(),
          Status: 'New'
        };

        if (data.phone) fields.Phone = data.phone.trim();
        if (data.company) fields.Company = data.company.trim();
        if (data.title) fields.Title = data.title.trim();
        if (data.industry) fields.Industry = data.industry;

        await base(contactTable).create([{ fields }]);
        break;
      }

      case 'demo_request': {
        if (!data.name || !data.email) {
          return {
            statusCode: 400,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Name and email are required.' })
          };
        }

        await base(leadsTable).create([
          {
            fields: {
              Name: data.name.trim(),
              Email: data.email.trim(),
              Organization: data.company || '',
              Role: 'Demo Request',
              Asset: `Private Demo: ${data.focus || 'General'}`,
              Type: 'Demo',
              Date: new Date().toISOString()
            }
          }
        ]);
        break;
      }

      default: {
        return {
          statusCode: 400,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ error: `Unsupported action: ${action}` })
        };
      }
    }

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: true })
    };
  } catch (error: any) {
    console.error('Airtable serverless function error:', error);
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ success: false, error: error.message || 'Internal submission error.' })
    };
  }
};
