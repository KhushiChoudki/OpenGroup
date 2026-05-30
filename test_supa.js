const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = "https://rowqfwwiolrsxsmdtfot.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJvd3Fmd3dpb2xyc3hzbWR0Zm90Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk3ODM1MzYsImV4cCI6MjA5NTM1OTUzNn0.Z2QP2yraEEEAsKbaLnmYwd7Ae_3boOqCBloZySYZ4xQ";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function test() {
    const id = "TEST-" + Math.random().toString(36).substring(7);
    const { data, error } = await supabase.from('incidents').insert([{
        incident_id: id,
        reporter: "0xTEST",
        gps_coords: "0,0",
        photo_hash: "hash",
        incident_type: 1,
        severity: 1,
        is_health_risk: false,
        stamped_at: Math.floor(Date.now() / 1000),
        sla_deadline: Math.floor(Date.now() / 1000) + 10000,
        vendor_address: "0x0000000000000000000000000000000000000000",
        status: 0,
        resolution_hash: "",
        sla_breached: false,
        health_advisory_lifted: false,
        resolved_at: 0
    }]);
    
    if (error) {
        console.log("INSERT ERROR:", error);
    } else {
        console.log("INSERT SUCCESS");
        await supabase.from('incidents').delete().eq('incident_id', id);
    }
}
test();
