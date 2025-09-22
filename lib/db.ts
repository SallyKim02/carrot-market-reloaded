import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function test() {
    const token = await db.sMSToken.findUnique({
        where: {
            id: 1,
        },
        include: {
            user: true
        }
    });
}

test();

export default db;

//npx prisma studio로 가면 이때까지 생성된 user값 볼 수 있음 내가 만든 새로운 값 적용하려면 스튜디오 껐다가 다시키면 된댕 