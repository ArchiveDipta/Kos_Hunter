"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Seeding...');
    await prisma.book.deleteMany();
    await prisma.review.deleteMany();
    await prisma.kosFasility.deleteMany();
    await prisma.kosImage.deleteMany();
    await prisma.kos.deleteMany();
    await prisma.user.deleteMany();
    const hashed = await bcrypt.hash('password', 10);
    const owner = await prisma.user.create({
        data: { name: 'Pak Budi (Owner)', email: 'owner@koshunter.com', password: hashed, phone: '081234567890', role: 'owner' },
    });
    const society = await prisma.user.create({
        data: { name: 'Siti (Society)', email: 'society@koshunter.com', password: hashed, phone: '082345678901', role: 'society' },
    });
    const kos1 = await prisma.kos.create({
        data: {
            user_id: owner.id,
            name: 'Kos Putri Melati',
            address: 'Jl. Soekarno Hatta No. 10, Malang',
            description: 'Kos putri bersih, nyaman, dekat kampus.',
            price_per_month: 500000,
            gender: 'female',
            fasilities: { create: [{ fasility: 'WiFi' }, { fasility: 'Kamar Mandi Dalam' }, { fasility: 'AC' }] },
        },
    });
    await prisma.kos.create({
        data: {
            user_id: owner.id,
            name: 'Kos Putra Sejahtera',
            address: 'Jl. MT Haryono No. 5, Malang',
            description: 'Kos putra murah dan strategis.',
            price_per_month: 350000,
            gender: 'male',
            fasilities: { create: [{ fasility: 'WiFi' }, { fasility: 'Parkir Motor' }] },
        },
    });
    await prisma.review.create({
        data: { kos_id: kos1.id, user_id: society.id, comment: 'Bagus dan bersih!', reply: 'Terima kasih kak 🙏' },
    });
    await prisma.book.create({
        data: { kos_id: kos1.id, user_id: society.id, start_date: new Date('2026-04-01'), end_date: new Date('2026-09-30'), status: 'pending' },
    });
    console.log('✅ Seed selesai!');
    console.log('📧 owner@koshunter.com | password');
    console.log('📧 society@koshunter.com | password');
}
main().catch(console.error).finally(() => prisma.$disconnect());
//# sourceMappingURL=seed.js.map