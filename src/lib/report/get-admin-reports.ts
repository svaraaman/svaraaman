import { ReportListQuery } from "@/schemas/report-ist.schema";

export async function getAdminReports(
    query: ReportListQuery
){
    const params=new URLSearchParams();

    Object.entries(query).forEach(([k,v])=>{
        if(v!==undefined){
            params.set(k,String(v));
        }
    });

    const res=await fetch(
        `${process.env.NEXT_PUBLIC_APP_URL}/api/admin/reports?${params}`,
        {
            cache:"no-store"
        }
    );

    if(!res.ok){
        throw new Error("Failed");
    }

    return res.json();
}