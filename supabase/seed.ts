import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const envPath = join(here, ".env");
const envText = readFileSync(envPath, "utf8");
for (const line of envText.split("\n")) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] = m[2];
}

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { persistSession: false } },
);

type Exercise = {
  name: string;
  muscle_group: string;
  secondary_muscles: string[];
  equipment: string;
  category: string;
  difficulty: string;
  instructions: string;
};

const exercises: Exercise[] = [
  // ===== PEITO =====
  {
    name: "Supino Reto com Barra",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps", "Ombro Anterior"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Deite no banco reto, segure a barra na largura dos ombros, desça até o peito e empurre até a extensão dos braços.",
  },
  {
    name: "Supino Inclinado com Barra",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps", "Ombro Anterior"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Banco inclinado a 30-45°, desça a barra até a parte superior do peito.",
  },
  {
    name: "Supino Declinado com Barra",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Banco declinado, desça a barra até a parte inferior do peito.",
  },
  {
    name: "Supino Reto com Halteres",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps", "Ombro Anterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Deite no banco reto com halteres, desça controladamente e empurre para cima.",
  },
  {
    name: "Supino Inclinado com Halteres",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps", "Ombro Anterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Banco inclinado a 30-45° com halteres.",
  },
  {
    name: "Crucifixo Reto",
    muscle_group: "Peito",
    secondary_muscles: ["Ombro Anterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Deite no banco, braços abertos com leve flexão no cotovelo, junte os halteres acima do peito.",
  },
  {
    name: "Crucifixo Inclinado",
    muscle_group: "Peito",
    secondary_muscles: ["Ombro Anterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Mesmo movimento do crucifixo reto, mas em banco inclinado.",
  },
  {
    name: "Cross Over",
    muscle_group: "Peito",
    secondary_muscles: ["Ombro Anterior"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Em pé entre as polias, puxe os cabos para baixo e para frente, cruzando na frente do corpo.",
  },
  {
    name: "Flexão de Braço",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps", "Ombro Anterior"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Mãos na largura dos ombros, desça o peito até próximo ao chão e empurre para cima.",
  },
  {
    name: "Peck Deck",
    muscle_group: "Peito",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado na máquina, junte os braços à frente do corpo.",
  },
  {
    name: "Supino na Máquina",
    muscle_group: "Peito",
    secondary_muscles: ["Tríceps"],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado na máquina de supino, empurre para frente.",
  },
  {
    name: "Pullover com Haltere",
    muscle_group: "Peito",
    secondary_muscles: ["Costas", "Tríceps"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Deite no banco, segure o haltere acima do peito e leve para trás da cabeça.",
  },

  // ===== COSTAS =====
  {
    name: "Puxada Frontal",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Sentado na polia alta, puxe a barra até a parte superior do peito.",
  },
  {
    name: "Puxada Supinada",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Mesma máquina, pegada supinada (palmas para você).",
  },
  {
    name: "Remada Curvada com Barra",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps", "Posterior"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Incline o tronco a 45°, puxe a barra até o abdômen.",
  },
  {
    name: "Remada Unilateral com Haltere",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Apoie um joelho e mão no banco, puxe o haltere até a cintura.",
  },
  {
    name: "Remada Cavalinho",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Sentado na máquina T-bar, puxe o peso até o peito.",
  },
  {
    name: "Remada Baixa (Cabo)",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado na polia baixa, puxe o triângulo até o abdômen.",
  },
  {
    name: "Barra Fixa (Pronada)",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps", "Antebraço"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Avançado",
    instructions:
      "Pegada pronada na barra, puxe o corpo até o queixo ultrapassar a barra.",
  },
  {
    name: "Barra Fixa (Supinada)",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Pegada supinada, puxe o corpo até o queixo ultrapassar a barra.",
  },
  {
    name: "Pulldown com Corda",
    muscle_group: "Costas",
    secondary_muscles: ["Bíceps"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Polia alta com corda, puxe até a altura do peito abrindo os braços.",
  },
  {
    name: "Levantamento Terra",
    muscle_group: "Costas",
    secondary_muscles: ["Glúteos", "Posterior", "Quadríceps"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Avançado",
    instructions:
      "Pés na largura dos ombros, agache e segure a barra, levante mantendo as costas retas.",
  },
  {
    name: "Good Morning",
    muscle_group: "Costas",
    secondary_muscles: ["Posterior", "Glúteos"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Barra nos trapézios, incline o tronco para frente mantendo as costas retas.",
  },

  // ===== OMBROS =====
  {
    name: "Desenvolvimento com Barra",
    muscle_group: "Ombros",
    secondary_muscles: ["Tríceps"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Sentado ou em pé, empurre a barra acima da cabeça.",
  },
  {
    name: "Desenvolvimento com Halteres",
    muscle_group: "Ombros",
    secondary_muscles: ["Tríceps"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Sentado, halteres na altura dos ombros, empurre para cima.",
  },
  {
    name: "Desenvolvimento Arnold",
    muscle_group: "Ombros",
    secondary_muscles: ["Tríceps"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Inicie com palmas para você, gire durante a subida terminando com palmas para frente.",
  },
  {
    name: "Elevação Lateral",
    muscle_group: "Ombros",
    secondary_muscles: [],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Em pé, levante os halteres lateralmente até a altura dos ombros.",
  },
  {
    name: "Elevação Frontal",
    muscle_group: "Ombros",
    secondary_muscles: [],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Em pé, levante os halteres à frente até a altura dos ombros.",
  },
  {
    name: "Crucifixo Inverso",
    muscle_group: "Ombros",
    secondary_muscles: ["Costas"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Incline o tronco, abra os braços lateralmente focando no deltóide posterior.",
  },
  {
    name: "Elevação Lateral no Cabo",
    muscle_group: "Ombros",
    secondary_muscles: [],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Polia baixa, levante o cabo lateralmente.",
  },
  {
    name: "Desenvolvimento na Máquina",
    muscle_group: "Ombros",
    secondary_muscles: ["Tríceps"],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado na máquina, empurre para cima.",
  },
  {
    name: "Encolhimento com Halteres",
    muscle_group: "Ombros",
    secondary_muscles: ["Trapézio"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Em pé, encolha os ombros para cima segurando os halteres.",
  },
  {
    name: "Face Pull",
    muscle_group: "Ombros",
    secondary_muscles: ["Costas"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Polia alta com corda, puxe em direção ao rosto abrindo os braços.",
  },

  // ===== BÍCEPS =====
  {
    name: "Rosca Direta com Barra",
    muscle_group: "Bíceps",
    secondary_muscles: ["Antebraço"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Em pé, curl a barra até os ombros mantendo os cotovelos fixos.",
  },
  {
    name: "Rosca Alternada com Halteres",
    muscle_group: "Bíceps",
    secondary_muscles: ["Antebraço"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Em pé, curl alternando os braços com supinação.",
  },
  {
    name: "Rosca Martelo",
    muscle_group: "Bíceps",
    secondary_muscles: ["Antebraço"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Pegada neutra (palmas para dentro), curl até os ombros.",
  },
  {
    name: "Rosca Concentrada",
    muscle_group: "Bíceps",
    secondary_muscles: [],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado, cotovelo apoiado na coxa, curl o haltere.",
  },
  {
    name: "Rosca Scott",
    muscle_group: "Bíceps",
    secondary_muscles: [],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Apoiado no banco Scott, curl a barra.",
  },
  {
    name: "Rosca no Cabo",
    muscle_group: "Bíceps",
    secondary_muscles: ["Antebraço"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Polia baixa, curl com barra reta ou corda.",
  },
  {
    name: "Rosca Inclinada",
    muscle_group: "Bíceps",
    secondary_muscles: [],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Sentado em banco inclinado a 45°, curl os halteres.",
  },
  {
    name: "Rosca 21",
    muscle_group: "Bíceps",
    secondary_muscles: ["Antebraço"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "7 reps parciais baixas + 7 parciais altas + 7 completas.",
  },

  // ===== TRÍCEPS =====
  {
    name: "Tríceps Pulley (Corda)",
    muscle_group: "Tríceps",
    secondary_muscles: [],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Polia alta com corda, empurre para baixo estendendo os braços.",
  },
  {
    name: "Tríceps Pulley (Barra)",
    muscle_group: "Tríceps",
    secondary_muscles: [],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Polia alta com barra reta, empurre para baixo.",
  },
  {
    name: "Tríceps Francês com Haltere",
    muscle_group: "Tríceps",
    secondary_muscles: [],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Sentado ou em pé, haltere atrás da cabeça, estenda os braços para cima.",
  },
  {
    name: "Tríceps Testa com Barra",
    muscle_group: "Tríceps",
    secondary_muscles: [],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Deitado, desça a barra até a testa e estenda os braços.",
  },
  {
    name: "Mergulho no Banco",
    muscle_group: "Tríceps",
    secondary_muscles: ["Peito", "Ombros"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Mãos no banco atrás do corpo, desça e suba flexionando os braços.",
  },
  {
    name: "Mergulho nas Paralelas",
    muscle_group: "Tríceps",
    secondary_muscles: ["Peito", "Ombros"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Nas barras paralelas, desça até 90° e empurre para cima.",
  },
  {
    name: "Tríceps Coice",
    muscle_group: "Tríceps",
    secondary_muscles: [],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Inclinado, cotovelo fixo, estenda o braço para trás.",
  },
  {
    name: "Tríceps na Máquina",
    muscle_group: "Tríceps",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Sentado na máquina, empurre para baixo estendendo os braços.",
  },

  // ===== QUADRÍCEPS =====
  {
    name: "Agachamento Livre",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos", "Posterior"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Barra nos trapézios, agache até paralelo e suba.",
  },
  {
    name: "Agachamento Frontal",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos", "Abdômen"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Avançado",
    instructions: "Barra na frente dos ombros, agache mantendo o tronco ereto.",
  },
  {
    name: "Agachamento no Smith",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos"],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Agachamento guiado na máquina Smith.",
  },
  {
    name: "Leg Press 45°",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos", "Posterior"],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Pés na plataforma na largura dos ombros, empurre.",
  },
  {
    name: "Hack Squat",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos"],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Na máquina hack, agache e suba.",
  },
  {
    name: "Cadeira Extensora",
    muscle_group: "Quadríceps",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado, estenda as pernas até a extensão completa.",
  },
  {
    name: "Avanço com Halteres",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos", "Posterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Passo à frente, desça o joelho de trás até próximo ao chão.",
  },
  {
    name: "Búlgaro",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos", "Posterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Pé de trás elevado no banco, agache com a perna da frente.",
  },
  {
    name: "Agachamento Goblet",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Segure um haltere no peito, agache.",
  },
  {
    name: "Sissy Squat",
    muscle_group: "Quadríceps",
    secondary_muscles: [],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Avançado",
    instructions:
      "Em pé, incline o corpo para trás flexionando os joelhos, foco total no quadríceps.",
  },

  // ===== POSTERIOR =====
  {
    name: "Mesa Flexora",
    muscle_group: "Posterior",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Deitado, flexione as pernas trazendo o peso em direção aos glúteos.",
  },
  {
    name: "Cadeira Flexora",
    muscle_group: "Posterior",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado, flexione as pernas para baixo.",
  },
  {
    name: "Stiff com Barra",
    muscle_group: "Posterior",
    secondary_muscles: ["Glúteos", "Costas"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Pernas semi-estendidas, incline o tronco para frente descendo a barra.",
  },
  {
    name: "Stiff com Halteres",
    muscle_group: "Posterior",
    secondary_muscles: ["Glúteos", "Costas"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Mesmo movimento do stiff, com halteres.",
  },
  {
    name: "Stiff Unilateral",
    muscle_group: "Posterior",
    secondary_muscles: ["Glúteos"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Avançado",
    instructions:
      "Stiff em uma perna só, outra perna levanta atrás para equilíbrio.",
  },
  {
    name: "Nordic Curl",
    muscle_group: "Posterior",
    secondary_muscles: [],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Avançado",
    instructions:
      "Ajoelhado, desça o corpo controladamente usando a força dos posteriores.",
  },

  // ===== GLÚTEOS =====
  {
    name: "Hip Thrust com Barra",
    muscle_group: "Glúteos",
    secondary_muscles: ["Posterior"],
    equipment: "Barra",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Costas apoiadas no banco, barra no quadril, empurre o quadril para cima.",
  },
  {
    name: "Elevação Pélvica",
    muscle_group: "Glúteos",
    secondary_muscles: ["Posterior"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Deitado no chão, eleve o quadril contraindo os glúteos.",
  },
  {
    name: "Abdução de Quadril (Máquina)",
    muscle_group: "Glúteos",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Sentado na máquina abdutora, abra as pernas contra a resistência.",
  },
  {
    name: "Kickback no Cabo",
    muscle_group: "Glúteos",
    secondary_muscles: ["Posterior"],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Polia baixa no tornozelo, chute a perna para trás.",
  },
  {
    name: "Agachamento Sumô",
    muscle_group: "Glúteos",
    secondary_muscles: ["Quadríceps", "Posterior"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Pés afastados e apontando para fora, agache segurando haltere.",
  },
  {
    name: "Passada Lateral com Elástico",
    muscle_group: "Glúteos",
    secondary_muscles: [],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Mini band nos tornozelos, passos laterais mantendo tensão.",
  },

  // ===== PANTURRILHA =====
  {
    name: "Panturrilha em Pé (Máquina)",
    muscle_group: "Panturrilha",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Na máquina de panturrilha em pé, suba nas pontas dos pés.",
  },
  {
    name: "Panturrilha Sentado",
    muscle_group: "Panturrilha",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado na máquina, suba nas pontas dos pés.",
  },
  {
    name: "Panturrilha no Leg Press",
    muscle_group: "Panturrilha",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Pontas dos pés na plataforma do leg press, empurre estendendo os tornozelos.",
  },
  {
    name: "Panturrilha no Smith",
    muscle_group: "Panturrilha",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "No Smith, suba nas pontas dos pés com barra nos ombros.",
  },
  {
    name: "Panturrilha Unilateral",
    muscle_group: "Panturrilha",
    secondary_muscles: [],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Em um degrau, suba na ponta de um pé só.",
  },

  // ===== ABDÔMEN =====
  {
    name: "Abdominal Crunch",
    muscle_group: "Abdômen",
    secondary_muscles: [],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Deitado, flexione o tronco elevando os ombros do chão.",
  },
  {
    name: "Abdominal Infra",
    muscle_group: "Abdômen",
    secondary_muscles: [],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Deitado, eleve as pernas mantendo a lombar no chão.",
  },
  {
    name: "Prancha Frontal",
    muscle_group: "Abdômen",
    secondary_muscles: ["Ombros"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Apoiado nos antebraços e pontas dos pés, mantenha o corpo reto.",
  },
  {
    name: "Prancha Lateral",
    muscle_group: "Abdômen",
    secondary_muscles: ["Oblíquos"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Apoiado em um antebraço, corpo de lado, mantenha a posição.",
  },
  {
    name: "Russian Twist",
    muscle_group: "Abdômen",
    secondary_muscles: ["Oblíquos"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Sentado com tronco inclinado, gire o tronco de um lado para o outro.",
  },
  {
    name: "Elevação de Pernas na Barra",
    muscle_group: "Abdômen",
    secondary_muscles: ["Antebraço"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Avançado",
    instructions: "Pendurado na barra, eleve as pernas até a horizontal.",
  },
  {
    name: "Abdominal na Máquina",
    muscle_group: "Abdômen",
    secondary_muscles: [],
    equipment: "Máquina",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Sentado na máquina, flexione o tronco contra a resistência.",
  },
  {
    name: "Abdominal com Corda (Cabo)",
    muscle_group: "Abdômen",
    secondary_muscles: [],
    equipment: "Cabo",
    category: "Força",
    difficulty: "Intermediário",
    instructions:
      "Ajoelhado na polia alta com corda, flexione o tronco para baixo.",
  },
  {
    name: "Mountain Climber",
    muscle_group: "Abdômen",
    secondary_muscles: ["Quadríceps", "Ombros"],
    equipment: "Corpo",
    category: "Cardio",
    difficulty: "Iniciante",
    instructions:
      "Posição de prancha, alterne trazendo os joelhos ao peito rapidamente.",
  },
  {
    name: "Bicycle Crunch",
    muscle_group: "Abdômen",
    secondary_muscles: ["Oblíquos"],
    equipment: "Corpo",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Deitado, pedale no ar levando cotovelo ao joelho oposto.",
  },

  // ===== ANTEBRAÇO =====
  {
    name: "Rosca de Punho",
    muscle_group: "Antebraço",
    secondary_muscles: [],
    equipment: "Barra",
    category: "Força",
    difficulty: "Iniciante",
    instructions:
      "Antebraços apoiados, flexione os punhos para cima com a barra.",
  },
  {
    name: "Rosca de Punho Invertida",
    muscle_group: "Antebraço",
    secondary_muscles: [],
    equipment: "Barra",
    category: "Força",
    difficulty: "Iniciante",
    instructions: "Antebraços apoiados com pegada pronada, flexione os punhos.",
  },
  {
    name: "Farmer's Walk",
    muscle_group: "Antebraço",
    secondary_muscles: ["Ombros", "Abdômen"],
    equipment: "Haltere",
    category: "Força",
    difficulty: "Intermediário",
    instructions: "Segure halteres pesados e caminhe mantendo postura ereta.",
  },

  // ===== CARDIO =====
  {
    name: "Esteira (Corrida)",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Posterior", "Panturrilha", "Glúteos"],
    equipment: "Máquina",
    category: "Cardio",
    difficulty: "Iniciante",
    instructions: "Corrida contínua na esteira no ritmo desejado.",
  },
  {
    name: "Bicicleta Ergométrica",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Posterior", "Panturrilha"],
    equipment: "Máquina",
    category: "Cardio",
    difficulty: "Iniciante",
    instructions: "Pedale no ritmo desejado ajustando a resistência.",
  },
  {
    name: "Elíptico",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Glúteos", "Costas"],
    equipment: "Máquina",
    category: "Cardio",
    difficulty: "Iniciante",
    instructions: "Movimento elíptico contínuo com braços e pernas.",
  },
  {
    name: "Pular Corda",
    muscle_group: "Panturrilha",
    secondary_muscles: ["Quadríceps", "Ombros"],
    equipment: "Corpo",
    category: "Cardio",
    difficulty: "Intermediário",
    instructions:
      "Salte passando a corda por baixo dos pés em ritmo constante.",
  },
  {
    name: "Burpee",
    muscle_group: "Quadríceps",
    secondary_muscles: ["Peito", "Ombros", "Abdômen"],
    equipment: "Corpo",
    category: "Cardio",
    difficulty: "Intermediário",
    instructions:
      "Agache, apoie as mãos, salte os pés para trás, flexão, volte e salte.",
  },

  // ===== ALONGAMENTO =====
  {
    name: "Alongamento de Peito na Parede",
    muscle_group: "Peito",
    secondary_muscles: ["Ombros"],
    equipment: "Nenhum",
    category: "Alongamento",
    difficulty: "Iniciante",
    instructions: "Braço estendido na parede, gire o corpo para o lado oposto.",
  },
  {
    name: "Alongamento de Posterior (Toque nos Pés)",
    muscle_group: "Posterior",
    secondary_muscles: ["Costas"],
    equipment: "Nenhum",
    category: "Alongamento",
    difficulty: "Iniciante",
    instructions: "Em pé ou sentado, incline o tronco tentando tocar os pés.",
  },
  {
    name: "Alongamento de Quadríceps em Pé",
    muscle_group: "Quadríceps",
    secondary_muscles: [],
    equipment: "Nenhum",
    category: "Alongamento",
    difficulty: "Iniciante",
    instructions: "Em pé, puxe o pé em direção ao glúteo.",
  },
  {
    name: "Alongamento de Ombros (Braço Cruzado)",
    muscle_group: "Ombros",
    secondary_muscles: [],
    equipment: "Nenhum",
    category: "Alongamento",
    difficulty: "Iniciante",
    instructions: "Puxe o braço estendido cruzando o peito com a outra mão.",
  },
];

// English name/instructions per Portuguese name: [name_en, instructions_en] (also used by the
// 20261129200000_exercises_english migration).
const curatedEn: Record<string, [string, string]> = JSON.parse(
  readFileSync(
    join(here, "../tools/import-free-exercise-db/curated.en.json"),
    "utf8",
  ),
);

async function main() {
  console.log("Limpando exercises públicos existentes...");
  const { error: delError } = await supabase
    .from("exercises")
    .delete()
    .eq("is_custom", false);
  if (delError) throw delError;

  console.log(`Inserindo ${exercises.length} exercícios...`);
  const { error: insError } = await supabase.from("exercises").insert(
    exercises.map((e) => ({
      ...e,
      is_custom: false,
      name_en: curatedEn[e.name]?.[0] ?? null,
      instructions_en: curatedEn[e.name]?.[1] ?? null,
    })),
  );
  if (insError) throw insError;

  const { count } = await supabase
    .from("exercises")
    .select("*", { count: "exact", head: true });

  console.log(`✓ Seed completo. Total de exercises no banco: ${count}`);
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error(e);
    process.exit(1);
  });
