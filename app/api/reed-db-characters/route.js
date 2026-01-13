// import { console } from "node:inspector";
import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";
// import { error } from "node:console";


export const GET = async () => {
    try {
        const characters = await prisma.characters.findMany();
        return NextResponse.json({ characters },
            { status: 200 }
        )

    } catch (error) {
        console.error("erreur lors l'affichiage:", error)
    }

    return NextResponse.json({
        message: "erreur d'afficheage",
        error: error.message
    },
        { status: 500 }
    )

}