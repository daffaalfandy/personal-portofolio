import { NextResponse } from "next/server";
import { z } from "zod";

// Validation schema
const requestSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    company: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();

        // Validate input
        const validatedData = requestSchema.parse(body);

        // Log for MVP (Mock Email Service)
        console.log("----------------------------------------");
        console.log("📄 NEW RESUME REQUEST");
        console.log("----------------------------------------");
        console.log(`Name: ${validatedData.name}`);
        console.log(`Email: ${validatedData.email}`);
        console.log(`Company: ${validatedData.company || "N/A"}`);
        console.log("----------------------------------------");

        // In a real app, you would send an email here via Resend/SendGrid

        return NextResponse.json({
            success: true,
            message: "Request received",
            // MVP: We could return a direct download link here if we wanted to be fancy,
            // but for now the client will handle the download fallback.
        });

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { success: false, errors: error.issues },
                { status: 400 }
            );
        }

        return NextResponse.json(
            { success: false, message: "Internal server error" },
            { status: 500 }
        );
    }
}
