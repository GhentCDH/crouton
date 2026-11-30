import 'dotenv/config';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { applyResourceTagDescriptions } from '@ghentcdh/crouton-api';

import { seedDatabase } from './seed.js';

const bootstrap = async () => {
  // Dynamic import so default/index.ts (the db singleton) loads here, not at
  // module-parse time. This ensures the singleton opens the db file BEFORE seeding,
  // and we use the SAME connection for seeding — no WAL handoff between two clients.
  const { AppModule } = await import('./app/app.module.js');
  const { default: prisma } = await import('./app/data-sources/default/index.js');

  await seedDatabase(prisma);

  const app = await NestFactory.create(AppModule);
  // Frontend uses the /api proxy (same origin): CORS only for an explicit allow-list.
  const corsOrigins = (process.env['CORS_ORIGINS'] ?? '').split(',').map((o) => o.trim()).filter(Boolean);
  if (corsOrigins.length) app.enableCors({ origin: corsOrigins });

  if (process.env['NODE_ENV'] !== 'production') {
    app.use('/_test/reset', async (req: { method: string }, res: { status: (code: number) => { end: () => void }; json: (body: unknown) => void }) => {
      if (req.method !== 'POST') { res.status(405).end(); return; }
      await prisma.$disconnect();
      await prisma.$connect();
      await seedDatabase(prisma);
      res.json({ ok: true });
    });
  }

  const config = new DocumentBuilder()
    .setTitle('Book Collection')
    .setVersion('0.0.1')
    .build();
  const document = await applyResourceTagDescriptions(
    app,
    SwaggerModule.createDocument(app, config),
  );
  SwaggerModule.setup('docs', app, document);

  const port = process.env['PORT'] || 4444;
  await app.listen(port);
  Logger.log(`Application running on http://localhost:${port}`);
};

bootstrap();
