import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    const body = await request.json();
    const token = request.cookies.get("access_token")?.value;

    const payload = {
        assigneeId: body.assingee,
        assigneeType: body.type,
    }

    const res = await fetch(`${process.env.API_URL}/job/assign/${body.id}`, {
        method: "PATCH",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
    });

    const data = await res.json();

    return NextResponse.json(data, { status: res.status });
}