import { z } from 'zod';
import * as fs from 'fs';
import * as path from 'path';

const Fonte = z.object({
  autor: z.string(),
  titulo: z.string(),
  ano: z.number().int().optional(),
  url: z.string().url().optional(),
  ISBN: z.string().optional(),
  acesso: z.string().regex(/\d{4}-\d{2}-\d{2}/, 'YYYY-MM-DD')
});

const Entity = z.object({
  slug: z.string(),
  nome: z.object({ 'pt-BR': z.string(), 'en-US': z.string().optional() }),
  categoria: z.enum(['ORIXA','EXU','POMBAGIRA','CABOCLO','PRETO_VELHO','ERE','BOIADEIRO','MARINHEIRO','OUTRA']),
  linhas: z.array(z.string()).default([]),
  atributos: z.record(z.any()).default({}),
  descricao_curta: z.string().default(''),
  descricao_longa: z.string().default(''),
  consenso: z.string().default(''),
  variacoes: z.array(z.object({ regiao: z.string(), nota: z.string() })).default([]),
  aliases: z.array(z.string()).default([]),
  fontes: z.array(Fonte).min(1),
  sensivel: z.boolean().default(false)
});

type EntityT = z.infer<typeof Entity>;

function loadJsons(dir: string) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
  return files.map(f => ({
    file: f,
    data: JSON.parse(fs.readFileSync(path.join(dir, f), 'utf-8'))
  }));
}

function main() {
  const base = path.join(process.cwd(), 'umbanda-cardgame-laravel','content','entities');
  if (!fs.existsSync(base)) {
    console.error('[ETL] content/entities not found');
    process.exit(1);
  }
  const items = loadJsons(base);
  let ok = 0, fail = 0;
  for (const it of items) {
    const parsed = Entity.safeParse(it.data);
    if (!parsed.success) {
      console.error(`[ETL] Invalid ${it.file}`, parsed.error.issues);
      fail++;
    } else {
      ok++;
    }
  }
  console.log(`[ETL] Valid entities: ${ok}; invalid: ${fail}`);
  if (fail > 0) process.exit(2);
}

main();

