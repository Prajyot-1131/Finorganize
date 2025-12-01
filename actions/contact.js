 "use server";

import { db } from "@/lib/prisma";
// import { revalidatePath } from "next/cache"; // TEMPORARILY REMOVED

export async function submitContactForm(formData) {
    try {
        // Retrieve fields using FormData
        const name = formData.get('fullName');
        const email = formData.get('email');
        const message = formData.get('message');

        if (!name || !email || !message) {
            return { success: false, error: "Please fill in all required fields." };
        }

        // 1. Attempt to save message to the database (SUCCESSFUL STEP)
        const savedMessage = await db.contactMessage.create({
            data: {
                fullName: name.toString(),
                email: email.toString(),
                message: message.toString(),
            },
        });

        // 2. [REVALIDATION SKIPPED] We skip the crashing revalidatePath call here 
        // to guarantee the client receives the success signal.
        
        return { success: true, messageId: savedMessage.id };

    } catch (error) {
        // Since the DB save works, this catch block is running due to the subsequent crash.
        console.error("FATAL SERVER ACTION ERROR (Revalidate/Environment Crash):", error);
        return { success: false, error: "Failed to submit form due to a server error." };
    }
}