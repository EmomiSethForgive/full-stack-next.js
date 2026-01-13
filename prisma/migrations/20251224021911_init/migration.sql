-- CreateTable
CREATE TABLE "characters" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "health" INTEGER NOT NULL,
    "magic" INTEGER NOT NULL,
    "power" INTEGER NOT NULL,
    "side_name" TEXT NOT NULL,
    "from" TEXT NOT NULL,

    CONSTRAINT "characters_pkey" PRIMARY KEY ("id")
);
