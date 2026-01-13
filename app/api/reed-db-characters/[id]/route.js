import prisma from "../../../../lib/prisma";
import { NextResponse } from "next/server";

export const GET = async (req, {params})=>{
    const {id} = params
  try {
        const character = await prisma.characters.findUnique({
            // where:{ id } cette methode c'est lorsque l'id est string.
            where: { 
                id: Number(id),
            }
        });

        if (!character) {
            return NextResponse.json(
                { message: "personnage non trouvé" },
                { status: 404}
            )
        };
        return NextResponse.json({ character },
            { status: 200 }
        )

    } catch (error) {
        console.error("erreur lors l'affichiage information du personnage:", error)
    }

    return NextResponse.json({
        message: "erreur lors de le recuperation",
        error: error.message
    },
        { status: 500 }
    )

} 