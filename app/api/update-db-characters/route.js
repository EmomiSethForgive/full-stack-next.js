
import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";

export const PUT = async (req) => {
    try {
        const body = await req.json();
        const { id, name, image, health, magic, power, side_name, from } = body;
        console.log(body);

        if (!id) {
            return NextResponse.json(
                { message: "manque d'identifiant" },
                { status: 400 }
            )
        };

        const upatecharacter = await prisma.characters.update({
            where: { id },
            data: {
                name,
                image,
                health: parseInt(health, 10),
                magic: parseInt(magic, 10),
                power: parseInt(power, 10),
                side_name,
                from,
            }
        })

        return NextResponse.json({
            message: 'Modification avec succes',
            upatecharacter
        },
            { status: 200 }
        )
    } catch (error) {
        console.error('erreur lors de la modification')
    }

    return NextResponse.json({
        message: 'erreur lors de la modification',
        error: error.message
    },
        { status: 500 })

}