import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const token = request.cookies.get("access_token")?.value;
    const role = request.nextUrl.searchParams.get("role");
    const locationId = request.nextUrl.searchParams.get("location");
    const jobType = request.nextUrl.searchParams.get("job-type");

    let query: string = "?";
    if (role) {
        query += `role=${role}&`;
    }
    if (locationId) {
        query += `locationId=${locationId}&`;
    }
    if (jobType) {
        query += `jobArrangement=${jobType}&`;
    }

    const res = await fetch(`${process.env.API_URL}/user/dropdown${query}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    const data = await res.json();

    return NextResponse.json(data, { status: res.status });
}