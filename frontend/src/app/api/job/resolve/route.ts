import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const body = await request.json();
    const token = request.cookies.get("access_token")?.value;

    const res = await fetch(`${process.env.API_URL}/job/finish/${body.id}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
    });

    const data = await res.json();

    return NextResponse.json(data, { status: res.status });
}