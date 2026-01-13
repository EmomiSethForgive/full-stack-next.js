import prisma from "../../../lib/prisma";
// import { PrismaClient } from '@prisma/client';
import { NextResponse } from "next/server";

// const prisma = new PrismaClient();

export const POST = async (req) => {
  try {
    const body = await req.json();
    const { name, image, health, magic, power, side_name, from } = body;
    console.log(body);
    
    const newCharacter = await prisma.characters.create({
      data: {
        name,
        image,
        health: parseInt(health, 10),
        magic: parseInt(magic, 10),
        power: parseInt(power, 10),
        side_name,
        from,
      },
    });

    return NextResponse.json(
      {
        message: "personnage créé avec succès",
        newCharacter,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("erreur lors de la création du personnage:", error);
  }

  
    return NextResponse.json(
      {
        message: "erreur lors de la création du personnage",
        error: error.message,
      },
      { status: 500 }
    );
};
