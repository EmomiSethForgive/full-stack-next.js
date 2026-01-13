import prisma from "../../../lib/prisma";
import { NextResponse } from "next/server";

export const DELETE = async (req) => {
  try {
    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        { message: "Manque d'identifiant" },
        { status: 400 }
      );
    }

    const deletedCharacter = await prisma.characters.delete({
      where: {
        id: Number(id),
      },
    });

    return NextResponse.json(
      {
        message: "Personnage supprimé avec succès",
        deletedCharacter,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Erreur de suppression :", error);

    return NextResponse.json(
      {
        message: "Erreur lors de la suppression",
        error: error.message,
      },
      { status: 500 }
    );
  }
};
