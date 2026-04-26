import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
    const page = request.nextUrl.searchParams.get("page");
    const limit = request.nextUrl.searchParams.get("limit");
    const token = request.cookies.get("access_token")?.value;

    const res = await fetch(`${process.env.API_URL}/job/available?page=${page}&limit=${limit}`, {
        method: "GET",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    const data = await res.json();
    
    return NextResponse.json(data, { status: res.status });
}