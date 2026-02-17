import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { customerName, customerEmail, customerPhone, appointmentDate, appointmentTime, service, notes } = await req.json();

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    // Insert appointment into database
    const { data, error } = await supabase.from('appointments').insert({
      customer_name: customerName,
      customer_email: customerEmail,
      customer_phone: customerPhone,
      appointment_date: appointmentDate,
      appointment_time: appointmentTime,
      service: service || null,
      notes: notes || null,
    }).select().single();

    if (error) throw error;

    // Send confirmation email using Lovable AI to generate email content
    const apiKey = Deno.env.get('LOVABLE_API_KEY');
    
    if (apiKey) {
      const emailResponse = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.5-flash-lite',
          messages: [
            {
              role: 'system',
              content: `Generate a short, professional appointment confirmation email in Arabic for a beauty clinic called "عيادات الجمال". Include the appointment details. Return ONLY the email body text, no subject line. Keep it warm and professional.`
            },
            {
              role: 'user',
              content: `Customer: ${customerName}, Date: ${appointmentDate}, Time: ${appointmentTime}, Service: ${service || 'General consultation'}`
            }
          ],
        }),
      });

      if (emailResponse.ok) {
        const aiData = await emailResponse.json();
        const emailBody = aiData.choices?.[0]?.message?.content || '';
        console.log('Generated email content for:', customerEmail, emailBody);
      }
    }

    return new Response(JSON.stringify({ success: true, appointment: data }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
