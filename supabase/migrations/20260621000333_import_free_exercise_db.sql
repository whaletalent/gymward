-- Gerado de free-exercise-db (Unlicense). 873 exercícios, PT, imagens placeholder.
insert into public.exercises
  (name, muscle_group, secondary_muscles, equipment, category, difficulty,
   instructions, tips, image_url, is_custom, source, external_id)
select v.name, v.muscle_group, v.secondary_muscles, v.equipment, v.category, v.difficulty,
       v.instructions, v.tips, v.image_url, v.is_custom, v.source, v.external_id
from (values
  ('Abdominal ¾', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite no chão e prenda os pés. As pernas devem estar flexionadas nos joelhos.
Coloque as mãos atrás ou ao lado da cabeça. Comece com as costas no chão. Esta é a posição inicial.
Contraia o quadril e a coluna para elevar o tronco em direção aos joelhos.
No topo da contração, o tronco deve estar perpendicular ao chão. Inverta o movimento, descendo apenas ¾ do caminho.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', '3_4_Sit-Up'),
  ('Alongamento de Isquiotibiais 90/90', 'Posterior', ARRAY['Panturrilha']::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Deite de costas com uma perna estendida reta.
Com a outra perna, flexione o quadril e o joelho a 90 graus. Você pode apoiar a perna com as mãos se necessário. Esta é a posição inicial.
Estenda a perna reta para cima, fazendo uma breve pausa no topo. Retorne a perna à posição inicial.
Repita de 10 a 20 repetições e troque para a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', '90_90_Hamstring'),
  ('Abdominal na Máquina', 'Abdômen', ARRAY[]::text[], 'Máquina', 'Força', 'Intermediário', 'Selecione uma carga leve e sente-se na máquina de abdominal, posicionando os pés sob os apoios e segurando as alças superiores. Os braços devem estar dobrados a 90 graus, com os tríceps apoiados nas almofadas. Esta é a posição inicial.
Ao mesmo tempo, eleve as pernas enquanto contrai o tronco superior. Expire ao realizar o movimento. Dica: Use um movimento lento e controlado. Concentre-se em usar o abdômen para mover a carga enquanto mantém pernas e pés relaxados.
Após uma breve pausa, retorne lentamente à posição inicial enquanto inspira.
Repita o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Ab_Crunch_Machine'),
  ('Roda de Abdominal', 'Abdômen', ARRAY['Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Segure a roda de abdominal com as duas mãos e ajoelhe-se no chão.
Posicione a roda à sua frente, de modo que você fique apoiado nas mãos e nos joelhos (como na posição de flexão ajoelhada). Esta é a posição inicial.
Role a roda lentamente para a frente, alongando o corpo até ficar reto. Dica: Vá o mais longe possível sem encostar o corpo no chão. Inspire durante esta fase do movimento.
Após uma pausa na posição alongada, puxe-se de volta à posição inicial enquanto expira. Dica: Vá devagar e mantenha o abdômen contraído o tempo todo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Ab_Roller'),
  ('Adutores no Rolo de Espuma', 'Quadríceps', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Deite de bruços com uma perna sobre o rolo de espuma.
Gire a perna de modo que o rolo fique em contato com a parte interna da coxa. Transfira o máximo de peso possível para o rolo.
Relaxe os músculos da parte interna da coxa e role sobre o rolo entre o quadril e o joelho, mantendo os pontos de tensão por 10 a 30 segundos. Repita com a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Adductor'),
  ('Adutores/Virilha (Assistido)', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Deite de costas com as pernas elevadas em direção ao teto.
Peça a um parceiro para segurar seus pés ou tornozelos. Abra as pernas o máximo possível. Esta é a posição inicial.
Tente fechar as pernas por 10 segundos ou mais enquanto seu parceiro impede o movimento.
Agora relaxe os músculos das pernas enquanto seu parceiro empurra os pés para os lados, alongando o máximo que for confortável para você. Certifique-se de avisar ao parceiro quando o alongamento for suficiente para evitar estiramento excessivo ou lesão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Adductor_Groin'),
  ('Windmill Avançado com Kettlebell', 'Abdômen', ARRAY['Glúteos','Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Faça o clean and press do kettlebell acima da cabeça com um braço.
Mantendo o kettlebell travado acima o tempo todo, empurre o glúteo para o lado do braço estendido. Mantenha o braço livre atrás das costas e gire os pés a 45 graus em relação ao braço com o kettlebell.
Desça o máximo possível.
Faça uma pausa por um segundo e inverta o movimento de volta à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Advanced_Kettlebell_Windmill'),
  ('Bicicleta no Chão', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de costas no chão com a lombar pressionada contra o chão. Coloque as mãos ao lado da cabeça, sem forçar o pescoço. Eleve os ombros até a posição de abdominal.
Leve os joelhos até ficarem perpendiculares ao chão, com as pernas inferiores paralelas ao chão. Esta é a posição inicial.
Simultaneamente, execute um movimento de pedalada lenta — chutando para a frente com a perna direita enquanto traz o joelho esquerdo para dentro. Aproxime o cotovelo direito do joelho esquerdo contraindo o tronco lateralmente, expirando ao fazer isso.
Volte à posição inicial enquanto inspira.
Contraia para o lado oposto enquanto alterna as pernas, aproximando o cotovelo esquerdo do joelho direito e expirando.
Continue alternando desta forma até completar todas as repetições recomendadas para cada lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Air_Bike'),
  ('Alongamento de Quadríceps a Quatro Apoios', 'Quadríceps', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Intermediário', 'Comece apoiado nas mãos e nos joelhos, depois levante uma perna do chão e segure o pé com a mão.
Use a mão para segurar o pé ou o tornozelo, mantendo o joelho totalmente flexionado, alongando o quadríceps e os flexores do quadril.
Concentre-se em estender o quadril, empurrando-o em direção ao chão. Mantenha por 10 a 20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'All_Fours_Quad_Stretch'),
  ('Rosca Martelo Alternada', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto e um halter em cada mão ao longo do corpo. Os cotovelos devem estar próximos ao tronco.
As palmas das mãos devem estar voltadas para o tronco. Esta é a posição inicial.
Mantendo o braço superior estático, curl o halter direito para cima contraindo o bíceps enquanto expira. Continue até que o bíceps esteja totalmente contraído e o halter esteja ao nível do ombro. Mantenha a posição contraída por um segundo apertando o bíceps. Dica: Apenas os antebraços devem se mover.
Lentamente retorne o halter à posição inicial enquanto inspira.
Repita o movimento com a mão esquerda. Isso equivale a uma repetição.
Continue alternando desta forma pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternate_Hammer_Curl'),
  ('Toque Alternado no Calcanhar', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite no chão com os joelhos flexionados e os pés no chão, afastados cerca de 45 a 60 cm. Os braços devem estar estendidos ao lado do corpo. Esta é a posição inicial.
Contraia o tronco para a frente e para cima cerca de 8 a 10 cm para o lado direito e toque o calcanhar direito, mantendo a contração por um segundo. Expire durante este movimento.
Volte lentamente à posição inicial enquanto inspira.
Contraia o tronco para a frente e para cima cerca de 8 a 10 cm para o lado esquerdo e toque o calcanhar esquerdo, mantendo a contração por um segundo. Expire durante este movimento e retorne à posição inicial enquanto inspira. Tocar ambos os calcanhares equivale a 1 repetição.
Continue alternando os lados desta forma até completar todas as repetições prescritas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternate_Heel_Touchers'),
  ('Rosca com Halter Alternada no Banco Inclinado', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco inclinado com um halter em cada mão ao longo do corpo. Dica: Mantenha os cotovelos próximos ao tronco. Esta é a posição inicial.
Mantendo o braço superior estático, execute a rosca com o halter direito contraindo o bíceps enquanto expira. Ao fazer isso, gire a mão para que a palma fique voltada para cima. Continue até que o bíceps esteja totalmente contraído e o halter esteja ao nível do ombro. Mantenha a posição contraída por um segundo apertando o bíceps. Dica: Apenas os antebraços devem se mover.
Lentamente retorne o halter à posição inicial enquanto inspira.
Repita o movimento com a mão esquerda. Isso equivale a uma repetição.
Continue alternando desta forma pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternate_Incline_Dumbbell_Curl'),
  ('Salto Diagonal com Pernas Alternadas', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Assuma uma posição confortável com um pé ligeiramente à frente do outro.
Comece impulsionando com a perna da frente, levando o joelho oposto para frente e o mais alto possível antes de aterrissar. Tente cobrir a maior distância lateral possível a cada salto.
Pode ajudar usar uma linha no chão para medir a distância de um lado para o outro.
Repita a sequência com a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternate_Leg_Diagonal_Bound'),
  ('Desenvolvimento Alternado na Polia', 'Ombros', ARRAY['Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione as polias na parte inferior da torre e selecione uma carga adequada.
Segure os cabos e mantenha-os na altura dos ombros, com as palmas voltadas para a frente. Esta é a posição inicial.
Mantendo a cabeça e o peito elevados, estenda o cotovelo para pressionar um dos lados diretamente acima da cabeça.
Após uma pausa no topo, retorne à posição inicial e repita no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Cable_Shoulder_Press'),
  ('Elevação de Deltoides Alternada', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Em pé, segure um par de halteres ao lado do corpo.
Mantendo os cotovelos levemente flexionados, eleve os halteres diretamente à sua frente até a altura dos ombros, evitando qualquer balanço ou compensação.
Retorne os halteres ao lado do corpo.
Na próxima repetição, eleve os halteres lateralmente, levantando-os para os lados até aproximadamente a altura dos ombros.
Retorne os halteres à posição inicial e continue alternando entre elevação frontal e lateral.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Deltoid_Raise'),
  ('Supino Alternado no Chão com Kettlebell', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Iniciante', 'Deite no chão com dois kettlebells ao lado dos ombros.
Posicione um no peito e depois o outro, segurando os cabos com as palmas voltadas para a frente.
Estenda ambos os braços para segurar os kettlebells acima do peito. Baixe um kettlebell, trazendo-o até o peito e girando o pulso na direção do kettlebell que ficou estendido.
Eleve o kettlebell e repita no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Floor_Press'),
  ('Clean Alternado Suspenso com Kettlebell', 'Posterior', ARRAY['Bíceps','Panturrilha','Antebraço','Glúteos','Costas']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione dois kettlebells entre os pés. Para assumir a posição inicial, empurre o glúteo para trás e olhe para a frente.
Faça o clean de um kettlebell até o ombro e segure o outro em posição suspensa. Execute o clean estendendo pernas e quadril enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso.
Baixe o kettlebell que estava no ombro para a posição suspensa e faça o clean do kettlebell alternado. Repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Hang_Clean'),
  ('Desenvolvimento Alternado com Kettlebell', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Faça o clean de dois kettlebells até os ombros. Execute o clean estendendo pernas e quadril enquanto puxa os kettlebells em direção aos ombros. Gire os pulsos ao fazer isso.
Pressione um diretamente acima da cabeça estendendo o cotovelo e girando a palma para a frente, enquanto mantém o outro kettlebell estático.
Baixe o kettlebell que foi pressionado à posição inicial e imediatamente pressione com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Kettlebell_Press'),
  ('Remada Alternada com Kettlebell', 'Costas', ARRAY['Bíceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione dois kettlebells à frente dos pés. Flexione levemente os joelhos e empurre o glúteo para trás o máximo possível. Ao abaixar para assumir a posição inicial, segure os kettlebells pelas alças.
Puxe um kettlebell do chão enquanto segura o outro. Retraia a escápula do lado ativo enquanto flexiona o cotovelo, puxando o kettlebell em direção ao abdômen ou à costela.
Baixe o kettlebell do braço ativo e repita com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Kettlebell_Row'),
  ('Remada Renegade Alternada', 'Costas', ARRAY['Abdômen','Bíceps','Peito','Tríceps']::text[], 'Kettlebell', 'Força', 'Avançado', 'Posicione dois kettlebells no chão com afastamento aproximado da largura dos ombros. Fique na ponta dos pés apoiando as mãos nas alças dos kettlebells, como na posição de flexão, com o corpo reto e estendido. Pode ser necessário afastar mais os pés para maior estabilidade.
Empurre um kettlebell contra o chão e faça a remada com o outro, retraindo a escápula do lado ativo enquanto flexiona o cotovelo, puxando-o para o lado.
Baixe o kettlebell ao chão e inicie com o kettlebell da mão oposta. Repita por várias repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Alternating_Renegade_Row'),
  ('Círculos com o Tornozelo', 'Panturrilha', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Use um objeto firme, como um rack de agachamento, para se apoiar.
Levante a perna direita no ar (cerca de 5 cm do chão) e faça um movimento circular com o dedão do pé. Imagine que está desenhando um grande círculo com ele. Dica: Um círculo equivale a 1 repetição. Respire normalmente durante o movimento.
Quando terminar com o pé direito, repita com a perna esquerda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Ankle_Circles'),
  ('Tornozelo no Joelho', 'Glúteos', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deitado de costas, flexione os joelhos e mantenha os pés no chão.
Apoie o tornozelo de um pé sobre o joelho oposto.
Segure a coxa ou o joelho da perna de baixo e puxe ambas as pernas em direção ao peito. Relaxe o pescoço e os ombros. Mantenha por 10 a 20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Ankle_On_The_Knee'),
  ('Tibial Anterior — Automassagem (SMR)', 'Panturrilha', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Sente-se no chão com as pernas flexionadas e os pés no chão.
Com um rolo muscular ou rolo de massagem, aplique pressão nos músculos na parte externa da canela. Trabalhe da abaixo do joelho até acima do tornozelo, fazendo pausas nos pontos de tensão por 10 a 30 segundos. Repita na outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Anterior_Tibialis-SMR'),
  ('Press Anti-Gravidade', 'Ombros', ARRAY['Costas','Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Posicione uma barra no chão atrás da cabeceira de um banco inclinado.
Deite no banco de bruços. Com pegada pronada, pegue a barra do chão. Flexione os cotovelos, realizando uma rosca inversa para trazer a barra próximo ao peito. Esta é a posição inicial.
Para começar, pressione a barra para a frente da cabeça estendendo os cotovelos. Mantenha os braços paralelos ao chão durante todo o movimento.
Retorne à posição inicial e repita para completar a série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Anti-Gravity_Press'),
  ('Círculos com os Braços', 'Ombros', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé e estenda os braços retos para os lados. Os braços devem estar paralelos ao chão e perpendiculares (90 graus) ao tronco. Esta é a posição inicial.
Comece a fazer círculos de cerca de 30 cm de diâmetro com cada braço estendido. Respire normalmente durante o movimento.
Continue o movimento circular dos braços estendidos por cerca de dez segundos. Depois inverta o movimento, girando na direção oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Arm_Circles'),
  ('Desenvolvimento Arnold com Halter', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Sente-se em um banco com encosto e segure dois halteres na frente do corpo, na altura do peito superior, com as palmas voltadas para você e os cotovelos flexionados. Dica: Os braços devem estar próximos ao tronco. A posição inicial deve parecer com a fase contraída de uma rosca com halter.
Para executar o movimento, eleve os halteres enquanto gira as palmas das mãos até ficarem voltadas para a frente.
Continue elevando os halteres até que os braços estejam completamente estendidos acima de você. Expire durante esta fase do movimento.
Após uma breve pausa no topo, comece a baixar os halteres à posição inicial girando as palmas em direção ao seu corpo. Dica: O braço esquerdo girará no sentido anti-horário enquanto o direito girará no sentido horário. Inspire durante esta fase do movimento.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Arnold_Dumbbell_Press'),
  ('Crucifixo Circular (Around the World)', 'Peito', ARRAY['Ombros']::text[], 'Haltere', 'Força', 'Intermediário', 'Deite em um banco reto segurando um halter em cada mão com as palmas voltadas para cima. Dica: Os braços devem estar paralelos ao chão e próximos às coxas. Para evitar lesões, mantenha os cotovelos levemente flexionados. Esta é a posição inicial.
Mova os halteres desenhando um semicírculo, deslocando-os da posição inicial até acima da cabeça. Mantenha os braços paralelos ao chão o tempo todo. Inspire durante esta fase do movimento.
Inverta o movimento para retornar os halteres à posição inicial enquanto expira.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Around_The_Worlds'),
  ('Treino de Atlas Stone', 'Costas', ARRAY['Bíceps','Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Este aparelho é eficaz para desenvolver a força do Atlas Stone para quem não tem acesso às pedras, geralmente feito com extremidades de barra ou tubos pesados.
Comece carregando o peso desejado na barra. Fique sobre o peso com as pernas abertas, envolva os braços ao redor do implemento e flexione os quadris.
Comece puxando o peso para cima além dos joelhos, estendendo os quadris. Quando o peso ultrapassar os joelhos, apoie-o nas coxas sentando para trás e abrace-o firmemente contra o peito.
Finalize o movimento estendendo quadris e joelhos para elevar o peso o máximo possível. O peso pode ser retornado ao colo ou ao chão para repetições consecutivas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Atlas_Stone_Trainer'),
  ('Atlas Stones', 'Costas', ARRAY['Abdômen','Quadríceps','Bíceps','Panturrilha','Antebraço','Glúteos','Posterior']::text[], 'Outro', 'Força', 'Avançado', 'Comece com a pedra Atlas entre os pés. Flexione os quadris para envolver os braços verticalmente ao redor da pedra, tentando colocar os dedos embaixo dela. Muitas pedras têm uma pequena parte plana na base, o que facilita a pegada.
Puxando a pedra contra o tronco, empurre com a parte traseira dos pés para arrancar a pedra do chão.
Quando a pedra passar dos joelhos, apoie-a no colo sentando para trás e colocando-a sobre as coxas.
Abaixe bem, levando a pedra o mais alto possível no peito enquanto muda a pegada para alcançar por cima da pedra. Levante-se, impulsionando os quadris. Aproxime-se da plataforma de carga e incline para trás, estendendo os quadris para elevar a pedra o máximo possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Atlas_Stones'),
  ('Levantamento Terra com Eixo (Axle)', 'Costas', ARRAY['Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Aproxime-se da barra de modo que fique centralizada sobre os pés. Os pés devem estar afastados na largura do quadril. Flexione o quadril para segurar a barra na largura dos ombros, permitindo que as escápulas se protraiam. Normalmente, use a pegada mista (uma mão supinada e outra pronada).
Com os pés e a pegada posicionados, respire fundo, abaixe o quadril e flexione os joelhos até que as canelas toquem a barra. Mantenha o olhar para a frente, o peito elevado e as costas arqueadas, e comece a empurrar com os calcanhares para mover o peso para cima.
Após a barra passar dos joelhos, puxe a barra de volta com força, retraindo as escápulas enquanto empurra o quadril em direção à barra.
Baixe a barra flexionando o quadril e guiando-a até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Axle_Deadlift'),
  ('Crucifixo Posterior com Elástico', 'Ombros', ARRAY['Costas','Tríceps']::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda um elástico em torno de um suporte fixo, como um rack de agachamento.
Segure o elástico pelas alças e recue até que haja tensão no elástico.
Estenda e eleve os braços retos à sua frente. Dica: Os braços devem estar retos e paralelos ao chão, perpendiculares ao tronco. Os pés devem estar bem apoiados no chão, afastados na largura dos ombros. Esta é a posição inicial.
Ao expirar, abra os braços para os lados e para trás. Mantenha os braços estendidos e paralelos ao chão. Continue até que os braços estejam estendidos ao seu lado.
Após uma pausa, retorne à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Back_Flyes_-_With_Bands'),
  ('Arrasto para Trás (Trenó)', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Costas']::text[], 'Outro', 'Força', 'Iniciante', 'Carregue um trenó com o peso desejado, prendendo uma corda ou correias ao trenó para segurar.
Inicie o exercício movendo-se para trás por uma distância determinada. Incline o corpo para trás, estenda as pernas em passos curtos para se mover o mais rápido possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Backward_Drag'),
  ('Arremesso de Medicine Ball para Trás', 'Ombros', ARRAY[]::text[], 'Bola', 'Cardio', 'Iniciante', 'Este exercício é melhor realizado com um parceiro. Se não houver parceiro, a bola pode ser arremessada e recuperada ou arremessada contra uma parede.
Fique de pé a alguns metros à frente do seu parceiro, ambos voltados para a mesma direção. Comece segurando a bola entre as pernas.
Agache e então inverta a direção com força, chegando à extensão completa e arremessando a bola acima da cabeça para o parceiro.
Seu parceiro pode rolar a bola de volta para você. Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Backward_Medicine_Ball_Throw'),
  ('Prancha de Equilíbrio', 'Panturrilha', ARRAY['Posterior','Quadríceps']::text[], 'Outro', 'Força', 'Iniciante', 'Posicione a prancha de equilíbrio à sua frente.
Suba nela e tente se equilibrar.
Mantenha o equilíbrio pelo tempo desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Balance_Board'),
  ('Mesa Flexora na Bola de Estabilidade', 'Posterior', ARRAY['Panturrilha','Glúteos']::text[], 'Bola', 'Força', 'Iniciante', 'Deite de costas no chão com os pés apoiados sobre a bola.
Posicione a bola de modo que, com as pernas estendidas, os tornozelos fiquem sobre ela. Esta é a posição inicial.
Eleve o quadril do chão, mantendo o peso sobre as escápulas e os pés.
Flexione os joelhos, puxando a bola o mais próximo possível de você, contraindo os isquiotibiais.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Ball_Leg_Curl'),
  ('Barra Fixa Assistida com Elástico', 'Costas', ARRAY['Abdômen','Antebraço']::text[], 'Outro', 'Força', 'Iniciante', 'Prenda o elástico ao centro da barra fixa. Você pode usar diferentes elásticos para diferentes níveis de assistência.
Puxe a extremidade do elástico para baixo e coloque um joelho dobrado no laço, garantindo que não vai escapar. Posicione as mãos na barra com pegada média a aberta. Esta é a posição inicial.
Puxe-se para cima contraindo o dorsal enquanto flexiona os cotovelos. Os cotovelos devem ser direcionados para os lados. Puxe para a frente, tentando passar o queixo acima da barra. Evite balanços ou movimentos bruscos.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Band_Assisted_Pull-Up'),
  ('Good Morning com Elástico', 'Posterior', ARRAY['Glúteos','Costas']::text[], 'Elástico', 'Força', 'Iniciante', 'Use um elástico de 41 polegadas, pise em uma das extremidades com os pés levemente afastados. Flexione o quadril para encaixar a outra extremidade do elástico atrás do pescoço. Esta é a posição inicial.
Mantendo as pernas retas, estenda o quadril para retornar a uma posição quase vertical.
Certifique-se de não arredondar as costas ao descer de volta à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Band_Good_Morning'),
  ('Good Morning com Elástico (Puxada)', 'Posterior', ARRAY['Glúteos','Costas']::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda o elástico em torno de um suporte. De pé a uma curta distância, encaixe a outra extremidade no pescoço. As mãos podem ajudar a manter o elástico no lugar.
Comece flexionando o quadril, empurrando o glúteo para trás o máximo possível. Mantenha as costas retas e incline-se para frente até aproximadamente 90 graus. Os joelhos devem estar apenas levemente flexionados.
Retorne à posição inicial impulsionando o quadril para frente até ficar em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Band_Good_Morning_Pull_Through'),
  ('Adução de Quadril com Elástico', 'Quadríceps', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda um elástico em torno de um suporte fixo ou outro objeto.
Fique com o lado esquerdo voltado para o suporte e passe o pé direito pelo elástico, posicionando-o ao redor do tornozelo.
Fique em pé e segure no suporte se necessário. Esta é a posição inicial.
Mantendo o joelho reto, eleve a perna direita para o lado o máximo possível.
Retorne à posição inicial e repita pelo número de repetições desejado.
Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Band_Hip_Adductions'),
  ('Abertura de Elástico (Band Pull Apart)', 'Ombros', ARRAY['Costas']::text[], 'Elástico', 'Força', 'Iniciante', 'Comece com os braços estendidos à sua frente, segurando o elástico com as duas mãos.
Inicie o movimento realizando um crucifixo invertido, abrindo as mãos lateralmente para os lados.
Mantenha os cotovelos estendidos durante o movimento, trazendo o elástico até o peito. Certifique-se de manter os ombros para trás durante o exercício.
Faça uma pausa ao final do movimento e retorne à posição inicial de forma controlada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Band_Pull_Apart'),
  ('Extensão de Tríceps com Elástico (Skull Crusher)', 'Tríceps', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda o elástico na base do rack ou no banco. Deite no banco de forma que o elástico fique alinhado com sua cabeça.
Segure o elástico e levante os cotovelos de modo que o braço fique perpendicular ao chão. Com o cotovelo flexionado, o elástico deve ficar acima da sua cabeça. Essa é a posição inicial.
Estenda os cotovelos para abrir completamente os braços, mantendo os braços no lugar. Faça uma pausa no topo do movimento e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Band_Skull_Crusher'),
  ('Abdominal Roda com Barra', 'Abdômen', ARRAY['Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Para este exercício, assuma uma posição de flexão, mas em vez de apoiar as mãos no chão, segure uma barra olímpica (com 2–5 kg em cada lado). Essa é a posição inicial.
Mantendo uma leve curvatura nas costas, eleve os quadris e role a barra em direção aos pés enquanto expira. Dica: durante o movimento os glúteos sobem, o abdômen deve ficar contraído e a postura das costas deve ser mantida o tempo todo. Os braços devem permanecer perpendiculares ao chão durante o movimento. Se não mantiver, trabalhará mais ombros e costas do que o abdômen.
Após uma contração de um segundo no topo, comece a rolar a barra de volta à posição inicial lentamente enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Ab_Rollout'),
  ('Abdominal Roda com Barra (Ajoelhado)', 'Abdômen', ARRAY['Costas','Ombros']::text[], 'Barra', 'Força', 'Avançado', 'Segure uma barra olímpica com 2–5 kg em cada lado e ajoelhe-se no chão.
Posicione a barra no chão à sua frente de modo que fique de quatro (como em uma flexão ajoelhada). Essa é a posição inicial.
Role a barra lentamente para frente, estendendo o corpo em linha reta. Dica: desça o máximo possível sem tocar o chão com o corpo. Inspire durante essa fase do movimento.
Após uma breve pausa na posição estendida, puxe-se de volta à posição inicial expirando. Dica: vá devagar e mantenha o abdômen contraído o tempo todo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Ab_Rollout_-_On_Knees'),
  ('Supino Reto com Barra - Pegada Média', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Deite-se no banco reto. Com uma pegada média (que cria um ângulo de 90 graus no meio do movimento entre o antebraço e o braço), retire a barra do suporte e segure-a acima de você com os braços estendidos. Essa é a posição inicial.
A partir da posição inicial, inspire e desça a barra lentamente até tocar o meio do peitoral.
Após uma breve pausa, empurre a barra de volta à posição inicial enquanto expira. Concentre-se em empurrar com os peitorais. Trave os braços e contraia o peitoral na posição de pico, segure por um segundo e comece a descer lentamente novamente. Dica: idealmente, a descida deve levar o dobro do tempo da subida.
Repita o movimento pelo número de repetições indicado.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Bench_Press_-_Medium_Grip'),
  ('Rosca Direta com Barra', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando uma barra na largura dos ombros. As palmas das mãos devem estar viradas para frente e os cotovelos próximos ao tronco. Essa é a posição inicial.
Mantendo os braços estacionários, curl os pesos para cima contraindo o bíceps enquanto expira. Dica: apenas os antebraços devem se mover.
Continue o movimento até o bíceps estar totalmente contraído e a barra na altura dos ombros. Segure a posição contraída por um segundo e aperte bem o bíceps.
Comece a retornar a barra à posição inicial lentamente enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Curl'),
  ('Rosca Direta com Barra no Banco Inclinado', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Deite-se contra um banco inclinado, com os braços segurando a barra pendurados na horizontal. Essa é a posição inicial.
Mantendo os braços superiores estacionários, execute a rosca subindo o peso o mais alto que conseguir enquanto contrai o bíceps. Expire durante essa fase. Dica: apenas os antebraços devem se mover. Não balance os braços.
Após uma contração de um segundo, retorne lentamente à posição inicial enquanto inspira. Dica: certifique-se de descer completamente.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Curls_Lying_Against_An_Incline'),
  ('Levantamento Terra com Barra', 'Costas', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione-se em frente a uma barra carregada.
Mantendo as costas o mais retas possível, dobre os joelhos, incline o tronco para frente e segure a barra com pegada pronada na largura dos ombros. Essa será a posição inicial. Dica: se for difícil segurar a barra com essa pegada, use a pegada alternada ou faixas de pulso.
Segurando a barra, inicie o levantamento empurrando com as pernas enquanto simultaneamente ergue o tronco à posição vertical ao expirar. Na posição vertical, abra o peito e contraia as costas aproximando as escápulas. Pense na postura de um soldado em posição de sentido.
Retorne à posição inicial dobrando os joelhos e inclinando o tronco para frente na cintura, mantendo as costas retas. Quando os anilhos tocarem o chão, você está de volta à posição inicial, pronto para a próxima repetição.
Execute o número de repetições indicado no programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Deadlift'),
  ('Agachamento Completo com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício é realizado de preferência dentro de um rack de agachamento por questões de segurança. Comece ajustando a barra no rack um pouco acima da altura dos ombros. Com a altura certa e a barra carregada, passe por baixo da barra e coloque a parte de trás dos ombros (ligeiramente abaixo do pescoço) sobre ela.
Segure a barra com ambos os braços de cada lado e retire-a do suporte empurrando com as pernas e ao mesmo tempo endireitando o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros com os pés levemente voltados para fora. Mantenha a cabeça erguida o tempo todo e as costas retas. Essa é a posição inicial.
Comece a descer lentamente dobrando os joelhos e empurrando os quadris para trás, mantendo a postura ereta e a cabeça erguida. Desça até que as coxas estejam sobre as panturrilhas. Inspire durante essa fase.
Comece a subir a barra expirando, empurrando o chão com o calcanhar ou o meio do pé enquanto estende as pernas e os quadris para retornar à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Full_Squat'),
  ('Elevação de Quadril com Barra (Glute Bridge)', 'Glúteos', ARRAY['Panturrilha','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Sente-se no chão com uma barra carregada sobre as pernas. Usar uma barra mais grossa ou um protetor de espuma pode reduzir bastante o desconforto. Role a barra até que fique diretamente sobre os quadris e deite-se no chão.
Inicie o movimento impulsionando com os calcanhares, elevando os quadris verticalmente por baixo da barra. Seu peso deve ser apoiado pela parte superior das costas e pelos calcanhares.
Estenda o máximo possível e, em seguida, inverta o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Glute_Bridge'),
  ('Supino Guilhotina com Barra', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Com uma pegada média (que cria um ângulo de 90 graus no meio do movimento entre o antebraço e o braço), retire a barra do suporte e segure-a acima do pescoço com os braços estendidos. Essa é a posição inicial.
Ao inspirar, desça a barra lentamente até aproximadamente 2,5 cm do pescoço.
Após uma pausa de um segundo, leve a barra de volta à posição inicial expirando e empurrando com os peitorais. Trave os braços e contraia o peitoral na posição de pico, segure por um segundo e comece a descer lentamente novamente. A descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições indicado.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Guillotine_Bench_Press'),
  ('Hack Squat com Barra', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Fique em pé ereto segurando uma barra atrás do corpo com os braços estendidos e os pés na largura dos ombros. Dica: a pegada na largura dos ombros é a melhor, com as palmas voltadas para trás. Você pode usar faixas de pulso para melhorar a pegada. Essa é a posição inicial.
Mantendo a cabeça e o olhar para cima e as costas retas, agache até que as coxas estejam paralelas ao chão. Inspire ao descer lentamente.
Empurrando principalmente com o calcanhar e contraindo as coxas, suba enquanto expira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Hack_Squat'),
  ('Elevação de Quadril com Barra (Hip Thrust)', 'Glúteos', ARRAY['Panturrilha','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Sente-se no chão com um banco diretamente atrás de você e uma barra carregada sobre as pernas. Usar uma barra mais grossa ou um protetor de espuma pode reduzir bastante o desconforto.
Role a barra até que fique diretamente sobre os quadris e recline as costas contra o banco de forma que as escápulas fiquem próximas ao topo do banco.
Inicie o movimento impulsionando com os pés, elevando os quadris verticalmente por baixo da barra. Seu peso deve ser apoiado pelas escápulas e pelos pés. Estenda o máximo possível e, em seguida, inverta o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Hip_Thrust'),
  ('Supino Inclinado com Barra - Pegada Média', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Deite-se no banco inclinado. Com uma pegada média (que cria um ângulo de 90 graus no meio do movimento entre o antebraço e o braço), retire a barra do suporte e segure-a acima de você com os braços estendidos. Essa é a posição inicial.
Ao inspirar, desça lentamente até sentir a barra na parte superior do peitoral.
Após uma pausa de um segundo, leve a barra de volta à posição inicial expirando e empurrando com os peitorais. Trave os braços na posição de pico, contraia o peitoral, segure por um segundo e comece a descer lentamente novamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições indicado.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Incline_Bench_Press_-_Medium_Grip'),
  ('Elevação de Ombro com Barra no Banco Inclinado', 'Ombros', ARRAY['Peito']::text[], 'Barra', 'Força', 'Iniciante', 'Deite-se no banco inclinado. Com uma pegada média (ligeiramente mais larga que a largura dos ombros), retire a barra do suporte e segure-a acima de você com os braços estendidos. Essa é a posição inicial.
Mantendo os braços estendidos, eleve a barra protraindo as escápulas, levantando os ombros do banco enquanto expira.
Retorne a barra à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Incline_Shoulder_Raise'),
  ('Afundo com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício é realizado de preferência dentro de um rack de agachamento por questões de segurança. Comece ajustando a barra no rack um pouco abaixo da altura dos ombros. Com a altura certa e a barra carregada, passe por baixo da barra e coloque a parte de trás dos ombros (ligeiramente abaixo do pescoço) sobre ela.
Segure a barra com ambos os braços de cada lado e retire-a do suporte empurrando com as pernas e ao mesmo tempo endireitando o tronco.
Afaste-se do rack e dê um passo à frente com a perna direita, flexionando os joelhos e descendo pelos quadris, mantendo o tronco ereto e o equilíbrio. Inspire ao descer. Atenção: não deixe o joelho ultrapassar a linha dos dedos do pé ao descer, pois isso coloca pressão excessiva na articulação do joelho.
Usando principalmente o calcanhar do pé, empurre o chão e retorne à posição inicial enquanto expira.
Repita o movimento pelo número de repetições indicado e, em seguida, execute com a perna esquerda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Lunge'),
  ('Remada Posterior para Deltóide com Barra', 'Ombros', ARRAY['Bíceps','Costas']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé ereto segurando uma barra com pegada aberta (acima da largura dos ombros) e pronada (palmas voltadas para o corpo).
Dobre os joelhos levemente e incline o tronco para frente mantendo o arco natural das costas. Deixe os braços pendurados à frente enquanto seguram a barra. Com o tronco paralelo ao chão, abra os cotovelos para fora e para longe do corpo. Dica: o tronco e os braços devem formar a letra "T". Agora você está pronto para iniciar.
Mantendo os braços superiores perpendiculares ao tronco, puxe a barra em direção à parte superior do peitoral enquanto contrai o deltóide posterior e expira. Dica: quando executado corretamente, este exercício deve se assemelhar a um supino ao contrário. Não use o bíceps para fazer a força. Foque no deltóide posterior; os braços devem servir apenas como ganchos.
Retorne lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Rear_Delt_Row'),
  ('Roda com Barra a partir do Banco', 'Abdômen', ARRAY['Glúteos','Posterior','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Coloque uma barra carregada no chão, próximo à extremidade de um banco. Ajoelhe-se com ambas as pernas sobre o banco e segure a barra com uma pegada média a fechada. Essa é a posição inicial.
Para iniciar, estenda os quadris para rolar a barra lentamente para frente. Ao rolar, flexione o ombro para levar a barra acima da cabeça. Certifique-se de que os braços permaneçam estendidos durante todo o movimento.
Quando a barra tiver avançado o máximo possível, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Rollout_from_Bench'),
  ('Elevação de Panturrilha Sentado com Barra', 'Panturrilha', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Coloque um bloco a aproximadamente 30 cm à frente de um banco reto.
Sente-se no banco e coloque a planta dos pés no bloco.
Peça a um parceiro para colocar uma barra sobre as suas coxas, a cerca de 7 cm acima dos joelhos, e segurá-la. Essa é a posição inicial.
Suba na ponta dos pés o mais alto possível, contraindo as panturrilhas enquanto expira.
Após uma contração de um segundo, retorne lentamente à posição inicial. Dica: para maior benefício, estique as panturrilhas ao máximo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Seated_Calf_Raise'),
  ('Desenvolvimento com Barra', 'Ombros', ARRAY['Peito','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Sente-se em um banco com encosto dentro de um rack de agachamento. Posicione a barra em uma altura um pouco acima da cabeça. Segure a barra com a pegada pronada (palmas voltadas para frente).
Com a largura de pegada correta, levante a barra acima da cabeça travando os braços. Segure na altura dos ombros, levemente à frente da cabeça. Essa é a posição inicial.
Abaixe a barra lentamente até os ombros enquanto inspira.
Levante a barra de volta à posição inicial enquanto expira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Shoulder_Press'),
  ('Encolhimento de Ombros com Barra', 'Costas', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé ereto com os pés na largura dos ombros segurando uma barra à frente do corpo com as duas mãos em pegada pronada (palmas voltadas para as coxas). Dica: as mãos devem ficar um pouco mais afastadas que a largura dos ombros. Você pode usar faixas de pulso para melhorar a pegada. Essa é a posição inicial.
Eleve os ombros o mais alto possível enquanto expira e segure a contração por um segundo. Dica: não tente levantar a barra usando o bíceps.
Retorne lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Shrug'),
  ('Encolhimento de Ombros com Barra Atrás das Costas', 'Costas', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé ereto com os pés na largura dos ombros segurando uma barra atrás do corpo com as duas mãos em pegada pronada (palmas voltadas para trás). Dica: as mãos devem ficar um pouco mais afastadas que a largura dos ombros. Você pode usar faixas de pulso para melhorar a pegada. Essa é a posição inicial.
Eleve os ombros o mais alto possível enquanto expira e segure a contração por um segundo. Dica: não tente levantar a barra usando o bíceps. Os braços devem permanecer estendidos o tempo todo.
Retorne lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Shrug_Behind_The_Back'),
  ('Flexão Lateral com Barra', 'Abdômen', ARRAY['Costas']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé ereto com a barra apoiada nas costas dos ombros (ligeiramente abaixo do pescoço). Os pés devem estar na largura dos ombros. Essa é a posição inicial.
Mantendo as costas retas e a cabeça erguida, incline o tronco apenas na cintura para a direita o máximo possível. Inspire ao inclinar. Segure por um segundo e retorne à posição inicial expirando. Dica: mantenha o restante do corpo estático.
Repita o movimento inclinando para a esquerda. Segure por um segundo e retorne à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Side_Bend'),
  ('Agachamento Lateral com Barra', 'Quadríceps', ARRAY['Panturrilha','Posterior','Costas']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé ereto com a barra apoiada nas costas dos ombros (ligeiramente abaixo do pescoço). Os pés devem estar bem afastados, com o pé da perna de trabalho apontado para o lado. Essa é a posição inicial.
Abaixe o corpo em direção ao lado do pé angulado, flexionando o joelho e o quadril da perna de trabalho enquanto mantém a outra perna levemente dobrada. Inspire ao descer.
Retorne à posição inicial estendendo o quadril e o joelho da perna de trabalho. Expire durante esse movimento.
Após executar o número indicado de repetições, repita o movimento com a perna oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Side_Split_Squat'),
  ('Agachamento com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Iniciante', 'Este exercício é realizado de preferência dentro de um rack de agachamento por questões de segurança. Comece ajustando a barra no rack um pouco abaixo da altura dos ombros. Com a altura certa e a barra carregada, passe por baixo da barra e coloque a parte de trás dos ombros (ligeiramente abaixo do pescoço) sobre ela.
Segure a barra com ambos os braços de cada lado e retire-a do suporte empurrando com as pernas e ao mesmo tempo endireitando o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros com os pés levemente voltados para fora. Mantenha a cabeça erguida o tempo todo e as costas retas. Essa é a posição inicial. (Observação: para este exemplo usamos a postura média descrita acima, que trabalha o desenvolvimento geral; porém você pode escolher qualquer uma das três posturas descritas na seção de posicionamento dos pés.)
Comece a descer lentamente dobrando os joelhos e quadris, mantendo a postura ereta e a cabeça erguida. Continue descendo até que o ângulo entre a coxa e a panturrilha fique um pouco menor que 90 graus. Inspire durante essa fase. Dica: se executado corretamente, a frente dos joelhos deve formar uma linha imaginária com os dedos do pé perpendicular à frente. Se os joelhos ultrapassarem essa linha (ficarem à frente dos dedos), você está colocando tensão excessiva nos joelhos e o movimento está incorreto.
Comece a subir a barra expirando, empurrando o chão com o calcanhar enquanto estende as pernas e retorna à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Squat'),
  ('Agachamento com Barra até o Banco', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Este exercício é realizado de preferência dentro de um rack de agachamento por questões de segurança. Comece posicionando um banco reto ou uma caixa atrás de você. O banco serve para ensinar a recuar os quadris e atingir a profundidade correta.

Em seguida, ajuste a barra no rack na altura mais adequada para você. Com a barra carregada, passe por baixo e coloque a parte de trás dos ombros (ligeiramente abaixo do pescoço) sobre ela.
Segure a barra com ambos os braços de cada lado e retire-a do suporte empurrando com as pernas e ao mesmo tempo endireitando o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros com os pés levemente voltados para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo desequilibra — e as costas retas. Essa é a posição inicial. (Observação: para este exemplo usamos a postura média descrita acima, que trabalha o desenvolvimento geral; porém você pode escolher qualquer uma das três posturas descritas na seção de posicionamento dos pés.)
Comece a descer lentamente dobrando os joelhos e empurrando os quadris para trás, mantendo a postura ereta e a cabeça erguida. Desça até tocar levemente o banco atrás de você. Inspire durante essa fase. Dica: se executado corretamente, a frente dos joelhos deve formar uma linha imaginária com os dedos do pé perpendicular à frente. Se os joelhos ultrapassarem essa linha (ficarem à frente dos dedos), você está colocando tensão excessiva nos joelhos e o movimento está incorreto.
Comece a subir a barra expirando, empurrando o chão com o calcanhar enquanto estende as pernas e os quadris para retornar à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Squat_To_A_Bench'),
  ('Step com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Fique em pé ereto com a barra apoiada nas costas dos ombros (ligeiramente abaixo do pescoço) e posicione-se atrás de uma plataforma elevada (como a utilizada para apoio atrás de um banco reto). Essa é a posição inicial.
Coloque o pé direito na plataforma. Suba nela estendendo o quadril e o joelho da perna direita. Use principalmente o calcanhar para elevar o restante do corpo e coloque também o pé esquerdo na plataforma. Expire ao aplicar a força para subir.
Desça com a perna esquerda flexionando o quadril e o joelho da perna direita enquanto inspira. Retorne à posição inicial colocando o pé direito ao lado do esquerdo na posição de partida.
Repita com a perna direita pelo número indicado de repetições e, em seguida, execute com a perna esquerda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Step_Ups'),
  ('Afundo Caminhando com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Iniciante', 'Comece em pé com os pés na largura dos ombros e a barra apoiada na parte superior das costas.
Dê um passo à frente com uma perna, flexionando os joelhos para descer os quadris. Desça até que o joelho de trás quase toque o chão. Mantenha o tronco ereto e o joelho da frente alinhado sobre o pé da frente.
Empurre com o calcanhar do pé da frente e estenda ambos os joelhos para voltar à posição em pé.
Dê um passo à frente com a perna de trás, repetindo o afundo no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Barbell_Walking_Lunge'),
  ('Corda Battle Rope', 'Ombros', ARRAY['Peito','Antebraço']::text[], 'Outro', 'Força', 'Iniciante', 'Para este exercício você precisará de uma corda pesada fixada pelo centro a 4–6 metros de distância. Posicionado em frente à corda, segure uma ponta em cada mão com os braços estendidos ao lado do corpo. Essa é a posição inicial.
Inicie o movimento levantando rapidamente um braço até a altura dos ombros o mais rápido que conseguir.
Ao baixar esse braço para a posição inicial, levante o lado oposto.
Continue alternando o braço esquerdo e o direito, agitando as cordas para cima e para baixo o mais rápido possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Battling_Ropes'),
  ('Arrasto de Trenó no Rastejar', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Força', 'Iniciante', 'Usando um colete ou um cinto frouxo, prenda a corrente nas costas de forma que você fique de frente oposta ao trenó. Curve-se até apoiar as mãos no chão. As costas devem estar retas e os joelhos dobrados. Essa é a posição inicial.
Inicie empurrando com as pernas alternando esquerda e direita. Use as mãos para manter o equilíbrio e ajudar na tração. Tente manter as costas retas enquanto avança pela distância determinada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bear_Crawl_Sled_Drags'),
  ('Alongamento de Peito com as Mãos Atrás da Cabeça', 'Peito', ARRAY['Ombros']::text[], 'Outro', 'Alongamento', 'Avançado', 'Sente-se ereto no chão com seu parceiro atrás de você.
Coloque as mãos atrás da cabeça e empurre os cotovelos para trás o máximo possível. Seu parceiro deve segurar os cotovelos. Essa é a posição inicial.
Tente suavemente puxar os cotovelos para frente com as mãos ainda atrás da cabeça por 10 segundos ou mais. Seu parceiro deve impedir que os cotovelos se movam.
Relaxe os músculos e peça ao parceiro para puxar suavemente os cotovelos para trás até onde for confortável para você. Certifique-se de avisar o parceiro quando o alongamento for suficiente para evitar sobrecarga ou lesão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Behind_Head_Chest_Stretch'),
  ('Mergulho no Banco (Tríceps)', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Corpo', 'Força', 'Iniciante', 'Para este exercício, posicione um banco atrás de você. Com o banco perpendicular ao corpo e de costas para ele, apoie as mãos na borda do banco com os braços completamente estendidos e na largura dos ombros. As pernas ficam estendidas à frente, dobradas na cintura e perpendiculares ao tronco. Essa é a posição inicial.
Desça lentamente enquanto inspira, dobrando os cotovelos até chegar a um ângulo ligeiramente inferior a 90 graus entre o braço e o antebraço. Dica: mantenha os cotovelos o mais próximos possível durante todo o movimento. Os antebraços devem apontar sempre para baixo.
Usando o tríceps, eleve o tronco de volta à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bench_Dips'),
  ('Salto sobre o Banco', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Corpo', 'Cardio', 'Intermediário', 'Posicione-se com um banco ou caixa a 30–60 cm à sua frente. Fique com os pés na largura dos ombros. Essa é a posição inicial.
Faça um pequeno agachamento preparatório para o salto e balance os braços para trás.
Saia dessa posição estendendo quadris, joelhos e tornozelos para saltar o mais alto possível. Leve os braços para frente e para cima.
Salte sobre o banco, aterrissando com os joelhos dobrados, amortecendo o impacto pelas pernas.
Vire-se e fique de frente para a direção oposta, depois salte de volta sobre o banco.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bench_Jump'),
  ('Supino - Powerlifting', 'Tríceps', ARRAY['Peito','Antebraço','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Comece deitado no banco, posicionando a cabeça além da barra se possível. Coloque os pés embaixo de você e arqueie as costas. Usando a barra para apoiar o peso, levante os ombros do banco e retraia-os, juntando as escápulas. Use os pés para empurrar os trapézios contra o banco. Mantenha essa posição rígida do corpo durante todo o movimento.
Independente da largura da pegada, ela deve cobrir o anel da barra. Retire a barra do suporte sem protrair os ombros. Foque em apertar a barra e tentar separá-la.
Desça a barra até a parte inferior do peitoral ou parte superior do abdômen. A barra, o pulso e o cotovelo devem permanecer alinhados o tempo todo.
Faça uma pausa quando a barra tocar o tronco e, em seguida, empurre a barra para cima com o máximo de força possível. Os cotovelos devem ficar fechados até o travamento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bench_Press_-_Powerlifting'),
  ('Supino com Elástico', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Elástico', 'Força', 'Iniciante', 'Usando um banco reto, prenda o elástico embaixo da perna do banco mais próxima à sua cabeça.
Com o elástico preso, segure as alças com ambas as mãos e deite-se no banco.
Estenda os braços de forma a segurar as alças do elástico à frente de você na largura dos ombros.
Na largura dos ombros, gire os pulsos para frente de modo que as palmas fiquem voltadas para longe de você. Essa é a posição inicial.
Desça as alças lentamente até o cotovelo formar um ângulo de 90 graus. Mantenha o controle total o tempo todo.
Ao expirar, suba as alças usando os peitorais. Trave os braços na posição de pico, contraia o peitoral, segure por um segundo e comece a descer lentamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições do seu programa de treino.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bench_Press_-_With_Bands'),
  ('Supino com Correntes', 'Tríceps', ARRAY['Peito','Costas','Ombros']::text[], 'Barra', 'Força', 'Avançado', 'Ajuste a corrente guia, encurtando-a no comprimento desejado. Coloque as correntes nas hastes da barra.
Deitado no banco, posicione a cabeça além da barra se possível. Coloque os pés embaixo de você e arqueie as costas. Usando a barra para apoiar o peso, levante os ombros do banco e retraia-os, juntando as escápulas. Use os pés para empurrar os trapézios contra o banco. Mantenha essa posição rígida durante todo o movimento. Independente da largura da pegada, ela deve cobrir o anel da barra.
Retire a barra do suporte sem protrair os ombros. Foque em apertar a barra e tentar separá-la. Desça a barra até a parte inferior do peitoral ou parte superior do abdômen. A barra, o pulso e o cotovelo devem permanecer alinhados o tempo todo.
Faça uma pausa quando a barra tocar o tronco e, em seguida, empurre a barra para cima com o máximo de força possível. Os cotovelos devem ficar fechados até o travamento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bench_Press_with_Chains'),
  ('Sprint no Banco', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique em pé no chão com um pé apoiado sobre um banco ou caixa com o calcanhar próximo à borda.
Empurre com o pé que está sobre o banco, estendendo o quadril e o joelho.
Aterrisse com o pé oposto sobre a caixa, retornando o outro pé à posição inicial.
Continue alternando de um pé para o outro até completar a série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bench_Sprint'),
  ('Pullover com Barra (Braços Dobrados)', 'Costas', ARRAY['Peito','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Deite-se em um banco reto segurando uma barra com pegada na largura dos ombros.
Segure a barra acima do peitoral com uma leve dobra nos braços. Essa é a posição inicial.
Mantendo os braços na posição dobrada, abaixe o peso lentamente em arco atrás da cabeça enquanto inspira, até sentir um alongamento no peitoral.
Nesse ponto, traga a barra de volta à posição inicial pelo mesmo arco e expire ao executar esse movimento.
Segure o peso na posição inicial por um segundo e repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent-Arm_Barbell_Pullover'),
  ('Pullover com Halter (Braços Dobrados)', 'Peito', ARRAY['Costas','Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Coloque um halter em pé sobre um banco reto.
Garantindo que o halter fique seguro no topo do banco, deite-se perpendicularmente a ele (tronco sobre o banco formando uma cruz) com apenas os ombros apoiados na superfície. Os quadris devem ficar abaixo do banco e as pernas dobradas com os pés firmes no chão. A cabeça ficará fora do banco também.
Segure o halter com ambas as mãos e sustente-o acima do peitoral com uma leve dobra nos braços. Ambas as palmas devem estar pressionando a face inferior de um dos lados do halter. Essa é a posição inicial. Atenção: sempre certifique-se de que o halter esteja seguro. Usar um halter com anilhos soltos pode resultar em queda sobre o rosto.
Mantendo os braços travados na posição dobrada, abaixe o peso lentamente em arco atrás da cabeça enquanto inspira, até sentir um alongamento no peitoral.
Nesse ponto, traga o halter de volta à posição inicial pelo mesmo arco e expire ao executar esse movimento.
Segure o peso na posição inicial por um segundo e repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent-Arm_Dumbbell_Pullover'),
  ('Elevação de Quadril com Joelhos Dobrados', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se no chão com os braços ao lado do corpo.
Dobre os joelhos a aproximadamente 75 graus e levante os pés do chão cerca de 5 cm.
Usando o abdômen inferior, puxe os joelhos em direção ao peito mantendo o ângulo de 75 graus na dobra das pernas. Continue o movimento até elevar os quadris do chão rolando a pelve para trás. Expire durante essa fase. Dica: ao final do movimento, os joelhos estarão sobre o peitoral.
Contraia o abdômen no topo por um segundo e retorne lentamente à posição inicial enquanto inspira. Dica: mantenha o movimento controlado o tempo todo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent-Knee_Hip_Raise'),
  ('Remada Curvada com Barra', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Segure a barra com a pegada pronada (palmas para baixo), dobre levemente os joelhos e incline o tronco para frente na cintura mantendo as costas retas até ficarem quase paralelas ao chão. Dica: mantenha a cabeça erguida. A barra deve ficar pendurada diretamente à sua frente com os braços perpendiculares ao chão e ao tronco. Essa é a posição inicial.
Mantendo o tronco estático, expire e puxe a barra em direção ao abdômen. Mantenha os cotovelos próximos ao corpo e use apenas os antebraços para segurar o peso. Na posição de pico, contraia as costas e segure por uma breve pausa.
Inspire e abaixe a barra lentamente de volta à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_Barbell_Row'),
  ('Elevação de Deltóide Posterior com Halter Curvado e Cabeça no Banco', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé segurando um halter em cada mão com um banco inclinado à sua frente.
Mantendo as costas retas e preservando a curvatura natural da lombar, incline o tronco para frente até que a testa toque o banco. Deixe os braços pendurados perpendicularmente ao chão, com as palmas voltadas uma para a outra e o tronco paralelo ao solo. Essa é a posição inicial.
Com o tronco estático e inclinado, e os braços estendidos com leve flexão nos cotovelos, eleve os halteres lateralmente até que ambos os braços fiquem paralelos ao chão. Expire ao levantar os pesos. Atenção: evite balançar o tronco ou puxar os braços para trás em vez de para os lados.
Após uma contração de um segundo no topo, desça os halteres lentamente até a posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench'),
  ('Elevação Lateral na Polia Baixa Curvado', 'Ombros', ARRAY['Costas']::text[], 'Cabo', 'Força', 'Iniciante', 'Selecione o peso e segure a manopla da polia baixa com a mão direita.
Incline o tronco na cintura até ficar quase paralelo ao chão. As pernas devem estar levemente flexionadas, com a mão esquerda apoiada na coxa esquerda. O braço direito deve estar pendurado a partir do ombro, à sua frente, com leve flexão no cotovelo. Essa é a posição inicial.
Eleve o braço direito, com o cotovelo levemente flexionado, lateralmente até o braço ficar paralelo ao chão e alinhado com a orelha direita. Expire ao realizar este movimento.
Desça o peso lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado e repita o movimento com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_Low-Pulley_Side_Lateral'),
  ('Remada Curvada Unilateral na Barra Longa', 'Costas', ARRAY['Bíceps']::text[], 'Barra', 'Força', 'Iniciante', 'Coloque carga em uma das extremidades de uma barra olímpica. Certifique-se de encaixar a outra extremidade no canto de duas paredes ou de colocar um objeto pesado no chão para que a barra não deslize para trás.
Incline o tronco para frente até ficar o mais próximo possível do paralelo ao chão, mantendo os joelhos levemente flexionados.
Segure a barra com um braço logo atrás dos anilhos do lado carregado e apoie a outra mão no joelho. Essa é a posição inicial.
Puxe a barra diretamente para cima com o cotovelo próximo ao corpo (para maximizar o estímulo do dorsal) até os anilhos tocarem o peitoral inferior. Contraia os músculos das costas ao levantar e segure por um segundo no topo. Expire ao subir o peso. Dica: não permita que o tronco balance. Somente o braço deve se mover.
Desça a barra lentamente até a posição inicial, sentindo o alongamento no dorsal. Dica: não deixe os anilhos tocar o chão. Para garantir a melhor amplitude, recomenda-se usar anilhos menores (de 11 kg) em vez dos maiores (de 15–20 kg).
Repita pelo número de repetições recomendado e troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_One-Arm_Long_Bar_Row'),
  ('Remada Curvada Bilateral na Barra Longa', 'Costas', ARRAY['Bíceps']::text[], 'Barra', 'Força', 'Intermediário', 'Coloque carga em uma das extremidades de uma barra olímpica. Certifique-se de encaixar a outra extremidade no canto de duas paredes ou de colocar um objeto pesado no chão para que a barra não deslize para trás.
Incline o tronco para frente até ficar o mais próximo possível do paralelo ao chão, mantendo os joelhos levemente flexionados.
Segure a barra com ambas as mãos logo atrás dos anilhos do lado carregado. Essa é a posição inicial.
Puxe a barra diretamente para cima com os cotovelos próximos ao corpo (para maximizar o estímulo do dorsal) até os anilhos tocarem o peitoral inferior. Contraia os músculos das costas ao levantar e segure por um segundo no topo. Expire ao subir o peso. Dica: use um acessório de cabo duplo (argola ou manopla) encaixado sob a extremidade da barra para facilitar a pegada.
Desça a barra lentamente até a posição inicial, sentindo o alongamento no dorsal. Dica: não deixe os anilhos tocar o chão. Para garantir a melhor amplitude, recomenda-se usar anilhos menores (de 11 kg) em vez dos maiores (de 15–20 kg).
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_Two-Arm_Long_Bar_Row'),
  ('Remada Curvada com Dois Halteres', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Com um halter em cada mão (palmas voltadas para o tronco), flexione levemente os joelhos e incline o tronco para frente dobrando na cintura, mantendo as costas retas até ficar quase paralelo ao chão. Dica: mantenha a cabeça erguida. Os halteres devem ficar diretamente à sua frente, com os braços perpendiculares ao chão e ao tronco. Essa é a posição inicial.
Mantendo o tronco estático, puxe os halteres para os lados (expirando), com os cotovelos próximos ao corpo (não exerça força com o antebraço além de segurar os pesos). Na posição contraída no topo, contraia os músculos das costas e segure por um segundo.
Desça o peso lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_Two-Dumbbell_Row'),
  ('Remada Curvada com Dois Halteres e Palmas Voltadas para Dentro', 'Costas', ARRAY['Bíceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Com um halter em cada mão (palmas voltadas uma para a outra), flexione levemente os joelhos e incline o tronco para frente dobrando na cintura, mantendo as costas retas até ficar quase paralelo ao chão. Dica: mantenha a cabeça erguida. Os halteres devem ficar diretamente à sua frente, com os braços perpendiculares ao chão e ao tronco. Essa é a posição inicial.
Mantendo o tronco estático, puxe os halteres para os lados enquanto expira, aproximando as escápulas. Na posição contraída no topo, contraia os músculos das costas e segure por um segundo.
Desça o peso lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Over_Two-Dumbbell_Row_With_Palms_In'),
  ('Bent Press com Kettlebell', 'Abdômen', ARRAY['Glúteos','Posterior','Costas','Quadríceps','Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Avançado', 'Faça o clean do kettlebell até o ombro: estenda quadril e pernas para impulsionar o kettlebell em direção ao ombro, girando o pulso durante o movimento. Essa é a posição inicial.
Incline o tronco para o lado oposto ao do kettlebell até conseguir tocar o chão com a mão livre, mantendo os olhos no kettlebell. Ao mesmo tempo, pressione o peso verticalmente estendendo o cotovelo, mantendo o braço perpendicular ao chão.
Retorne à posição ereta com o kettlebell acima da cabeça. Leve o kettlebell de volta ao ombro e repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bent_Press'),
  ('Ciclismo', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Sente-se na bicicleta e ajuste o banco à sua altura.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bicycling'),
  ('Bicicleta Ergométrica', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Iniciante', 'Sente-se na bicicleta e ajuste o banco à sua altura.
Selecione a opção desejada no painel. Pode ser necessário pedalar para ligar o aparelho. Use a configuração manual ou escolha um programa. Normalmente, é possível inserir seu peso e idade para estimar as calorias gastas durante o exercício. A resistência pode ser ajustada ao longo do treino. Os suportes de mão podem monitorar a frequência cardíaca para manter a intensidade adequada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bicycling_Stationary'),
  ('Supino com Prancha (Board Press)', 'Tríceps', ARRAY['Peito','Antebraço','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Deite no banco com a cabeça além da barra, se possível. De uma a cinco pranchas feitas com madeira 2x6 podem ser aparafusadas e mantidas no lugar por um parceiro de treino, por elásticos ou presas sob a camiseta.
Encaixe os pés abaixo de você e curve as costas. Use a barra para apoiar o peso, levante os ombros do banco e retraia-os, aproximando as escápulas. Empurre com os pés para pressionar as trapézios contra o banco. Mantenha essa tensão corporal durante todo o movimento.
Use a pegada padrão de supino ou na largura dos ombros para focar no tríceps. Retire a barra do suporte sem protrair os ombros. A barra, os pulsos e os cotovelos devem estar alinhados o tempo todo. Foque em apertar a barra como se quisesse parti-la.
Desça a barra até as pranchas e então empurre a barra para cima com o máximo de força possível. Os cotovelos devem ficar próximos ao corpo até a extensão completa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Board_Press'),
  ('Body-Up', 'Tríceps', ARRAY['Abdômen','Antebraço']::text[], 'Corpo', 'Força', 'Intermediário', 'Assuma a posição de prancha no chão, apoiado nos dedos dos pés e nos antebraços, mantendo o tronco reto. Os antebraços devem estar na largura dos ombros. Essa é a posição inicial.
Pressione as palmas das mãos firmemente contra o chão e estenda os cotovelos para elevar o corpo. Mantenha o tronco rígido durante o movimento.
Desça os antebraços lentamente ao chão, permitindo que os cotovelos se flexionem.
Repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Body-Up'),
  ('Extensão de Tríceps com o Peso do Corpo na Barra', 'Tríceps', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Posicione uma barra no suporte na altura do peito.
Em pé, segure a barra na largura dos ombros e recue um metro ou dois, com os pés juntos e os braços estendidos, inclinando o corpo sobre a barra. Essa é a posição inicial.
Flexione os cotovelos, aproximando o corpo da barra.
Pause e reverta o movimento estendendo os cotovelos.
Para aumentar a dificuldade além do peso corporal, adicione correntes sobre os ombros.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Body_Tricep_Press'),
  ('Crucifixo com Peso Corporal', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione duas Barras W com a mesma carga no chão, lado a lado, de forma que possam rolar.
Assuma a posição de flexão sobre as barras, apoiado nos dedos dos pés e nas mãos com os braços estendidos e o corpo reto.
Apoie as mãos nas barras. Essa é a posição inicial.
Com movimento lento e controlado, afaste as mãos da linha central do corpo, rolando as barras para os lados. Inspire durante essa fase do movimento.
Após afastar as barras ao máximo, retorne à posição inicial trazendo-as de volta ao centro. Expire ao realizar este movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bodyweight_Flyes'),
  ('Remada com Peso Corporal na Barra', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Intermediário', 'Segure a barra de pull-up com pegada média a aberta, palmas voltadas para longe de você. Na posição suspensa, traga os joelhos ao peito, recline o tronco e posicione as pernas sobre o lado de cá da barra. Essa é a posição inicial.
Com os braços estendidos, flexione os cotovelos e retraia as escápulas para elevar o corpo até que as pernas toquem a barra.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bodyweight_Mid_Row'),
  ('Agachamento com Peso Corporal', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique em pé com os pés na largura dos ombros. Você pode posicionar as mãos atrás da cabeça. Essa é a posição inicial.
Inicie o movimento flexionando os joelhos e os quadris, sentando o quadril para trás.
Continue descendo até a profundidade máxima se conseguir e reverta rapidamente o movimento até retornar à posição inicial. Ao agachar, mantenha a cabeça e o peito erguidos e empurre os joelhos para fora.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bodyweight_Squat'),
  ('Afundo Caminhando com Peso Corporal', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Nenhum', 'Força', 'Iniciante', 'Comece em pé com os pés na largura dos ombros e as mãos nos quadris.
Dê um passo à frente com uma perna, flexionando os joelhos para abaixar os quadris. Desça até o joelho de trás quase tocar o chão. Mantenha a postura ereta e o joelho da frente alinhado acima do pé da frente.
Empurre com o calcanhar da perna à frente e estenda ambos os joelhos para se levantar.
Dê um passo à frente com a perna de trás, repetindo o afundo no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bodyweight_Walking_Lunge'),
  ('Abdominal no Cabo com Flexão Lateral sobre Bosu Ball', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte uma manopla padrão em cada lado do cabo e posicione ambos na altura mais baixa possível.
Pegue um Bosu Ball e posicione-o à frente e no centro do aparelho de cabo.
Deite sobre o Bosu Ball com a região lombar arqueada sobre a bola. O glúteo deve estar próximo ao chão, sem tocá-lo.
Com as duas mãos, estique os braços para trás e segure a manopla de cada cabo.
Com os pés em posição ampla, estenda os braços retos à sua frente, entre os joelhos. As mãos devem estar na altura dos joelhos.
Mantenha os braços retos e alinhados com o ângulo ascendente do cabo. Eleve o tronco em movimento de abdominal sem deixar os braços caírem ou flexionarem.
Mantenha a rigidez dos braços. Desça lentamente até a posição inicial, com as costas arqueadas sobre o Bosu Ball e os abdominais alongados.
Repita a sequência até a falha.
Ao atingir a falha, contraia o abdômen e eleve o tronco até a posição de prancha, afastando as costas do Bosu Ball.
Abaixe os braços ao lado do corpo, mantendo-os retos. Inicie flexões laterais alternadas; alcance os calcanhares! Esse movimento final trabalhará os oblíquos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bosu_Ball_Cable_Crunch_With_Side_Bends'),
  ('Clean Invertido com Kettlebell na Posição de Suspensão', 'Antebraço', ARRAY['Bíceps','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Comece em pé, ereto, com um kettlebell em uma mão.
Balance o kettlebell para trás com força e então reverta o movimento com força. Aperte a alça do kettlebell com o máximo de força possível e suba o kettlebell até o ombro.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bottoms-Up_Clean_From_The_Hang_Position'),
  ('Elevação de Quadril no Chão (Bottoms Up)', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de costas no chão com as pernas estendidas e os braços ao lado do corpo. Essa é a posição inicial.
Para executar o movimento, traga os joelhos ao peito flexionando quadril e joelhos. Em seguida, estenda as pernas diretamente para cima, perpendiculares ao chão. Gire e eleve a pelve para levantar o glúteo do chão.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bottoms_Up'),
  ('Salto na Caixa (Múltiplas Repetições)', 'Posterior', ARRAY['Glúteos','Quadríceps','Panturrilha']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique em posição relaxada, de frente para a caixa ou plataforma, a aproximadamente um comprimento de braço de distância. Os braços devem estar ao longo do corpo e as pernas levemente flexionadas.
Usando os braços para auxiliar no impulso inicial, salte para cima e para frente, aterrissando com ambos os pés simultaneamente sobre a caixa ou plataforma.
Imediatamente desça ou salte de volta para a posição inicial e repita a sequência.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Box_Jump_Multiple_Response'),
  ('Salto em Caixas (Box Skip)', 'Posterior', ARRAY['Glúteos','Quadríceps','Panturrilha']::text[], 'Outro', 'Cardio', 'Iniciante', 'Você precisará de várias caixas enfileiradas com cerca de 2,5 metros de distância entre elas.
Comece de frente para a primeira caixa com uma perna levemente atrás da outra.
Empurre com a perna de trás, buscando o máximo de altura com os quadris.
Imediatamente ao pousar na caixa, impulsione a outra perna para frente e para cima para ganhar altura e distância, saltando da caixa. Aterris entre a primeira e a segunda caixa com a mesma perna que pousou na primeira.
Em seguida, posicione-se para a próxima caixa e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Box_Skip'),
  ('Agachamento na Caixa', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'O agachamento na caixa permite atingir a profundidade desejada e desenvolver força explosiva no agachamento. Comece no rack com uma caixa na altura adequada atrás de você. Normalmente, use uma altura que leve ao agachamento paralelo, mas é possível treinar mais alto ou mais baixo conforme desejado.
Posicione-se sob a barra e apoie-a na parte posterior dos ombros. Aproxime as escápulas e gire os cotovelos para frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando uma curvatura firme na lombar e recue para a posição. Afaste os pés para maior ênfase em costas, glúteos, adutores e posteriores de coxa, ou aproxime-os para maior desenvolvimento do quadríceps. Mantenha a cabeça voltada para frente.
Com costas, ombros e core firmes, empurre os joelhos e o quadril para fora ao iniciar a descida. Sente o quadril para trás até se sentar na caixa. Idealmente, as canelas devem estar perpendiculares ao chão. Faça uma pausa ao tocar a caixa e relaxe os flexores do quadril. Nunca salte sobre a caixa.
Mantendo o peso nos calcanhares e empurrando pés e joelhos para fora, suba da caixa conduzindo o movimento com a cabeça. Continue subindo mantendo a tensão de cima a baixo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Box_Squat'),
  ('Agachamento na Caixa com Elásticos', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Comece no rack com uma caixa na altura adequada atrás de você. Prenda os elásticos nas ponteiras da barra, fixados em pinos de elástico, no próprio rack ou em halteres, garantindo a tensão adequada. Se usar halteres, prenda-os para que não se movam e certifique-se de que sejam pesados o suficiente para os elásticos utilizados. Anilhos adicionais podem ser usados para segurar os halteres. Para mais tensão, amplie a base no chão ou dobre os elásticos. Normalmente, use uma altura de caixa que leve ao agachamento paralelo, mas é possível treinar mais alto ou mais baixo conforme desejado.
Posicione-se sob a barra e apoie-a na parte posterior dos ombros. Aproxime as escápulas e gire os cotovelos para frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando uma curvatura firme na lombar e recue para a posição. Afaste os pés para maior ênfase em costas, glúteos, adutores e posteriores de coxa, ou aproxime-os para maior desenvolvimento do quadríceps. Mantenha a cabeça voltada para frente.
Com costas, ombros e core firmes, empurre os joelhos e o quadril para fora ao iniciar a descida. Sente o quadril para trás até se sentar na caixa. Idealmente, as canelas devem estar perpendiculares ao chão. Faça uma pausa ao tocar a caixa e relaxe os flexores do quadril. Nunca salte sobre a caixa.
Mantendo o peso nos calcanhares e empurrando pés e joelhos para fora, suba da caixa conduzindo o movimento com a cabeça. Continue subindo mantendo a tensão de cima a baixo. Tenha cuidado ao devolver a barra ao rack.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Box_Squat_with_Bands'),
  ('Agachamento na Caixa com Correntes', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Comece no rack com uma caixa na altura adequada atrás de você. Normalmente, use uma altura que leve ao agachamento paralelo, mas é possível treinar mais alto ou mais baixo conforme desejado.
Para montar as correntes, passe a corrente guia pelas ponteiras da barra. A corrente pesada deve ser fixada com um gancho de pressão. Ajuste o comprimento da corrente guia de modo que alguns elos ainda fiquem no chão no topo do movimento.
Posicione-se sob a barra e apoie-a na parte posterior dos ombros. Aproxime as escápulas e gire os cotovelos para frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando uma curvatura firme na lombar e recue para a posição. Afaste os pés para maior ênfase em costas, glúteos, adutores e posteriores de coxa, ou aproxime-os para maior desenvolvimento do quadríceps. Mantenha a cabeça voltada para frente.
Com costas, ombros e core firmes, empurre os joelhos e o quadril para fora ao iniciar a descida. Sente o quadril para trás até se sentar na caixa. Idealmente, as canelas devem estar perpendiculares ao chão. Faça uma pausa ao tocar a caixa e relaxe os flexores do quadril. Nunca salte sobre a caixa.
Mantendo o peso nos calcanhares e empurrando pés e joelhos para fora, suba da caixa conduzindo o movimento com a cabeça. Continue subindo mantendo a tensão de cima a baixo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Box_Squat_with_Chains'),
  ('Liberação Miofascial do Braquial (SMR)', 'Bíceps', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Deite de lado com o braço superior apoiado no rolo de espuma. O braço superior deve estar mais ou menos alinhado ao corpo, com a parte externa do bíceps pressionada contra o rolo.
Eleve os quadris do chão, sustentando o peso no braço e nos pés. Mantenha por 10 a 30 segundos e então troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Brachialis-SMR'),
  ('Desenvolvimento Bradford/Rocky', 'Ombros', ARRAY['Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Sente-se no banco de desenvolvimento militar com a barra na altura dos ombros e pegada pronada (palmas voltadas para frente). Dica: a pegada deve ser mais aberta que a largura dos ombros e criar um ângulo de 90 graus entre o antebraço e o braço quando a barra desce. Essa é a posição inicial.
Com a pegada correta, empurre a barra acima da cabeça travando os braços.
Desça a barra lentamente até a nuca enquanto inspira.
Suba a barra de volta à posição inicial enquanto expira.
Desça a barra lentamente até a posição inicial enquanto inspira. Isso constitui uma repetição.
Alterne desta forma até completar o número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Bradford_Rocky_Presses'),
  ('Prancha com Elevação de Glúteo (Butt-Ups)', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Assuma a posição de flexão, mas com os cotovelos no chão e apoiado nos antebraços. Os braços devem estar dobrados em um ângulo de 90 graus.
Curve levemente as costas para cima, em vez de mantê-las completamente retas.
Eleve o glúteo em direção ao teto, contraindo o abdômen com força para aproximar as costelas dos quadris. Você chegará a uma posição de ponte elevada. Expire ao realizar esta parte do movimento.
Desça lentamente até a posição inicial enquanto inspira. Dica: não deixe as costas afundarem.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Butt-Ups'),
  ('Ponte de Glúteo', 'Glúteos', ARRAY['Posterior']::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de costas no chão com as mãos ao lado do corpo e os joelhos flexionados. Os pés devem estar posicionados aproximadamente na largura dos ombros. Essa é a posição inicial.
Empurrando principalmente com os calcanhares, levante os quadris do chão mantendo as costas retas. Expire ao realizar esta parte do movimento e segure no topo por um segundo.
Volte lentamente à posição inicial enquanto inspira.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Butt_Lift_Bridge'),
  ('Crucifixo na Máquina (Peck Deck)', 'Peito', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina com as costas apoiadas no encosto.
Segure as manoplas. Dica: os braços superiores devem estar paralelos ao chão; ajuste a máquina conforme necessário. Essa é a posição inicial.
Junte as manoplas lentamente, contraindo o peitoral ao centro. Expire durante esta parte do movimento e segure a contração por um segundo.
Retorne lentamente à posição inicial enquanto inspira, até que os músculos do peitoral estejam completamente alongados.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Butterfly'),
  ('Supino no Cabo', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Ajuste o peso adequadamente e sente-se segurando as manoplas. Os braços superiores devem estar a aproximadamente 45 graus em relação ao corpo, com a cabeça e o peito erguidos. Os cotovelos devem estar flexionados em torno de 90 graus. Essa é a posição inicial.
Inicie estendendo os cotovelos, pressionando as manoplas juntas diretamente à sua frente. Mantenha as escápulas retraídas durante o movimento.
Após uma pausa na extensão completa, retorne à posição inicial mantendo a tensão nos cabos.
Você também pode executar este movimento com as costas afastadas do encosto, em versão inclinada, declinada ou alternando os braços.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Chest_Press'),
  ('Crossover no Cabo', 'Peito', ARRAY['Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Para assumir a posição inicial, posicione as polias na posição mais alta (acima da cabeça), selecione a carga e segure uma manopla em cada mão.
Avance um passo à frente, entre as polias, trazendo os braços juntos à sua frente. O tronco deve ter uma leve inclinação para frente a partir da cintura. Essa é a posição inicial.
Com uma leve flexão nos cotovelos para evitar sobrecarga no tendão do bíceps, abra os braços para os lados em um arco amplo até sentir o alongamento no peitoral. Inspire ao realizar esta parte do movimento. Dica: ao longo do movimento, os braços e o tronco devem permanecer estáticos; o movimento deve ocorrer apenas na articulação do ombro.
Retorne os braços à posição inicial enquanto expira, usando o mesmo arco de movimento.
Segure por um segundo na posição inicial e repita pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Crossover'),
  ('Abdominal no Cabo', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Ajoelhe-se abaixo de uma polia alta com acessório de corda.
Segure a corda e traga-a para baixo até as mãos ficarem ao lado do rosto.
Flexione levemente os quadris e permita que o peso hiperestenda a lombar. Essa é a posição inicial.
Com os quadris estáticos, flexione o tronco na cintura contraindo o abdômen de modo que os cotovelos se movam em direção ao meio das coxas. Expire ao realizar esta parte do movimento e segure a contração por um segundo.
Retorne lentamente à posição inicial enquanto inspira. Dica: mantenha tensão constante no abdômen durante todo o movimento. Não escolha uma carga tão pesada que a lombar assuma o trabalho principal.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Crunch'),
  ('Levantamento Terra no Cabo', 'Quadríceps', ARRAY['Antebraço','Glúteos','Posterior','Costas']::text[], 'Cabo', 'Força', 'Iniciante', 'Mova os cabos para a base das torres e selecione a carga adequada. Fique diretamente entre as colunas.
Para iniciar, agache flexionando quadril e joelhos até alcançar as manoplas.
Após segurá-las, inicie a subida. Empurrando com os calcanhares, estenda quadril e joelhos mantendo as mãos penduradas ao lado do corpo. Mantenha a cabeça e o peito erguidos durante todo o movimento.
Após atingir a posição ereta completa, retorne à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Deadlifts'),
  ('Rosca Martelo no Cabo com Corda', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Fixe o acessório de corda na polia baixa e fique de frente para o aparelho, a cerca de 30 cm de distância.
Segure a corda com pegada neutra (palmas voltadas uma para a outra) e fique em pé, mantendo a curvatura natural das costas e o tronco estático.
Mantenha os cotovelos próximos ao corpo e fixos durante todo o movimento. Dica: apenas os antebraços devem se mover; os braços superiores ficam parados. Essa é a posição inicial.
Usando os bíceps, puxe os braços para cima enquanto expira até os bíceps tocarem os antebraços. Dica: lembre-se de manter os cotovelos próximos ao corpo e os braços superiores estáticos.
Após uma contração de 1 segundo, espremendo os bíceps, desça o peso lentamente até a posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Hammer_Curls_-_Rope_Attachment'),
  ('Adução de Quadril no Cabo', 'Quadríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Fique de frente para uma polia baixa, com uma perna próxima à polia e a outra afastada.
Prenda o tornozeleira ao cabo e também ao tornozelo da perna mais próxima à polia.
Dê um passo para fora, afastando-se da pilha de pesos, com uma postura ampla, e segure a barra do aparelho de cabo.
Apoie-se na perna sem tornozeleira (a perna afastada) e deixe a perna com a tornozeleira ser puxada em direção à polia baixa. Essa é a posição inicial.
Execute o movimento cruzando a perna com a tornozeleira à frente da outra perna, usando os adutores para aduzir o quadril. Expire durante esta parte do movimento.
Retorne lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado e então repita o movimento com a perna oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Hip_Adduction'),
  ('Puxada Inclinada no Cabo', 'Costas', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Deite em um banco inclinado de costas para uma polia alta com acessório de barra reta.
Segure o acessório de barra reta acima da cabeça com pegada pronada (palmas para baixo) na largura dos ombros e estenda os braços à frente. A barra deve ficar a cerca de 5 cm das coxas superiores. Essa é a posição inicial.
Mantendo os braços superiores estáticos, eleve os braços em semicírculo até a barra ficar diretamente acima da cabeça. Inspire durante esta parte do movimento.
Desça lentamente à posição inicial usando o dorsal e segure a contração ao chegar lá. Expire durante a execução deste movimento.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Incline_Pushdown'),
  ('Extensão de Tríceps Inclinada no Cabo', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Deite em um banco inclinado de costas para uma polia alta com acessório de barra reta.
Segure o acessório de barra reta acima da cabeça com pegada pronada (palmas para baixo) fechada (menos que a largura dos ombros) e mantenha os cotovelos próximos ao corpo. Os braços superiores devem formar aproximadamente 25 graus em relação ao chão.
Mantendo os braços superiores estáticos, estenda os braços contraindo o tríceps. Expire durante esta parte do movimento e segure a contração por um segundo.
Desça lentamente à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Incline_Triceps_Extension'),
  ('Rotação Interna no Cabo', 'Ombros', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se de lado a uma polia baixa (com as pernas estendidas à frente ou cruzadas) e segure o acessório de manopla simples com o braço mais próximo ao cabo. Dica: se for possível ajustar a altura da polia, use um banco plano para se sentar.
Posicione o cotovelo próximo ao corpo com flexão de 90° e o antebraço apontando em direção à polia. Essa é a posição inicial.
Puxe o acessório em direção ao corpo realizando a rotação interna do ombro até o antebraço cruzar o abdômen, descrevendo um semicírculo imaginário. Dica: o antebraço deve estar perpendicular ao tronco o tempo todo.
Retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado e então repita o movimento com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Internal_Rotation'),
  ('Cruz de Ferro no Cabo', 'Peito', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione as polias na posição alta, selecione a carga e segure uma manopla em cada mão.
Fique diretamente entre as duas polias com os braços estendidos para os lados. Mantenha a cabeça e o peito erguidos enquanto os braços formam um "T". Essa é a posição inicial.
Mantendo os cotovelos estendidos, puxe os braços diretamente para os lados do corpo.
Retorne os braços à posição inicial após uma pausa na contração máxima.
Continue o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Iron_Cross'),
  ('Golpe de Judô no Cabo', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Fixe o acessório de corda na torre e posicione o cabo na polia mais baixa. Fique de lado para o cabo com postura ampla e segure a corda com as duas mãos.
Gire o corpo para longe da polia, trazendo a corda sobre o ombro como se fosse executar um golpe de judô.
Transfira o peso entre os pés ao girar e flexionar o tronco para frente, puxando o cabo para baixo.
Retorne à posição inicial e repita até a falha.
Em seguida, reposicione-se e repita a sequência do lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Judo_Flip'),
  ('Extensão de Tríceps Deitado na Polia', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Deite-se em um banco plano e segure a barra reta conectada à polia baixa com uma pegada fechada e pronada. Dica: A maneira mais fácil é pedir para alguém lhe entregar a barra enquanto você já está deitado.
Com os braços estendidos, posicione a barra acima do seu tórax. Os braços e o tórax devem formar um ângulo de 90 graus. Esta é a posição inicial.
Desça a barra flexionando os cotovelos, mantendo os braços imóveis e os cotovelos para dentro. Vá até a barra tocar levemente a testa. Inspire ao executar essa fase do movimento.
Contraia o tríceps ao elevar a barra de volta à posição inicial. Expire ao executar essa fase.
Mantenha a contração por um segundo na posição contraída e repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Lying_Triceps_Extension'),
  ('Extensão de Tríceps Unilateral na Polia', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Com a mão direita, segure o handle individual preso à polia alta com uma pegada supinada (palma virada para cima). Fique posicionado diretamente na frente da pilha de pesos.
Puxe o handle para baixo até que o braço e o cotovelo estejam travados ao lado do corpo. O braço e o antebraço devem formar um ângulo agudo (menos de 90 graus). Deixe o outro braço ao lado da cintura e posicione uma perna à frente da outra para melhor equilíbrio. Esta é a posição inicial.
Contrayendo o tríceps, empurre o handle para baixo até o braço ficar completamente estendido. Expire ao executar o movimento. Dica: Apenas o antebraço deve se mover — o braço deve permanecer fixo o tempo todo.
Contraia o tríceps e segure por um segundo na posição contraída.
Retorne o handle lentamente à posição inicial.
Repita pelo número de repetições indicado e execute o mesmo movimento com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_One_Arm_Tricep_Extension'),
  ('Rosca Scott na Polia', 'Bíceps', ARRAY['Antebraço']::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione o banco Scott a aproximadamente 60 cm na frente do aparelho de polia.
Conecte a barra reta na polia baixa.
Sente-se no banco Scott com os cotovelos e a parte superior dos braços apoiados sobre o suporte e peça a alguém que lhe entregue a barra.
Segure a barra e estenda completamente os braços sobre o apoio do banco Scott. Esta é a posição inicial.
Puxe o peso em direção aos ombros e contraia o bíceps com força no topo do movimento. Expire ao executar o movimento e segure por um segundo no topo.
Desça o peso lentamente até a posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Preacher_Curl'),
  ('Crucifixo Posterior na Polia', 'Ombros', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Ajuste as polias na altura adequada e selecione o peso. As polias devem ficar acima da cabeça.
Pegue a polia esquerda com a mão direita e a polia direita com a mão esquerda, cruzando-as na frente do corpo. Esta é a posição inicial.
Inicie o movimento abrindo os braços para trás e para os lados, mantendo-os estendidos durante toda a execução.
Faça uma pausa ao final do movimento antes de retornar os handles à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Rear_Delt_Fly'),
  ('Abdominal Inverso na Polia', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Encaixe a tornozeleira na polia baixa e posicione um colchonete no chão na frente dela.
Sente-se com os pés voltados para a polia e prenda o cabo às tornozeleiras.
Deite-se, eleve as pernas e dobre os joelhos a 90 graus. As pernas e o cabo devem estar alinhados. Se não estiverem, ajuste a polia para cima ou para baixo até alinhar.
Com as mãos atrás da cabeça, traga os joelhos em direção ao tórax e eleve os quadris do chão.
Faça uma pausa e, de forma lenta e controlada, abaixe os quadris e retorne as pernas à posição inicial com os joelhos a 90 graus. Mantenha tensão no abdômen na posição de descanso.
Repita o movimento até a falha.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Reverse_Crunch'),
  ('Extensão de Tríceps Acima da Cabeça na Polia com Corda', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte a corda na polia baixa do aparelho.
Segure a corda com as duas mãos e estenda os braços diretamente acima da cabeça com pegada neutra (palmas voltadas uma para a outra). Os cotovelos devem estar próximos da cabeça e os braços perpendiculares ao chão, com os nós dos dedos apontando para o teto. Esta é a posição inicial.
Desça a corda atrás da cabeça lentamente, mantendo os braços imóveis. Inspire ao executar esse movimento e faça uma pausa quando o tríceps estiver completamente alongado.
Retorne à posição inicial contraindo o tríceps ao expirar.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Rope_Overhead_Triceps_Extension'),
  ('Remada com Corda para Deltoide Posterior', 'Ombros', ARRAY['Bíceps','Costas']::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se na mesma posição utilizada para a remada sentada na polia baixa.
Conecte a corda à polia e segure-a com pegada pronada. Os braços devem estar estendidos e paralelos ao chão, com os cotovelos abertos para os lados.
Mantenha a lombar ereta e recue o quadril levemente de modo que os joelhos fiquem ligeiramente flexionados. Esta é a posição inicial.
Puxe o cabo em direção ao peito superior, logo abaixo do pescoço, mantendo os cotovelos elevados e abertos para os lados. Continue o movimento ao expirar até os cotovelos passarem levemente atrás do tronco. Dica: Mantenha os braços horizontais, perpendiculares ao tronco e paralelos ao chão durante todo o movimento.
Retorne à posição inicial com os braços estendidos e os ombros projetados para a frente. Inspire ao executar essa fase.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Rope_Rear-Delt_Rows'),
  ('Rotação Russa na Polia', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte um handle padrão e posicione a polia na altura do meio da torre.
Deite-se sobre uma bola de estabilidade perpendicularmente ao cabo e segure o handle com uma mão. Você deve estar a aproximadamente um braço de distância da polia, com tensão do peso no cabo.
Segure o handle com as duas mãos e estenda completamente os braços acima do peito. As mãos devem estar alinhadas com a polia. Se não estiverem, ajuste a polia até que estejam.
Mantenha os quadris elevados e o abdômen contraído. Gire o tronco para o lado oposto à polia em uma rotação de um quarto de volta. O corpo deve estar reto da cabeça até os joelhos.
Faça uma pausa e, de forma lenta e controlada, retorne à posição inicial. Mantenha a tensão lateral no cabo na posição de descanso.
Repita o movimento até a falha.
Em seguida, reposicione-se e repita a mesma série de movimentos pelo lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Russian_Twists'),
  ('Abdominal Sentado na Polia', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se em um banco plano com as costas voltadas para a polia alta.
Segure a corda conectada à polia alta com as duas mãos (palmas voltadas uma para a outra) e posicione as mãos firmemente sobre os ombros. Dica: Permita que o peso hiperestenda levemente a lombar. Esta é a posição inicial.
Com o quadril fixo, flexione o tronco de modo que os cotovelos se aproximem dos quadris. Expire ao executar esse passo.
Ao inspirar, retorne lentamente à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Seated_Crunch'),
  ('Elevação Lateral Sentado na Polia', 'Ombros', ARRAY['Costas']::text[], 'Cabo', 'Força', 'Iniciante', 'Fique em pé no meio de duas polias baixas posicionadas opostas entre si e coloque um banco plano logo atrás de você (perpendicular ao seu corpo; a extremidade estreita do banco deve ficar atrás de você). Selecione o peso em cada polia.
Sente-se na borda do banco com os pés posicionados à frente dos joelhos.
Incline-se levemente para a frente mantendo as costas retas e apoie o tronco nas coxas.
Peça a alguém que lhe entregue os handles. Segure a polia esquerda com a mão direita e a polia direita com a mão esquerda após selecionar o peso. Os cabos devem passar por baixo dos joelhos, com os braços estendidos e as palmas voltadas uma para a outra, com leve flexão nos cotovelos. Esta é a posição inicial.
Mantendo os braços semiflexionados, eleve-os lateralmente até ficarem paralelos ao chão e na altura dos ombros. Expire durante a execução e segure a contração por um segundo.
Abaixe os braços lentamente à posição inicial ao inspirar.
Repita pelo número de repetições indicado. Dica: Mantenha os braços perpendiculares ao tronco e o ângulo do cotovelo fixo (entre 10 e 30 graus) durante todo o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Seated_Lateral_Raise'),
  ('Desenvolvimento na Polia', 'Ombros', ARRAY['Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione os cabos na parte inferior das torres e selecione o peso adequado.
Fique em pé diretamente entre os suportes. Segure os cabos na altura dos ombros com as palmas voltadas para a frente. Esta é a posição inicial.
Mantendo a cabeça e o peito elevados, empurre os handles diretamente acima da cabeça, estendendo os cotovelos.
Após uma breve pausa no topo, retorne à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Shoulder_Press'),
  ('Encolhimento de Ombros na Polia', 'Costas', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Segure a barra reta conectada à polia baixa com uma pegada na largura dos ombros ou levemente mais aberta, com as palmas voltadas para baixo.
Fique em pé ereto próximo à polia com os braços estendidos à frente segurando a barra. Esta é a posição inicial.
Eleve os ombros o mais alto possível ao expirar. Mantenha a contração no topo por um segundo. Dica: Os braços devem permanecer estendidos o tempo todo. Não utilize o bíceps para auxiliar no movimento — apenas os ombros devem se mover.
Abaixe a barra de volta à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Shrugs'),
  ('Rosca de Punho na Polia', 'Antebraço', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione um banco plano na frente da polia baixa com a barra reta conectada.
Segure a barra com uma pegada supinada (palmas para cima) na largura dos ombros ou mais fechada e apoie os antebraços sobre as coxas. Os punhos devem ultrapassar ligeiramente os joelhos.
Flexione os punhos para cima ao expirar. Mantenha a contração por um segundo.
Abaixe os punhos lentamente à posição inicial ao inspirar.
Os antebraços devem permanecer fixos — apenas os punhos executam o movimento.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cable_Wrist_Curl'),
  ('Encolhimento de Ombros na Máquina de Panturrilha', 'Costas', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione-se na máquina de panturrilha de modo que os suportes fiquem sobre os ombros. O tronco deve estar reto e os braços estendidos ao lado do corpo. Esta é a posição inicial.
Eleve os ombros em direção às orelhas ao expirar e mantenha a contração por um segundo completo.
Retorne lentamente à posição inicial ao inspirar.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf-Machine_Shoulder_Shrug'),
  ('Pressão de Panturrilha', 'Panturrilha', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste o assento de modo que as pernas fiquem levemente flexionadas na posição inicial. A planta dos pés deve estar firmemente apoiada na plataforma.
Selecione o peso adequado e segure as alças. Esta é a posição inicial.
Estenda os joelhos apenas o suficiente para tirar levemente o peso da pilha. O tornozelo deve estar totalmente flexionado, com os dedos apontando para cima. Execute o movimento pressionando a plataforma para baixo pela planta dos pés o máximo possível.
Após uma breve pausa, inverta o movimento e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf_Press'),
  ('Elevação de Panturrilha no Leg Press', 'Panturrilha', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'No leg press, sente-se na máquina e posicione as pernas na plataforma à frente com os pés na largura dos ombros.
Solte as travas de segurança e empurre a plataforma até as pernas ficarem completamente estendidas sem travar os joelhos. (Observação: em alguns aparelhos é possível manter as travas ativas por maior segurança — utilize essa opção se disponível.) O tronco e as pernas devem formar um ângulo de 90 graus. Posicione a ponta dos pés e a planta na parte inferior da plataforma, com os calcanhares fora dela. Os pés podem ficar para frente, para fora ou para dentro conforme a orientação do exercício. Esta é a posição inicial.
Empurre a plataforma elevando os calcanhares ao expirar, estendendo os tornozelos o máximo possível e contraindo as panturrilhas. Mantenha os joelhos imóveis e sem flexão. Segure a posição contraída por um segundo antes de descer.
Retorne lentamente à posição inicial ao inspirar, abaixando os calcanhares até sentir o alongamento nas panturrilhas.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf_Press_On_The_Leg_Press_Machine'),
  ('Elevação de Panturrilha sobre o Halter', 'Panturrilha', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Segure em algum objeto estável para equilíbrio e apoie o pé sobre a parte da barra do halter — de preferência um halter com anilhas redondas, pois ele rola e exige maior estabilização, aumentando a eficácia do exercício.
Incline levemente o pé para a frente para obter um bom alongamento da panturrilha. Esta é a posição inicial.
Eleve a panturrilha rolando o pé por cima da barra até obter uma extensão completa. Expire durante o movimento. Contraia a panturrilha com força no topo e segure por um segundo. Dica: Ao subir, role levemente o halter para trás.
Ao inspirar, role o halter levemente para a frente ao descer para obter um melhor alongamento.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf_Raise_On_A_Dumbbell'),
  ('Elevação de Panturrilha com Elástico', 'Panturrilha', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Pegue um elástico de exercício e fique em pé sobre ele com os dedos dos pés, certificando-se de que o comprimento do elástico entre o pé e os braços seja igual dos dois lados.
Segurando as alças do elástico, eleve os braços ao lado da cabeça como se fosse executar um desenvolvimento. As palmas devem estar voltadas para a frente, com os cotovelos flexionados e abertos para os lados. Esse movimento cria tensão no elástico. Esta é a posição inicial.
Mantendo as mãos ao lado da cabeça, suba na ponta dos pés ao expirar e contraia as panturrilhas com força no topo do movimento.
Após uma contração de um segundo, desça lentamente à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf_Raises_-_With_Bands'),
  ('Alongamento de Panturrilha com Antebraços na Parede', 'Panturrilha', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé de frente para a parede a alguns passos de distância.
Apoie-se na parede colocando o peso nos antebraços.
Tente manter os calcanhares no chão. Segure por 10 a 20 segundos. Você pode se afastar ou se aproximar da parede para aumentar ou diminuir a intensidade do alongamento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf_Stretch_Elbows_Against_Wall'),
  ('Alongamento de Panturrilha com Mãos na Parede', 'Panturrilha', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé de frente para a parede a alguns passos de distância, com os pés em posição alternada — um pé à frente do outro.
Incline-se para a frente e apoie as mãos na parede, mantendo calcanhar, quadril e cabeça alinhados.
Tente manter o calcanhar no chão. Segure por 10 a 20 segundos e troque o lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calf_Stretch_Hands_Against_Wall'),
  ('Liberação Miofascial de Panturrilhas (Rolo de Espuma)', 'Panturrilha', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Sente-se no chão e posicione o rolo de espuma abaixo da perna. A outra perna pode ser cruzada sobre a primeira ou ficar apoiada no chão, suportando parte do peso. Esta é a posição inicial.
Coloque as mãos ao lado ou levemente atrás do corpo e pressione para elevar os quadris do chão, transferindo o peso para a panturrilha. Role da região abaixo do joelho até acima do tornozelo, pausando por 10 a 30 segundos nos pontos de tensão. Repita com a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Calves-SMR'),
  ('Levantamento Terra no Aparelho de Carro', 'Quadríceps', ARRAY['Antebraço','Glúteos','Posterior','Costas']::text[], 'Outro', 'Força', 'Intermediário', 'Este aparelho de evento normalmente possui handles de pegada neutra, mas alguns têm uma barra reta que pode ser abordada como um levantamento terra convencional. O aparelho pode ser carregado com um veículo ou outros objetos pesados, como pneus de trator ou barris.
Posicione-se no centro dos handles se você for mais forte no agachamento, ou um pouco recuado se for mais forte no levantamento terra. Os pés devem estar na largura do quadril. Flexione o quadril para segurar os handles. Com os pés e a pegada posicionados, inspire fundo e desça os quadris flexionando os joelhos.
Olhe para a frente, mantenha o peito elevado e a coluna arqueada, e comece a empurrar o chão com os calcanhares para mover o peso para cima. À medida que o peso sobe, junte as escápulas e empurre o quadril para a frente.
Abaixe o peso flexionando o quadril e guiando-o até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Car_Deadlift'),
  ('Volante (Car Drivers)', 'Ombros', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Em pé com o tronco ereto, segure um anilha com as duas mãos nas posições 3 e 9 horas. As palmas devem estar voltadas uma para a outra e os braços completamente estendidos à frente. Esta é a posição inicial.
Inicie o movimento girando o anilha o máximo possível para um lado, como se estivesse virando o volante de um carro.
Inverta o movimento, girando o anilha até o lado oposto.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Car_Drivers'),
  ('Passada Lateral Cruzada (Carioca)', 'Quadríceps', ARRAY['Abdômen','Glúteos','Panturrilha','Posterior']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Comece com os pés levemente afastados e o braço esquerdo elevado em uma posição atlética e relaxada.
Com o pé direito, dê um passo rápido atrás do esquerdo e puxe o joelho para cima.
Suba os braços novamente ao puxar o joelho direito, certificando-se de que ele suba e desça em linha reta. Evite girar os pés durante o movimento e continue olhando para a frente enquanto se desloca lateralmente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Carioca_Quick_Step'),
  ('Alongamento do Gato', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Posicione-se no chão em quatro apoios (mãos e joelhos).
Contraia o abdômen, arredonde a coluna, a lombar, os ombros e o pescoço, deixando a cabeça cair.
Segure por 15 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cat_Stretch'),
  ('Arremesso Acima da Cabeça com Bola Medicinal', 'Costas', ARRAY['Abdômen','Peito','Ombros']::text[], 'Bola', 'Cardio', 'Iniciante', 'Comece em pé de frente para uma parede ou parceiro.
Com as duas mãos, posicione a bola atrás da cabeça, alongando o máximo possível, e arremesse-a com força para a frente.
Siga o movimento do arremesso e esteja preparado para receber o rebote. Se estiver arremessando contra a parede, fique próximo o suficiente para receber a bola e mire um pouco acima do que faria com um parceiro.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Catch_and_Overhead_Throw'),
  ('Extensão de Tríceps com Correntes e Handle', 'Tríceps', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Você precisará de dois handles de cabo, um banco plano e correntes para este exercício. Prenda o meio das correntes nos handles e posicione-se no banco plano. Os cotovelos devem estar apontados diretamente para cima.
Estenda os cotovelos mantendo os braços imóveis e os punhos pronados.
Faça uma pausa na extensão completa e inverta o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chain_Handle_Extension'),
  ('Supino com Correntes', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Conecte as correntes nos handles de cabo. Posicione-se no banco plano da mesma forma que no supino com halter. Os punhos devem estar pronados e os braços perpendiculares ao chão. Esta é a posição inicial.
Abaixe as correntes flexionando os cotovelos, deixando parte delas pousar no chão.
Continue até o cotovelo formar um ângulo de 90 graus e, em seguida, inverta o movimento estendendo os cotovelos até a extensão completa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chain_Press'),
  ('Alongamento de Perna Estendida na Cadeira', 'Posterior', ARRAY['Quadríceps']::text[], 'Outro', 'Alongamento', 'Iniciante', 'Sente-se ereto em uma cadeira e segure as laterais do assento.
Eleve uma perna, estendendo o joelho e flexionando o tornozelo.
Mova lentamente essa perna para o lado o máximo possível, depois retorne ao centro e abaixe.
Repita com a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chair_Leg_Extended_Stretch'),
  ('Alongamento de Lombar na Cadeira', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se ereto em uma cadeira.
Incline-se para um lado com o braço esticado acima da cabeça. Você pode segurar a cadeira com a mão livre.
Segure por 10 segundos e repita para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chair_Lower_Back_Stretch'),
  ('Agachamento na Cadeira (Com Barra)', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a barra na altura adequada ao seu corpo. Com a barra carregada, passe por baixo dela e posicione-a sobre a parte posterior dos ombros.
Segure a barra com as mãos voltadas para a frente, destrave-a e retire-a do suporte estendendo as pernas.
Avance os pés cerca de 45 cm à frente da barra. Posicione os pés na largura dos ombros com os dedos levemente apontados para fora. Olhe sempre para a frente e mantenha a coluna neutra ou levemente arqueada. Esta é a posição inicial.
Desça lentamente flexionando os joelhos, mantendo a postura ereta e a cabeça erguida. Continue descendo até o ângulo entre a coxa e a perna ultrapassar os 90 graus.
Suba de volta ao expirar, empurrando o chão com os calcanhares, estendendo os joelhos e retornando à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chair_Squat'),
  ('Alongamento de Parte Superior do Corpo na Cadeira', 'Ombros', ARRAY['Bíceps','Peito']::text[], 'Outro', 'Alongamento', 'Iniciante', 'Sente-se na borda de uma cadeira e segure o encosto.
Estique os braços, mantenha as costas retas e puxe o tronco para a frente até sentir o alongamento. Segure por 20 a 30 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chair_Upper_Body_Stretch'),
  ('Alongamento de Peitoral e Deltóide Anterior', 'Peito', ARRAY['Ombros']::text[], 'Outro', 'Alongamento', 'Iniciante', 'Comece em pé com as pernas juntas segurando um bastão ou cabo de vassoura.
Segure o bastão com uma pegada um pouco mais aberta que a largura dos ombros e mantenha-o à frente com as palmas voltadas para baixo.
Eleve cuidadosamente o bastão para cima e para trás da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chest_And_Front_Of_Shoulder_Stretch'),
  ('Passe de Peito a Partir da Posição de Três Apoios', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Comece na posição de três apoios, agachado com as costas retas e uma mão no chão. Posicione a bola medicinal diretamente à sua frente.
Para iniciar, dê o primeiro passo enquanto puxa a bola para o peito, posicionando as duas mãos para o arremesso.
Ao executar o segundo passo, solte a bola explosivamente para a frente com o máximo de força possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chest_Push_from_3_point_stance'),
  ('Passe de Peito com Bola Medicinal (Resposta Múltipla)', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Comece ajoelhado de frente para uma parede ou parceiro. Segure a bola com as duas mãos pressionada contra o peito.
Execute o passe explodindo para a frente e para fora com os quadris enquanto empurra a bola com o máximo de força possível.
Siga o movimento caindo para a frente e apoie-se com as mãos.
Retorne imediatamente à posição ereta. Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chest_Push_multiple_response'),
  ('Passe de Peito com Bola Medicinal (Resposta Única)', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Comece ajoelhado segurando a bola medicinal com as duas mãos pressionada contra o peito.
Execute o passe explodindo para a frente e para fora com os quadris enquanto empurra a bola o máximo possível.
Siga o movimento caindo para a frente e apoie-se com as mãos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chest_Push_single_response'),
  ('Passe de Peito com Arrancada', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Comece em posição atlética com os joelhos flexionados, quadril recuado e costas retas. Segure a bola medicinal próxima às pernas. Esta é a posição inicial.
Ao dar o primeiro passo, traga a bola medicinal para o peito.
Ao dar o segundo passo, empurre a bola explosivamente para a frente e, imediatamente após o lançamento, sprint por 10 metros. Se você for rápido o suficiente, pode até pegar seu próprio passe!', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chest_Push_with_Run_Release'),
  ('Alongamento de Peitoral na Bola de Estabilidade', 'Peito', ARRAY[]::text[], 'Bola', 'Alongamento', 'Iniciante', 'Fique em quatro apoios ao lado de uma bola de exercício.
Apoie os cotovelos sobre a bola, mantendo o braço aberto para o lado. Esta é a posição inicial.
Abaixe o tronco em direção ao chão, mantendo o cotovelo sobre a bola. Segure o alongamento por 20 a 30 segundos e repita com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chest_Stretch_on_Stability_Ball'),
  ('Postura da Criança', 'Costas', ARRAY['Glúteos']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em quatro apoios e avance as mãos à sua frente.
Abaixe os glúteos até sentar sobre os calcanhares. Deixe os braços deslizarem pelo chão enquanto você senta para trás e alonga toda a coluna.
Ao se assentar sobre os calcanhares, posicione as mãos ao lado dos pés e relaxe. "Respire" nas costas e apoie a testa no chão. Evite esta posição se tiver problemas nos joelhos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Childs_Pose'),
  ('Barra Fixa Supinada', 'Costas', ARRAY['Bíceps','Antebraço']::text[], 'Corpo', 'Força', 'Iniciante', 'Segure a barra com as palmas voltadas para o tronco e com uma pegada mais fechada que a largura dos ombros.
Com os dois braços estendidos segurando a barra na largura escolhida, mantenha o tronco o mais reto possível, crie uma curvatura natural na lombar e projete o peito para a frente. Esta é a posição inicial. Dica: Manter o tronco reto maximiza a estimulação do bíceps e minimiza o envolvimento das costas.
Ao expirar, suba o tronco até que a cabeça fique na altura da barra. Concentre-se em utilizar os bíceps para executar o movimento e mantenha os cotovelos próximos ao corpo. Dica: O tronco deve permanecer estático no espaço — apenas os braços devem se mover. Os antebraços não devem fazer nada além de segurar a barra.
Após um segundo de contração do bíceps na posição contraída, desça lentamente o tronco à posição inicial com os braços completamente estendidos. Inspire ao executar essa fase.
Repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chin-Up'),
  ('Alongamento Queixo ao Peito', 'Ombros', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se no chão com as costas eretas.
Coloque as duas mãos na parte de trás da cabeça, dedos entrelaçados, polegares apontando para baixo e cotovelos apontando para frente. Puxe a cabeça lentamente em direção ao peito. Mantenha por 20 a 30 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Chin_To_Chest_Stretch'),
  ('Circus Bell', 'Ombros', ARRAY['Antebraço','Glúteos','Posterior','Costas','Tríceps']::text[], 'Outro', 'Força', 'Avançado', 'O Circus Bell é um halter gigante com cabo grosso. Comece com o halter entre os pés e segure o cabo com as duas mãos.
Faça o clean do halter estendendo os quadris e joelhos para levá-lo até o ombro desejado, soltando a mão de apoio.
Certifique-se de encaixar uma das cabeças do halter atrás do ombro para não perder o equilíbrio. Para elevá-lo acima da cabeça, flexione levemente os joelhos e, em seguida, empurre com força para cima enquanto estende o halter acima da cabeça, inclinando o corpo levemente para o lado oposto ao fazê-lo.
Guie o Circus Bell de volta ao chão com cuidado, mantendo o controle o máximo possível. É recomendável executar esse exercício sobre um tapete de borracha espesso para não danificar o piso.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Circus_Bell'),
  ('Clean (Arranco Limpo)', 'Posterior', ARRAY['Panturrilha','Antebraço','Glúteos','Costas','Quadríceps','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Com a barra no chão próxima às canelas, pegue-a com pegada pronada (ou em gancho), ligeiramente fora da largura das pernas. Agache-se com o peso concentrado nos calcanhares, costas retas, cabeça olhando para frente, peito aberto e ombros levemente à frente da barra. Essa é a posição inicial.

Inicie o primeiro puxão empurrando pelos calcanhares e estendendo os joelhos. O ângulo das costas deve permanecer o mesmo e os braços devem continuar retos. Mova a barra com controle até passá-la acima dos joelhos.
Em seguida vem o segundo puxão, a principal fonte de aceleração do clean. Quando a barra se aproximar da meia coxa, comece a estender os quadris. Em um movimento semelhante a um salto, acelere estendendo quadris, joelhos e tornozelos, usando a velocidade para impulsionar a barra para cima. Não há necessidade de puxar ativamente com os braços para acelerar o peso; ao final do segundo puxão, o corpo deve estar totalmente estendido, levemente inclinado para trás, com os braços ainda estendidos.
Ao atingir a extensão completa, passe para o terceiro puxão encolhendo os ombros com força e flexionando os cotovelos para cima e para fora. No pico da extensão, puxe-se para baixo agressivamente, girando os cotovelos sob a barra. Receba a barra na posição de agachamento frontal — a profundidade depende da altura da barra ao final do terceiro puxão. A barra deve assentar nos ombros protraídos, tocando levemente a garganta com as mãos relaxadas. Continue descendo até a posição mais baixa do agachamento para facilitar a recuperação.
Recupere imediatamente empurrando pelos calcanhares, mantendo o tronco ereto e os cotovelos elevados. Continue até ficar totalmente em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean'),
  ('Levantamento Terra do Clean', 'Posterior', ARRAY['Antebraço','Glúteos','Costas','Quadríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé com a barra próxima às canelas. Os pés devem estar diretamente abaixo dos quadris, ligeiramente virados para fora. Segure a barra com pegada dupla pronada ou em gancho, na largura dos ombros. Agache-se até a barra. A coluna deve estar em extensão completa, com um ângulo de costas que posicione os ombros à frente da barra e as costas o mais verticais possível.
Comece a puxar a barra empurrando o chão pelos calcanhares. Conforme a barra sobe, mantenha o ângulo das costas constante. Abra os joelhos para os lados para mantê-los fora do caminho da barra.
Após a barra cruzar os joelhos, finalize o movimento empurrando os quadris em direção à barra até que quadris e joelhos estejam totalmente estendidos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean_Deadlift'),
  ('Puxada do Clean', 'Quadríceps', ARRAY['Antebraço','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Com a barra no chão próxima às canelas, pegue-a com pegada pronada ou em gancho, ligeiramente fora da largura das pernas. Agache-se com o peso concentrado nos calcanhares, costas retas, cabeça olhando para frente, peito aberto e ombros levemente à frente da barra. Essa é a posição inicial.
Inicie o primeiro puxão empurrando pelos calcanhares e estendendo os joelhos. O ângulo das costas deve permanecer o mesmo, os braços devem continuar retos e os cotovelos voltados para fora. Mova a barra com controle até passá-la acima dos joelhos.
Em seguida vem o segundo puxão, a principal fonte de aceleração do clean. Quando a barra se aproximar da meia coxa, comece a estender os quadris. Em um movimento semelhante a um salto, acelere estendendo quadris, joelhos e tornozelos, usando a velocidade para impulsionar a barra para cima. Não há necessidade de puxar ativamente com os braços para acelerar o peso; ao final do segundo puxão, o corpo deve estar totalmente estendido, levemente inclinado para trás, com os braços ainda estendidos. A extensão completa deve ser violenta e abrupta — não prolongue o movimento além do necessário.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean_Pull'),
  ('Encolhimento de Ombros do Clean', 'Costas', ARRAY['Antebraço','Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Comece com pegada dupla pronada ou em gancho na largura dos ombros, com a barra suspensa na altura da meia coxa. As costas devem estar retas e levemente inclinadas para frente.
Encolha os ombros em direção às orelhas. Embora esse exercício geralmente suporte cargas maiores do que o clean, evite sobrecarregar a ponto de comprometer a velocidade de execução.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean_Shrug'),
  ('Clean e Jerk', 'Ombros', ARRAY['Abdômen','Glúteos','Posterior','Costas','Quadríceps','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Com a barra no chão próxima às canelas, pegue-a com pegada pronada ou em gancho, ligeiramente fora da largura das pernas. Agache-se com o peso concentrado nos calcanhares, costas retas, cabeça olhando para frente, peito aberto e ombros levemente à frente da barra. Essa é a posição inicial.
Inicie o primeiro puxão empurrando pelos calcanhares e estendendo os joelhos. O ângulo das costas deve permanecer o mesmo e os braços devem continuar retos. Mova a barra com controle até passá-la acima dos joelhos.
Em seguida vem o segundo puxão, a principal fonte de aceleração do clean. Quando a barra se aproximar da meia coxa, comece a estender os quadris. Em um movimento semelhante a um salto, acelere estendendo quadris, joelhos e tornozelos, usando a velocidade para impulsionar a barra para cima. Não há necessidade de puxar ativamente com os braços; ao final do segundo puxão, o corpo deve estar totalmente estendido, levemente inclinado para trás, com os braços ainda estendidos.
Ao atingir a extensão completa, passe para o terceiro puxão encolhendo os ombros com força e flexionando os cotovelos para cima e para fora. No pico da extensão, puxe-se para baixo agressivamente, girando os cotovelos sob a barra. Receba a barra na posição de agachamento frontal — a profundidade depende da altura da barra ao final do terceiro puxão. A barra deve assentar nos ombros protraídos, tocando levemente a garganta com as mãos relaxadas. Continue descendo até o ponto mais baixo do agachamento para facilitar a recuperação.
Recupere imediatamente empurrando pelos calcanhares, mantendo o tronco ereto e os cotovelos elevados. Continue até ficar totalmente em pé.
A segunda fase é o jerk, que eleva a barra acima da cabeça. Com o peso assentado na frente dos ombros, inicie o mergulho: com os pés diretamente sob os quadris, flexione os joelhos sem recuar os quadris. Desça apenas levemente e reverta o movimento com a máxima potência possível.
Empurre pelos calcanhares gerando o máximo de velocidade e força possível, e afaste a cabeça do caminho da barra ao ela sair dos ombros.
Nesse momento em que os pés deixam o chão, posicione-os na posição de recepção o mais rápido possível. No breve instante em que os pés não estão em contato com a plataforma, o esforço do atleta em empurrar a barra para cima o empurrará para baixo. Os pés devem estar divididos — um à frente e um atrás. Receba a barra com os braços totalmente estendidos acima da cabeça. Retorne à posição em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean_and_Jerk'),
  ('Clean e Desenvolvimento', 'Ombros', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior','Costas','Quadríceps','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Adote uma postura com os pés na largura dos ombros, joelhos voltados para fora. Mantendo as costas planas, flexione joelhos e quadris para agarrar a barra com os braços totalmente estendidos e pegada pronada ligeiramente mais larga que a largura dos ombros. Aponte os cotovelos para fora. A barra deve estar próxima às canelas. Posicione os ombros sobre ou levemente à frente da barra. Estabeleça uma postura com as costas planas. Essa é a posição inicial.
Comece a puxar a barra estendendo os joelhos. Mova os quadris para frente e eleve os ombros no mesmo ritmo, mantendo o ângulo das costas constante; continue a puxar a barra para cima mantendo-a próxima ao corpo.
Quando a barra passar do joelho, estenda tornozelos, joelhos e quadris com força, semelhante a um salto. Ao fazer isso, continue a guiar a barra com as mãos, encolhendo os ombros e usando o impulso do movimento para puxar a barra o mais alto possível. A barra deve percorrer um trajeto próximo ao corpo, mantendo os cotovelos voltados para fora.
Na elevação máxima, os pés devem sair do chão e você deve começar a se puxar sob a barra. A mecânica pode variar levemente dependendo do peso usado. Desça em posição de agachamento enquanto se posiciona sob a barra.
Quando a barra atingir a altura máxima, gire os cotovelos para baixo e sob a barra. Encaixe a barra na frente dos ombros mantendo o tronco ereto e flexionando quadris e joelhos para absorver o peso.
Fique em pé na altura total, segurando a barra na posição do clean.
Sem mover os pés, faça o desenvolvimento da barra acima da cabeça ao expirar. Desça a barra de forma controlada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean_and_Press'),
  ('Clean nos Blocos', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Com a barra em caixas ou suportes na altura desejada, pegue-a com pegada pronada ou em gancho, ligeiramente fora da largura das pernas. Agache-se com o peso concentrado nos calcanhares, costas retas, cabeça olhando para frente, peito aberto e ombros levemente à frente da barra. Essa é a posição inicial.
Inicie o primeiro puxão empurrando pelos calcanhares e estendendo os joelhos. O ângulo das costas deve permanecer o mesmo e os braços devem continuar retos com os cotovelos voltados para fora.
Ao atingir a extensão completa, passe para a posição de recepção encolhendo os ombros com força e flexionando os cotovelos para cima e para fora. Puxe-se para baixo agressivamente, girando os cotovelos sob a barra. Receba a barra na posição de agachamento frontal — a profundidade depende da altura da barra ao final do terceiro puxão. A barra deve assentar nos ombros protraídos, tocando levemente a garganta com as mãos relaxadas. Continue descendo até o ponto mais baixo do agachamento para facilitar a recuperação.
Recupere imediatamente empurrando pelos calcanhares, mantendo o tronco ereto e os cotovelos elevados. Continue até ficar totalmente em pé. Retorne a barra aos blocos para a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clean_from_Blocks'),
  ('Flexão Relógio', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Intermediário', 'Deite-se de bruços no chão, apoiando o peso nas mãos e nos dedos dos pés.
Os braços devem estar totalmente estendidos com as mãos na largura dos ombros. Mantenha o corpo reto durante todo o movimento. Essa é a posição inicial.
Desça flexionando os cotovelos, abaixando o peito em direção ao chão.
Na posição mais baixa, reverta o movimento empurrando para cima pela extensão dos cotovelos o mais rápido possível até sair do chão. Tente "saltar" de 30 a 45 cm para um dos lados.
Ao acelerar para cima, afaste o pé externo da direção do movimento. Ao sair do chão, desloque o corpo cerca de 30 graus para a próxima repetição.
Retorne à posição inicial e repita o exercício, avançando ao redor até voltar ao ponto de partida.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Clock_Push-Up'),
  ('Supino com Barra Pegada Fechada', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Deite-se em um banco reto. Com pegada fechada (aproximadamente na largura dos ombros), retire a barra do suporte e segure-a diretamente acima de você com os braços travados. Essa é a posição inicial.
Ao inspirar, desça a barra lentamente até sentir o contato no meio do peito. Dica: ao contrário do supino convencional, mantenha os cotovelos sempre próximos ao tronco para maximizar o trabalho do tríceps.
Após uma breve pausa, leve a barra de volta à posição inicial ao expirar, empurrando com os músculos do tríceps. Trave os braços na posição contraída, segure por um segundo e comece a descer lentamente novamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_Barbell_Bench_Press'),
  ('Supino com Halter Pegada Fechada', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione um halter na vertical sobre um banco reto.
Garantindo que o halter permaneça firme no topo do banco, deite-se perpendicularmente ao banco com apenas os ombros apoiados na superfície. Os quadris devem estar abaixo do banco e as pernas dobradas com os pés firmemente no chão.
Segure o halter com as duas mãos e mantenha-o diretamente acima do peito com os braços estendidos. As palmas das mãos devem estar pressionando a parte inferior das laterais do halter. Essa é a posição inicial.
Inicie o movimento abaixando o halter em direção ao peito.
Retorne à posição inicial estendendo os cotovelos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_Dumbbell_Press'),
  ('Rosca Barra W Pegada Fechada com Elástico', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Prenda um elástico em cada extremidade da barra. Segure a barra, pisando no meio do elástico com um pé. Fique em pé com uma pegada supinada e fechada na Barra W. Os cotovelos devem estar próximos ao tronco. Essa é a posição inicial.
Mantendo os braços superiores fixos, flexione os cotovelos para executar a rosca. Expire ao levantar o peso.
Continue o movimento até os bíceps estarem totalmente contraídos e a barra na altura dos ombros. Segure a posição contraída por um segundo e contraia os bíceps com força.
Desça a barra lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_EZ-Bar_Curl_with_Band'),
  ('Supino Barra W Pegada Fechada', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Deite-se em um banco reto com a Barra W carregada com o peso adequado.
Com pegada fechada, levante a barra e segure-a diretamente acima do tronco com os cotovelos voltados para dentro. Os braços devem estar perpendiculares ao chão. Essa é a posição inicial.
Desça a barra até a parte inferior do peito ao inspirar. Mantenha os cotovelos voltados para dentro durante todo o movimento.
Usando o tríceps para empurrar a barra de volta, pressione-a até a posição inicial estendendo os cotovelos ao expirar.
Repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_EZ-Bar_Press'),
  ('Rosca Barra W Pegada Fechada', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando a Barra W pela pegada interna mais fechada. As palmas das mãos devem estar voltadas para frente e ligeiramente inclinadas para dentro devido ao formato da barra. Os cotovelos devem estar próximos ao tronco. Essa é a posição inicial.
Mantendo os braços superiores estacionários, faça a rosca levando o peso para cima enquanto contrai os bíceps ao expirar. Dica: apenas os antebraços devem se mover.
Continue o movimento até os bíceps estarem totalmente contraídos e a barra na altura dos ombros. Segure a posição contraída por um segundo e contraia os bíceps com força.
Desça a barra lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_EZ_Bar_Curl'),
  ('Puxada Frontal Pegada Fechada', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se na máquina de puxada com a barra larga presa à polia superior. Ajuste o apoio de joelhos da máquina de acordo com sua altura — ele impedirá que seu corpo seja levantado pela resistência presa à barra.
Segure a barra com as palmas voltadas para frente na pegada indicada. Nota sobre pegadas: para pegada aberta, as mãos devem estar mais largas que a largura dos ombros; para pegada média, na largura dos ombros; para pegada fechada, mais estreita que a largura dos ombros.
Com os dois braços estendidos à sua frente segurando a barra na largura escolhida, incline o tronco para trás cerca de 30 graus, curvando levemente a lombar e abrindo o peito. Essa é a posição inicial.
Ao expirar, puxe a barra para baixo até tocar a parte superior do peito, protraindo os ombros e puxando os braços para baixo e para trás. Dica: concentre-se em apertar os músculos das costas ao atingir a posição totalmente contraída. O tronco deve permanecer estático — apenas os braços devem se mover. Os antebraços não devem fazer nada além de segurar a barra; portanto, não tente puxá-la com os antebraços.
Após um segundo na posição contraída, com as escápulas juntas, suba a barra lentamente até a posição inicial com os braços totalmente estendidos e o dorsal completamente alongado. Inspire durante essa fase do movimento.
Repita o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_Front_Lat_Pulldown'),
  ('Flexão Pegada Fechada com Halter', 'Tríceps', ARRAY['Abdômen','Peito','Ombros']::text[], 'Corpo', 'Força', 'Intermediário', 'Deite-se no chão e posicione as mãos sobre um halter na vertical. Apoiando o peso nos dedos dos pés e nas mãos, mantenha o tronco rígido e os cotovelos voltados para dentro com os braços estendidos. Essa é a posição inicial.
Abaixe o corpo permitindo que os cotovelos flexionem ao inspirar. Mantenha o corpo reto, sem deixar os quadris subirem ou caírem.
Empurre-se de volta à posição inicial estendendo os cotovelos. Expire ao executar este passo.
Após uma pausa na posição contraída, repita o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_Push-Up_off_of_a_Dumbbell'),
  ('Rosca Barra em Pé Pegada Fechada', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Segure a barra com ambas as mãos, palmas voltadas para cima e mãos a poucos centímetros uma da outra.
Fique em pé com o tronco reto e a cabeça erguida. Os pés devem estar aproximadamente na largura dos ombros e os cotovelos próximos ao tronco. Essa é a posição inicial. Dica: mantenha os braços superiores e cotovelos estacionários durante todo o movimento.
Faça a rosca levando a barra em movimento semicircular até os antebraços tocarem os bíceps. Expire ao executar essa fase e contraia os bíceps com força por um segundo no topo. Dica: evite curvar as costas ou usar impulso para levantar o peso. Apenas os antebraços devem se mover.
Desça lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Close-Grip_Standing_Barbell_Curl'),
  ('Casulos', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de costas no chão. As pernas devem estar retas e os braços estendidos atrás da cabeça. Essa é a posição inicial.
Para executar o movimento, traga os joelhos em direção ao peito, rotacionando a pelve para elevar os glúteos do chão. Ao fazer isso, flexione a coluna e traga os braços de volta sobre a cabeça em um movimento simultâneo de abdominal.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cocoons'),
  ('Roda de Conan', 'Quadríceps', ARRAY['Abdômen','Bíceps','Panturrilha','Antebraço','Costas','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Com o peso carregado, faça a pegada zurcher na extremidade do implemento. Posicione a barra na dobra do cotovelo e segure o pulso. Tente manter o peso afastado dos antebraços.
Comece levantando o peso do chão. Mantenha uma postura firme e ereta enquanto começa a caminhar, dando passos curtos e rápidos. Olhe para cima e para o lado enquanto gira em círculo. Não prenda a respiração durante o evento. Continue caminhando até completar uma ou mais voltas completas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Conans_Wheel'),
  ('Rosca Concentrada', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco reto com um halter à frente, entre as pernas. As pernas devem estar abertas com os joelhos dobrados e os pés no chão.
Use o braço direito para pegar o halter. Apoie a parte de trás do braço superior direito na parte interna da coxa direita. Gire a palma da mão até ela ficar voltada para frente, afastada da coxa. Dica: o braço deve estar estendido e o halter acima do chão. Essa é a posição inicial.
Mantendo o braço superior estacionário, faça a rosca levando o peso para cima enquanto contrai os bíceps ao expirar. Apenas os antebraços devem se mover. Continue o movimento até os bíceps estarem totalmente contraídos e o halter na altura do ombro. Dica: no topo do movimento, certifique-se de que o dedo mínimo esteja mais alto que o polegar — isso garante uma boa contração. Segure a posição contraída por um segundo apertando os bíceps.
Desça o halter lentamente até a posição inicial ao inspirar. Atenção: evite qualquer movimento de balanço.
Repita pelo número de repetições recomendado. Em seguida, repita o movimento com o braço esquerdo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Concentration_Curls'),
  ('Abdominal Cruzado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de costas e dobre os joelhos cerca de 60 graus.
Mantenha os pés planos no chão e coloque as mãos levemente atrás da cabeça. Essa é a posição inicial.
Suba e leve o cotovelo direito e o ombro em direção ao lado oposto do corpo enquanto traz o joelho esquerdo em direção ao ombro esquerdo ao mesmo tempo. Alcance com o cotovelo e tente tocar o joelho. Expire ao executar esse movimento. Dica: tente aproximar o ombro do joelho em vez de apenas o cotovelo, e lembre-se de que o objetivo é contrair o abdômen durante o movimento, não apenas mover o cotovelo.
Retorne à posição inicial ao inspirar e repita com o cotovelo esquerdo e o joelho direito.
Continue alternando dessa forma até concluir todas as repetições prescritas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cross-Body_Crunch'),
  ('Rosca Martelo Cruzada', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com um halter em cada mão, braços ao longo do corpo com as palmas voltadas para dentro.
Mantendo as palmas voltadas para dentro e sem girar o braço, faça a rosca com o halter do braço direito em direção ao ombro esquerdo ao expirar. Toque o topo do halter no ombro e segure a contração por um segundo.
Abaixe o halter lentamente pelo mesmo caminho ao inspirar e repita o mesmo movimento com o braço esquerdo.
Continue alternando dessa forma até realizar o número recomendado de repetições para cada braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cross_Body_Hammer_Curl'),
  ('Crossover com Elástico', 'Peito', ARRAY['Bíceps','Ombros']::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda um elástico em um poste fixo.
De costas para o poste, segure as alças em cada extremidade do elástico e dê um passo à frente o suficiente para criar tensão.
Eleve os braços para os lados, paralelos ao chão e perpendiculares ao tronco (o tronco e os braços devem lembrar a letra "T") com as palmas voltadas para frente. Mantenha-os estendidos com uma leve flexão nos cotovelos. Essa é a posição inicial.
Mantendo os braços retos, traga-os à frente em movimento semicircular ao expirar, contraindo os peitorais. Segure a contração por um segundo.
Retorne lentamente à posição inicial ao inspirar.
Realize pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cross_Over_-_With_Bands'),
  ('Afundo Reverso com Cruzamento', 'Costas', ARRAY['Abdômen','Glúteos','Posterior','Quadríceps']::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Fique em pé com os pés na largura dos ombros. Essa é a posição inicial.
Execute um afundo para trás recuando um pé e flexionando os quadris e o joelho frontal. Ao fazer isso, rotacione o tronco em direção à perna da frente.
Após uma breve pausa, retorne à posição inicial e repita do outro lado, alternando continuamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Crossover_Reverse_Lunge'),
  ('Crucifixo Estático', 'Ombros', ARRAY['Antebraço']::text[], 'Outro', 'Força', 'Iniciante', 'No crucifixo estático, você segura pesos lateralmente de forma isométrica por um determinado tempo. Embora o exercício possa ser praticado com halteres, é melhor treinar com os implementos utilizados em competição, como machados e marretas, pois a sensação é diferente.
Comece em pé e eleve os braços para os lados segurando os implementos. Os braços devem estar paralelos ao chão. Em competição, juízes ou sensores indicam quando você rompe a paralela. Segure pelo maior tempo possível. Em geral, os pesos devem ser pesados o suficiente para causar falha em 30 a 60 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Crucifix'),
  ('Abdominal com Mãos Estendidas Acima da Cabeça', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se no chão com as costas planas e os joelhos dobrados em aproximadamente 60 graus entre os isquiotibiais e as panturrilhas.
Mantenha os pés planos no chão e estenda os braços acima da cabeça com as palmas cruzadas. Essa é a posição inicial.
Curve a parte superior do corpo para frente e levante as escápulas do chão. Em todos os momentos, mantenha os braços alinhados com a cabeça, pescoço e ombros. Não os mova para frente dessa posição. Expire ao executar essa fase do movimento e segure a contração por um segundo.
Desça lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Crunch_-_Hands_Overhead'),
  ('Abdominal com Pernas na Bola', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de costas com os pés apoiados em uma bola de exercício e os joelhos dobrados a 90 graus.
Coloque os pés a cerca de 7 a 10 cm de distância e aponte os dedos para dentro de modo que se toquem.
Coloque as mãos levemente em cada lado da cabeça, mantendo os cotovelos voltados para dentro. Dica: não entrelace os dedos atrás da cabeça.
Pressione a lombar contra o chão para isolar melhor os músculos abdominais. Essa é a posição inicial.
Comece a elevar os ombros do chão e continue pressionando a lombar com força. Os ombros devem sair do chão apenas cerca de 10 cm, e a lombar deve permanecer no chão. Expire ao executar essa fase do movimento. Contraia os abdominais com força no pico da contração e segure por um segundo. Dica: foque em um movimento lento e controlado. Evite usar impulso a qualquer momento.
Desça lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Crunch_-_Legs_On_Exercise_Ball'),
  ('Abdominais (Crunch)', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de costas com os pés planos no chão ou apoiados em um banco com os joelhos dobrados a 90 graus. Se estiver com os pés no banco, coloque-os a cerca de 7 a 10 cm de distância e aponte os dedos para dentro de modo que se toquem.
Coloque as mãos levemente em cada lado da cabeça, mantendo os cotovelos voltados para dentro. Dica: não entrelace os dedos atrás da cabeça.
Enquanto pressiona a lombar contra o chão para isolar melhor os músculos abdominais, comece a elevar os ombros do chão.
Continue pressionando a lombar com força enquanto contrai os abdominais e expira. Os ombros devem sair do chão apenas cerca de 10 cm, e a lombar deve permanecer no chão. No topo do movimento, contraia os abdominais com força e segure a contração por um segundo. Dica: foque em um movimento lento e controlado — não se engane usando impulso.
Após a contração de um segundo, comece a descer lentamente à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Crunches'),
  ('Desenvolvimento Cubano', 'Ombros', ARRAY['Costas']::text[], 'Haltere', 'Força', 'Intermediário', 'Segure um halter em cada mão com pegada pronada em pé. Eleve os braços superiores de modo que fiquem paralelos ao chão, permitindo que os antebraços fiquem pendurados na posição de "espantalho". Essa é a posição inicial.
Para iniciar o movimento, rotacione os ombros externamente para girar o braço superior 180 graus. Mantenha os braços superiores fixos, girando-os até que os pulsos estejam diretamente acima dos cotovelos e os antebraços perpendiculares ao chão.
Faça o desenvolvimento dos halteres estendendo os cotovelos e endireitando os braços acima da cabeça.
Retorne à posição inicial ao inspirar, invertendo os passos.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Cuban_Press'),
  ('Alongamento do Dançarino', 'Costas', ARRAY['Glúteos']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se no chão.
Cruze a perna direita sobre a esquerda, mantendo o joelho dobrado. A perna esquerda deve estar reta e estendida no chão.
Coloque o braço esquerdo sobre a perna direita e a mão direita no chão.
Rotacione a parte superior do corpo para a direita e mantenha por 10 a 20 segundos. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dancers_Stretch'),
  ('Barata Morta', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Comece deitado de costas com as mãos estendidas acima de você em direção ao teto.
Eleve os pés, joelhos e quadris a 90 graus.
Expire com força para abaixar a caixa torácica e achatar as costas contra o chão, rotacionando a pelve para cima e contraindo os glúteos. Mantenha essa posição durante todo o movimento. Essa é a posição inicial.
Inicie o exercício estendendo uma das pernas, endireitando joelho e quadril para levar a perna logo acima do chão.
Mantenha a posição da lombar e da pelve durante o movimento, pois as costas vão querer se arquear.
Mantenha-se firme e retorne a perna de trabalho à posição inicial.
Repita do lado oposto, alternando até completar a série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dead_Bug'),
  ('Levantamento Terra com Elástico', 'Costas', ARRAY['Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Barra', 'Força', 'Avançado', 'Para usar elásticos curtos, apenas passe-os pela barra antes de começar e entre neles para se posicionar. Para elásticos longos, eles precisam ser ancorados em uma base segura, como halteres pesados ou uma estrutura.
Com os pés posicionados e a pegada definida, inspire fundo, então abaixe os quadris e dobre os joelhos até as canelas tocarem a barra. Olhe para frente, mantenha o peito aberto e as costas arqueadas, e comece a empurrar pelos calcanhares para mover o peso para cima. Após a barra passar os joelhos, puxe a barra de volta agressivamente, aproximando as escápulas enquanto empurra os quadris para frente em direção à barra.
Abaixe a barra flexionando nos quadris e guiando-a até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Deadlift_with_Bands'),
  ('Levantamento Terra com Correntes', 'Costas', ARRAY['Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Barra', 'Força', 'Avançado', 'Você pode prender as correntes nas extremidades da barra ou simplesmente passá-las pelo meio da barra para que haja um aumento progressivo de peso conforme você levanta.
Aproxime-se da barra de forma que ela fique centralizada sobre os pés. Os pés devem estar na largura dos quadris. Incline-se e segure a barra na largura dos ombros, permitindo que as escápulas se protraiam. Tipicamente, você usaria pegada pronada ou pegada mista (uma mão pronada, outra supinada) em séries mais pesadas. Com os pés posicionados e a pegada definida, inspire fundo, então abaixe os quadris e dobre os joelhos até as canelas tocarem a barra.
Olhe para frente, mantenha o peito aberto e as costas arqueadas, e comece a empurrar pelos calcanhares para mover o peso para cima. Após a barra passar os joelhos, puxe a barra de volta agressivamente, aproximando as escápulas enquanto empurra os quadris para frente em direção à barra.
Abaixe a barra flexionando nos quadris e guiando-a até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Deadlift_with_Chains'),
  ('Supino Declinado com Barra', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Prenda as pernas na extremidade do banco declinado e deite-se lentamente.
Com pegada média (que crie um ângulo de 90 graus entre antebraço e braço no ponto médio do movimento), retire a barra do suporte e segure-a diretamente acima de você com os braços travados. Os braços devem estar perpendiculares ao chão. Essa é a posição inicial. Dica: para proteger o manguito rotador, é recomendável que um parceiro ajude a tirar a barra do suporte.
Ao inspirar, desça a barra lentamente até sentir o contato na parte inferior do peito.
Após uma breve pausa, leve a barra de volta à posição inicial ao expirar, empurrando com os músculos do peito. Trave os braços e aperte o peitoral na posição contraída, segure por um segundo e comece a descer lentamente novamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Barbell_Bench_Press'),
  ('Supino Declinado Pegada Fechada para Extensão de Tríceps', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Prenda as pernas na extremidade do banco declinado e deite-se lentamente.
Com pegada fechada (ligeiramente mais estreita que a largura dos ombros), retire a barra do suporte e segure-a diretamente acima de você com os braços travados e cotovelos voltados para dentro. Os braços devem estar perpendiculares ao chão. Essa é a posição inicial. Dica: para proteger o manguito rotador, é recomendável que um parceiro ajude a tirar a barra do suporte.
Desça a barra até a parte inferior do peito ao inspirar. Mantenha os cotovelos voltados para dentro durante o movimento.
Usando o tríceps para empurrar a barra de volta, pressione-a até a posição inicial ao expirar.
Ao inspirar e mantendo os braços superiores estacionários, desça a barra lentamente em movimento semicircular em direção à sua testa até tocá-la levemente. Inspire ao executar essa fase do movimento.
Suba a barra de volta à posição inicial contraindo o tríceps e expirando.
Repita os passos 3 a 6 até realizar o número recomendado de repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Close-Grip_Bench_To_Skull_Crusher'),
  ('Abdominal no Banco Declinado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Intermediário', 'Prenda as pernas na extremidade do banco declinado e deite-se.
Coloque as mãos levemente em cada lado da cabeça, mantendo os cotovelos voltados para dentro. Dica: não entrelace os dedos atrás da cabeça.
Enquanto pressiona a lombar contra o banco para isolar melhor os músculos abdominais, comece a elevar os ombros.
Continue pressionando a lombar com força enquanto contrai os abdominais e expira. Os ombros devem sair do banco apenas cerca de 10 cm, e a lombar deve permanecer no banco. No topo do movimento, contraia os abdominais com força e segure a contração por um segundo. Dica: foque em um movimento lento e controlado — não se engane usando impulso.
Após a contração de um segundo, comece a descer lentamente à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Crunch'),
  ('Supino Declinado com Halteres', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Prenda as pernas na extremidade do banco declinado e deite-se com um halter em cada mão sobre as coxas. As palmas das mãos devem estar voltadas uma para a outra.
Já deitado, mova os halteres à sua frente na largura dos ombros.
Na largura dos ombros, gire os pulsos para que as palmas fiquem voltadas para longe de você. Essa é a posição inicial.
Desça os halteres lentamente para os lados ao expirar. Mantenha o controle total dos halteres o tempo todo. Dica: durante todo o movimento, os antebraços devem estar sempre perpendiculares ao chão.
Ao expirar, empurre os halteres para cima usando os músculos peitorais. Trave os braços na posição contraída, aperte o peito, segure por um segundo e comece a descer lentamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito no seu programa de treino.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Dumbbell_Bench_Press'),
  ('Crucifixo Declinado com Halteres', 'Peito', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Prenda as pernas na extremidade do banco declinado e deite-se com um halter em cada mão sobre as coxas. As palmas das mãos devem estar voltadas uma para a outra.
Já deitado, mova os halteres à sua frente na largura dos ombros. As palmas devem estar voltadas uma para a outra e os braços devem estar perpendiculares ao chão e totalmente estendidos. Essa é a posição inicial.
Com uma leve flexão nos cotovelos para não sobrecarregar o tendão do bíceps, abaixe os braços para os lados em um arco amplo até sentir o alongamento no peitoral. Inspire ao executar essa fase do movimento. Dica: durante todo o movimento, os braços devem permanecer estáticos — o movimento deve ocorrer apenas na articulação do ombro.
Retorne os braços à posição inicial apertando os músculos do peito e expirando. Dica: use o mesmo arco de movimento utilizado para baixar os pesos.
Segure por um segundo na posição contraída e repita o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Dumbbell_Flyes'),
  ('Extensão de Tríceps com Halteres no Banco Declinado', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Prenda as pernas na extremidade do banco declinado e deite-se com um halter em cada mão sobre as coxas. As palmas das mãos devem estar voltadas uma para a outra.
Já deitado, mova os halteres à sua frente na largura dos ombros. As palmas devem estar voltadas uma para a outra e os braços devem estar perpendiculares ao chão e totalmente estendidos. Essa é a posição inicial.
Ao inspirar e mantendo os braços superiores estacionários (e cotovelos voltados para dentro), desça os halteres lentamente em movimento semicircular em direção a você até os polegares ficarem ao lado das orelhas. Inspire ao executar essa fase do movimento.
Suba os halteres de volta à posição inicial contraindo o tríceps e expirando.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Dumbbell_Triceps_Extension'),
  ('Extensão de Tríceps Declinada com Barra W', 'Tríceps', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Prenda as pernas na extremidade do banco declinado e deite-se lentamente sobre ele.
Com uma pegada fechada (um pouco menos que a largura dos ombros), retire a Barra W do suporte e segure-a estendida acima de você com os braços travados e os cotovelos voltados para dentro. Os braços devem estar perpendiculares ao chão. Esta é a posição inicial. Dica: Para proteger o manguito rotador, o ideal é ter um parceiro para ajudar a retirar a barra do suporte.
Inspire e, mantendo os braços superiores estacionários, abaixe a barra lentamente movendo os antebraços em um arco semicircular em sua direção até sentir a barra tocar levemente a testa. Inspire durante esta fase do movimento.
Eleve a barra de volta à posição inicial contraindo o tríceps e expirando.
Repita até completar o número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_EZ_Bar_Triceps_Extension'),
  ('Abdominal Oblíquo Declinado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Prenda as pernas na extremidade do banco declinado e deite-se lentamente sobre ele.
Eleve o tronco até que esteja aproximadamente entre 35 e 45 graus em relação ao chão.
Coloque uma mão ao lado da cabeça e a outra na coxa. Esta é a posição inicial.
Suba o tronco lentamente a partir da posição inicial girando-o para a esquerda. Continue subindo enquanto expira até que o cotovelo direito toque o joelho esquerdo. Mantenha a posição contraída por um segundo. Dica: Foque em manter o abdômen firme e o movimento lento e controlado.
Desça o tronco lentamente à posição inicial enquanto inspira.
Após completar uma série do lado direito com o número de repetições recomendado, troque para o lado esquerdo. Dica: Concentre-se em realmente girar o tronco e sentir a contração na posição elevada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Oblique_Crunch'),
  ('Flexão Declinada', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Nenhum', 'Força', 'Iniciante', 'Deite de bruços no chão e posicione as mãos com cerca de 90 cm de distância entre elas, sustentando o tronco com os braços estendidos. Coloque os pés sobre uma caixa ou banco. Esta é a posição inicial.
Desça o corpo lentamente até o peito quase tocar o chão, inspirando.
Expire e empurre o tronco de volta à posição inicial contraindo o peitoral.
Após uma breve pausa na posição elevada, comece a descer novamente pelo número de repetições necessário.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Push-Up'),
  ('Abdominal Reverso Declinado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de costas no banco declinado e segure a parte superior do banco com ambas as mãos. Não deixe o corpo escorregar.
Mantenha as pernas paralelas ao chão usando o abdômen para sustentá-las, com os joelhos e pés juntos. Dica: As pernas devem estar totalmente estendidas com um leve dobramento no joelho. Esta é a posição inicial.
Expirando, leve as pernas em direção ao tronco enquanto rola o quadril para trás e eleva o quadril do banco. No final do movimento, os joelhos deverão tocar o peito.
Segure a contração por um segundo e retorne as pernas à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Reverse_Crunch'),
  ('Supino Declinado no Smith', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco declinado sob a máquina Smith. Ajuste a barra a uma altura que você consiga alcançar deitado com os braços quase totalmente estendidos. Com uma pegada pronada mais aberta que a largura dos ombros, destrave a barra e segure-a estendida acima de você. Esta é a posição inicial.
Inspirando, desça a barra de forma controlada permitindo que os cotovelos flexionem, até encostar levemente no tronco.
Após uma breve pausa, leve a barra de volta à posição inicial estendendo os cotovelos e expirando.
Repita o movimento pelo número de repetições indicado.
Ao finalizar a série, trave a barra de volta no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Decline_Smith_Press'),
  ('Levantamento Terra com Déficit', 'Costas', ARRAY['Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione-se sobre uma plataforma ou anilhas com altura de 3 a 8 cm. Aproxime-se da barra de modo que ela fique centrada sobre seus pés, com os pés na largura do quadril. Incline o quadril para pegar a barra na largura dos ombros, deixando as escápulas protrair. Use pegada pronada ou mista em cargas mais pesadas.
Com os pés e a pegada posicionados, inspire fundo e abaixe o quadril dobrando os joelhos até as canelas tocarem a barra. Olhe para frente, mantenha o peito erguido e a lombar arqueada. Comece a empurrar o chão com os calcanhares para mover a carga para cima. Após a barra passar os joelhos, puxe-a agressivamente para trás juntando as escápulas enquanto projeta o quadril à frente.
Abaixe a barra flexionando o quadril e guiando-a até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Deficit_Deadlift'),
  ('Salto em Profundidade com Salto para Caixa', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Para este exercício você precisará de duas caixas ou bancos: um de 30 a 40 cm de altura e outro de 55 a 65 cm de altura.
Fique em pé sobre a caixa menor com os braços ao lado do corpo; os pés devem estar juntos e levemente na borda, como no salto em profundidade. Posicione a outra caixa a aproximadamente 60 a 90 cm à frente, voltada para você.
Comece descendo da caixa inicial, aterrissando e imediatamente impulsionando com os dois pés ao mesmo tempo.
Rebote projetando o corpo para cima e para frente com a máxima intensidade possível, usando os braços e a extensão total do corpo para saltar sobre a caixa mais alta. Amortize o impacto com as pernas ao pousar.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Depth_Jump_Leap'),
  ('Paralelas na Máquina', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina de paralelas, selecione o peso e segure firmemente as alças.
Mantenha os cotovelos próximos ao corpo para enfatizar o tríceps. Os cotovelos devem estar flexionados a 90 graus.
Contraindo o tríceps, estenda os braços para baixo enquanto expira. Dica: No final do movimento, mantenha um leve dobramento nos braços para preservar a tensão sobre o tríceps.
Lentamente, retorne os braços à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dip_Machine'),
  ('Paralelas - Ênfase no Peitoral', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Para este exercício você precisará de barras paralelas. Para entrar na posição inicial, sustente o corpo com os braços estendidos (travados) acima das barras.
Inspirando, desça lentamente com o tronco inclinado para frente aproximadamente 30 graus e os cotovelos ligeiramente abertos para os lados, até sentir um leve alongamento no peitoral.
Ao sentir o alongamento, use o peitoral para impulsionar o corpo de volta à posição inicial expirando. Dica: Lembre-se de contrair o peitoral no topo do movimento por um segundo.
Repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dips_-_Chest_Version'),
  ('Paralelas - Ênfase no Tríceps', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Corpo', 'Força', 'Iniciante', 'Para entrar na posição inicial, sustente o corpo com os braços quase totalmente estendidos acima das barras.
Inspire e desça lentamente. O tronco deve permanecer ereto e os cotovelos próximos ao corpo. Isso aumenta o recrutamento do tríceps. Desça até formar um ângulo de 90 graus entre o braço e o antebraço.
Em seguida, expire e empurre o tronco de volta à posição inicial usando o tríceps.
Repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dips_-_Triceps_Version'),
  ('Elevação de Panturrilha na Máquina Donkey', 'Panturrilha', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Para este exercício você precisará de uma máquina de elevação de panturrilha tipo donkey. Posicione a lombar e o quadril sob o suporte acolchoado, de modo que a região do cóccix faça contato com o apoio.
Coloque ambos os braços nas alças laterais e posicione as pontas dos pés no step, com os calcanhares para fora. Alinhe os dedos para frente, para dentro ou para fora dependendo da região que deseja trabalhar, e estenda os joelhos sem travá-los. Esta é a posição inicial.
Eleve os calcanhares expirando, estendendo os tornozelos o máximo possível e contraindo a panturrilha. Mantenha os joelhos estacionários o tempo todo, sem dobrar. Segure a posição contraída por um segundo antes de descer.
Retorne lentamente à posição inicial inspirando, abaixando os calcanhares até sentir o alongamento na panturrilha.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Donkey_Calf_Raises'),
  ('Clean Alternado com Dois Kettlebells (Suspenso)', 'Posterior', ARRAY['Bíceps','Panturrilha','Antebraço','Glúteos','Costas','Quadríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione dois kettlebells entre os pés. Para entrar na posição inicial, empurre o quadril para trás e olhe para frente.
Faça o clean de um kettlebell até o ombro e segure o outro kettlebell.
Com um movimento fluido, abaixe o kettlebell de cima enquanto impulsiona o kettlebell de baixo para cima.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Double_Kettlebell_Alternating_Hang_Clean'),
  ('Jerk com Dois Kettlebells', 'Ombros', ARRAY['Panturrilha','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Segure um kettlebell pela alça em cada mão.
Faça o clean dos kettlebells até os ombros estendendo as pernas e o quadril enquanto puxa os kettlebells em direção aos ombros. Gire os pulsos durante o movimento para que as palmas fiquem voltadas para frente. Esta é a posição inicial.
Flexione levemente os joelhos mantendo o tronco ereto.
Imediatamente reverta o movimento, empurrando com os calcanhares, essencialmente saltando para criar impulso.
Ao fazer isso, empurre os kettlebells acima da cabeça até o bloqueio total dos braços, usando o impulso do corpo para mover as cargas.
Retorne os pés ao chão em posição dividida, com um pé à frente e o outro atrás.
Mantendo as cargas acima da cabeça, volte à posição em pé juntando os pés. Abaixe os kettlebells para realizar a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Double_Kettlebell_Jerk'),
  ('Push Press com Dois Kettlebells', 'Ombros', ARRAY['Panturrilha','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Faça o clean de dois kettlebells até os ombros.
Agache levemente alguns centímetros e reverta o movimento rapidamente. Use o impulso das pernas para empurrar os kettlebells acima da cabeça.
Assim que os kettlebells estiverem bloqueados, abaixe-os até os ombros e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Double_Kettlebell_Push_Press'),
  ('Arranque com Dois Kettlebells', 'Ombros', ARRAY['Glúteos','Posterior','Quadríceps']::text[], 'Kettlebell', 'Força', 'Avançado', 'Posicione dois kettlebells atrás dos pés. Flexione os joelhos e recue o quadril para pegar os kettlebells.
Balance os kettlebells entre as pernas com força e inverta a direção.
Empurre com o quadril e bloqueie os kettlebells acima da cabeça em um único movimento contínuo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Double_Kettlebell_Snatch'),
  ('Windmill com Dois Kettlebells', 'Abdômen', ARRAY['Glúteos','Posterior','Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione um kettlebell à frente do pé dianteiro e faça o clean e press de um kettlebell acima da cabeça com o braço oposto. Para o clean, estenda as pernas e o quadril enquanto puxa o kettlebell em direção ao ombro. Gire o pulso durante o movimento para que a palma fique voltada para frente.
Mantendo o kettlebell bloqueado acima o tempo todo, empurre o quadril na direção do braço estendido. Vire os pés a 45 graus em relação ao braço com o kettlebell elevado.
Incline o quadril para o lado, projetando o glúteo para fora, e desça lentamente até alcançar o kettlebell no chão. Mantenha os olhos no kettlebell que está sobre a cabeça o tempo todo.
Pause por um segundo após pegar o kettlebell do chão e reverta o movimento de volta à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Double_Kettlebell_Windmill'),
  ('Chute no Glúteo com Dois Pés', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Fique em pé com os joelhos levemente flexionados.
Agache rapidamente uma curta distância, flexionando quadril e joelhos, e imediatamente estenda para saltar na máxima altura vertical possível.
Ao subir, puxe os calcanhares flexionando os joelhos, tentando tocar os glúteos.
Finalize o movimento pousando com os joelhos parcialmente flexionados, absorvendo o impacto com as pernas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Double_Leg_Butt_Kick'),
  ('Equilíbrio Ventral na Bola', 'Glúteos', ARRAY['Abdômen','Posterior']::text[], 'Bola', 'Força', 'Intermediário', 'Deite de bruços sobre uma bola de exercício.
Apoiado com o abdômen na bola, caminhe com as mãos para frente ao longo do chão e eleve as pernas, estendendo cotovelos e joelhos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Downward_Facing_Balance'),
  ('Rosca Drag', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Intermediário', 'Segure uma barra com pegada supinada (palmas voltadas para frente) e mantenha os cotovelos próximos ao tronco e recuados. Esta é a posição inicial.
Expirando, suba a barra mantendo os cotovelos puxados para trás enquanto "arrasta" a barra pelo corpo, mantendo-a em contato com o tronco. Dica: Ao contrário da rosca comum, você irá recuar os cotovelos em vez de mantê-los fixos ao lado do corpo. Não eleve os ombros.
Retorne lentamente à posição inicial mantendo a barra em contato com o tronco o tempo todo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Drag_Curl'),
  ('Flexão com Queda de Plataforma', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Outro', 'Cardio', 'Intermediário', 'Posicione caixas baixas ou outras plataformas com 60 a 90 cm de distância entre elas.
Assuma a posição de flexão entre elas, apoiando as mãos sobre as caixas.
Com boa postura, caia das plataformas pressionando para cima e movendo as mãos para a largura dos ombros, amortecendo o pouso com os braços.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Drop_Push'),
  ('Rosca Alternada com Halter', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando um halter em cada mão com os braços estendidos. Os cotovelos devem estar próximos ao tronco e as palmas voltadas para as coxas.
Mantendo o braço superior estacionário, faça a rosca com o halter direito girando a palma da mão para cima até ficar voltada para frente. Continue contraindo o bíceps enquanto expira até que o bíceps esteja totalmente contraído e o halter no nível do ombro. Mantenha a posição contraída por um segundo enquanto aperta o bíceps. Dica: Somente o antebraço deve se mover.
Desça o halter lentamente à posição inicial enquanto inspira. Dica: Lembre-se de girar a palma de volta à posição inicial (voltada para a coxa) ao descer.
Repita o movimento com a mão esquerda. Isso equivale a uma repetição.
Continue alternando dessa forma pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Alternate_Bicep_Curl'),
  ('Supino com Halter', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Deite em um banco plano com um halter em cada mão apoiado sobre as coxas, com as palmas voltadas uma para a outra.
Usando as coxas para ajudar a impulsionar os halteres, levante-os um de cada vez até a largura dos ombros na sua frente.
Na largura dos ombros, gire os pulsos de modo que as palmas fiquem voltadas para frente. Os halteres devem estar nas laterais do peito com o braço superior e o antebraço formando 90 graus. Mantenha controle total dos halteres o tempo todo. Esta é a posição inicial.
Expirando, use o peitoral para empurrar os halteres para cima. Trave os braços no topo do movimento e contraia o peitoral, segure por um segundo e comece a descer lentamente. Dica: O ideal é que a descida leve o dobro do tempo da subida.
Repita o movimento pelo número de repetições do seu programa de treino.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Bench_Press'),
  ('Supino com Halter e Pegada Neutra', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue um halter em cada mão e deite em um banco plano com os pés apoiados no chão e as escápulas retraídas.
Com pegada neutra (palmas voltadas uma para a outra), comece com os braços estendidos diretamente acima de você, perpendiculares ao chão. Esta é a posição inicial.
Inicie o movimento flexionando os cotovelos, baixando os braços superiores para os lados. Desça até os halteres chegarem ao nível do tronco.
Pause e retorne à posição inicial estendendo os cotovelos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Bench_Press_with_Neutral_Grip'),
  ('Rosca com Halter', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando um halter em cada mão com os braços estendidos. Mantenha os cotovelos próximos ao tronco e gire as palmas das mãos para frente. Esta é a posição inicial.
Mantendo os braços superiores estacionários, expire e suba os halteres contraindo o bíceps. Continue elevando até o bíceps estar totalmente contraído e os halteres no nível dos ombros. Segure a posição contraída por uma breve pausa enquanto aperta o bíceps.
Inspire e abaixe os halteres lentamente até a posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Bicep_Curl'),
  ('Clean com Halter', 'Posterior', ARRAY['Panturrilha','Antebraço','Glúteos','Costas','Quadríceps','Ombros']::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com um halter em cada mão e os pés na largura dos ombros.
Abaixe os halteres até o chão flexionando o quadril e os joelhos, empurrando o quadril para trás até os halteres alcançarem o chão. Esta é a posição inicial.
Para iniciar o movimento, salte vigorosamente para cima estendendo quadril, joelhos e tornozelos para acelerar as cargas para cima. Mantendo pegada neutra nos halteres, mantenha os braços estendidos até alcançar a extensão completa.
Após a extensão completa, flexione novamente quadril e joelhos para receber a carga em posição de agachamento. Deixe os braços dobrar, guiando os halteres até os ombros.
Ao receber a carga na posição de agachamento, estenda o quadril e os joelhos para finalizar em pé com as cargas nos ombros.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Clean'),
  ('Supino com Halter no Chão', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Haltere', 'Força', 'Intermediário', 'Deite no chão segurando um halter em cada mão com os joelhos podendo estar dobrados. Comece com os halteres totalmente estendidos acima de você.
Abaixe os halteres até o braço superior tocar o chão. Você pode manter os cotovelos próximos ao corpo para enfatizar o tamanho e a força do tríceps, ou abri-los para focar no peitoral.
Pause na posição inferior e então una os halteres no topo estendendo os cotovelos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Floor_Press'),
  ('Crucifixo com Halter', 'Peito', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite em um banco plano com um halter em cada mão apoiado sobre as coxas, com as palmas voltadas uma para a outra.
Usando as coxas para ajudar a impulsionar os halteres, levante-os um de cada vez até a largura dos ombros com as palmas voltadas uma para a outra. Eleve os halteres como se fosse pressionar, mas pare e segure logo antes de travar. Esta é a posição inicial.
Com um leve dobramento nos cotovelos para evitar sobrecarga no tendão do bíceps, abra os braços para os lados em um arco amplo até sentir o alongamento no peitoral. Inspire durante esta fase. Dica: Os braços devem permanecer estacionários; o movimento deve ocorrer apenas na articulação do ombro.
Retorne os braços à posição inicial contraindo os músculos do peitoral e expirando. Dica: Use o mesmo arco de movimento utilizado para abaixar as cargas.
Segure por um segundo na posição contraída e repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Flyes'),
  ('Remada Inclinada com Halter', 'Costas', ARRAY['Bíceps','Antebraço','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Com pegada neutra, apoie-se em um banco inclinado.
Pegue um halter em cada mão com pegada neutra, começando com os braços estendidos. Esta é a posição inicial.
Retraia as escápulas e flexione os cotovelos para puxar os halteres até as laterais do corpo.
Pause no topo do movimento e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Incline_Row'),
  ('Elevação de Ombro Inclinada com Halter', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco inclinado segurando um halter em cada mão sobre as coxas.
Levante as pernas para impulsionar os halteres até os ombros e reclinar. Posicione os halteres acima dos ombros com os braços estendidos, perpendiculares ao chão, com as palmas voltadas para frente e os nós dos dedos apontando para o teto. Esta é a posição inicial.
Mantendo os braços estendidos e travados, eleve os halteres erguendo os ombros do banco enquanto expira.
Retorne os halteres à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Incline_Shoulder_Raise'),
  ('Afundo com Halter', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando dois halteres nas laterais do corpo. Esta é a posição inicial.
Dê um passo à frente com a perna direita de aproximadamente 60 cm em relação ao pé que permanece atrás e abaixe o tronco, mantendo-o ereto e o equilíbrio. Inspire ao descer. Observação: Não permita que o joelho avance além da ponta do pé ao descer, pois isso sobrecarrega a articulação. Mantenha a canela dianteira perpendicular ao chão.
Usando principalmente o calcanhar do pé dianteiro, suba e retorne à posição inicial enquanto expira.
Repita o movimento pelo número de repetições recomendado e então execute com a perna esquerda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Lunges'),
  ('Elevação Posterior Deitada com Um Halter', 'Ombros', ARRAY['Costas']::text[], 'Haltere', 'Força', 'Intermediário', 'Segurando um halter em uma mão, deite de bruços em um banco ajustável levemente inclinado (cerca de 15 graus em relação ao chão). A outra mão pode segurar a perna do banco para estabilidade.
Posicione a palma da mão que segura o halter de forma neutra (voltada para o tronco) mantendo o braço estendido com o cotovelo levemente dobrado. Esta é a posição inicial.
Eleve o braço com o halter para o lado até o cotovelo estar na altura do ombro e o braço aproximadamente paralelo ao chão, expirando. Dica: Mantenha o braço perpendicular ao tronco durante todo o movimento. Segure a contração no topo por um segundo.
Abaixe o halter lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Lying_One-Arm_Rear_Lateral_Raise'),
  ('Pronação Deitada com Halter', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Deite de bruços em um banco plano com um braço segurando um halter e a outra mão sobre o banco dobrada para apoiar a cabeça.
Dobre o cotovelo do braço que segura o halter formando um ângulo de 90 graus entre o braço superior e o antebraço.
Eleve o braço superior de modo que o antebraço fique perpendicular ao chão e o braço superior perpendicular ao tronco. Dica: O braço superior deve estar paralelo ao chão e formando um ângulo de 90 graus com o tronco. Esta é a posição inicial.
Expirando, gire o antebraço externamente de modo que o halter seja elevado para frente mantendo o ângulo de 90 graus entre o braço superior e o antebraço. Continue essa rotação externa até o antebraço ficar paralelo ao chão. Segure a contração por um segundo.
Inspirando, retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Lying_Pronation'),
  ('Elevação Posterior Deitada com Halter', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Segurando um halter em cada mão, deite de bruços em um banco ajustável levemente inclinado (cerca de 15 graus em relação ao chão).
Posicione as palmas das mãos de forma neutra (voltadas para o tronco) mantendo os braços estendidos com os cotovelos levemente dobrados. Esta é a posição inicial.
Eleve os braços para os lados até os cotovelos estarem na altura dos ombros e os braços aproximadamente paralelos ao chão, expirando. Dica: Mantenha os braços perpendiculares ao tronco durante todo o movimento. Segure a contração no topo por um segundo.
Abaixe os halteres lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado e então troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Lying_Rear_Lateral_Raise'),
  ('Supinação Deitada com Halter', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Deite de lado em um banco plano com um braço segurando um halter e a outra mão sobre o banco dobrada para apoiar a cabeça.
Dobre o cotovelo do braço que segura o halter formando um ângulo de 90 graus entre o braço superior e o antebraço.
Eleve o braço superior de modo que o antebraço fique paralelo ao chão e perpendicular ao tronco (Dica: O antebraço ficará diretamente à sua frente). O braço superior ficará estacionário ao lado do tronco e paralelo ao chão (alinhado com o tronco o tempo todo). Esta é a posição inicial.
Expirando, gire o antebraço externamente de modo que o halter seja elevado em um movimento semicircular mantendo o ângulo de 90 graus entre o braço superior e o antebraço. Continue essa rotação externa até o antebraço ficar perpendicular ao chão com o tronco apontando para o teto. Segure a contração por um segundo.
Inspirando, retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado e então troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Lying_Supination'),
  ('Desenvolvimento com Um Halter', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Pegue um halter e sente-se em um banco de desenvolvimento ou em um banco com encosto, posicionando o halter sobre a coxa — ou fique em pé.
Eleve o halter até a altura do ombro. A outra mão pode ficar estendida ao lado, na cintura ou segurando uma superfície fixa.
Gire o pulso de modo que a palma fique voltada para frente. Esta é a posição inicial.
Expirando, empurre o halter para cima até o braço ficar totalmente estendido.
Após uma pausa de um segundo, desça lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado e troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_One-Arm_Shoulder_Press'),
  ('Extensão de Tríceps com Um Halter', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Pegue um halter e sente-se em um banco de desenvolvimento ou em um banco com encosto, posicionando o halter sobre a coxa — ou fique em pé.
Eleve o halter até a altura do ombro e estenda o braço acima da cabeça de modo que o braço inteiro fique perpendicular ao chão e próximo à cabeça. O halter deve estar acima de você. A outra mão pode ficar estendida ao lado, na cintura, apoiando o braço superior que segura o halter, ou segurando uma superfície fixa.
Gire o pulso de modo que a palma fique voltada para frente e o dedo mínimo aponte para o teto. Esta é a posição inicial.
Abaixe o halter lentamente atrás da cabeça mantendo o braço superior estacionário. Inspire durante o movimento e pause quando o tríceps estiver totalmente alongado.
Retorne à posição inicial contraindo o tríceps enquanto expira. Dica: É fundamental que somente o antebraço se mova. O braço superior deve permanecer estacionário próximo à cabeça o tempo todo.
Repita pelo número de repetições recomendado e troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_One-Arm_Triceps_Extension'),
  ('Remada Alta com Um Halter', 'Ombros', ARRAY['Bíceps','Costas']::text[], 'Haltere', 'Força', 'Intermediário', 'Pegue um halter e fique em pé com o braço estendido à frente do corpo com um leve dobramento no cotovelo e as costas retas. Esta é a posição inicial. Dica: O halter deve estar sobre a coxa com a palma voltada para a coxa.
A outra mão pode ficar estendida ao lado, na cintura ou segurando uma superfície fixa. Esta é a posição inicial.
Use o ombro lateral para elevar o halter enquanto expira. Mantenha o halter próximo ao corpo ao subir. Continue elevando até o halter ficar aproximadamente na linha do queixo. Dica: Os cotovelos devem conduzir o movimento; o cotovelo deve estar sempre mais alto que o antebraço. Mantenha o tronco estacionário e pause por um segundo no topo.
Abaixe o halter lentamente até a posição inicial. Inspire durante esta fase.
Repita pelo número de repetições recomendado e troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_One-Arm_Upright_Row'),
  ('Rosca Inclinada Ventral com Halter', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Pegue um halter em cada mão e deite de bruços em um banco inclinado com os ombros próximos ao topo da inclinação. Os joelhos podem descansar no assento ou as pernas podem ficar abertas para os lados.
Deixe os braços estendidos e pendurados naturalmente à sua frente de modo que fiquem perpendiculares ao chão.
Mantenha os cotovelos próximos ao corpo e as palmas voltadas para frente. Esta é a posição inicial.
Suba os halteres contraindo o bíceps até os braços estarem totalmente flexionados. Expire durante esta fase e certifique-se de que somente os antebraços se movam. Os braços superiores devem permanecer estacionários o tempo todo.
Abaixe os halteres até os braços estarem totalmente estendidos.
Repita pelo número de vezes recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Prone_Incline_Curl'),
  ('Elevação com Halter', 'Ombros', ARRAY['Bíceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue um halter em cada mão e fique em pé com os braços estendidos ao lado do corpo com um leve dobramento nos cotovelos e as costas retas. Esta é a posição inicial. Dica: Os halteres devem estar ao lado das coxas com as palmas voltadas para trás.
Use os ombros laterais para elevar os halteres enquanto expira. Os halteres devem se mover pelas laterais do corpo. Continue elevando até ficarem aproximadamente na linha do queixo. Dica: Os cotovelos devem conduzir o movimento; o cotovelo deve estar sempre mais alto que o antebraço. Mantenha o tronco estacionário e pause por um segundo no topo.
Abaixe os halteres lentamente à posição inicial. Inspire durante esta fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Raise'),
  ('Afundo Reverso com Halter', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com o tronco ereto segurando dois halteres nas laterais do corpo. Esta é a posição inicial.
Dê um passo para trás com a perna direita de aproximadamente 60 cm em relação ao pé esquerdo e abaixe o tronco, mantendo-o ereto e o equilíbrio. Inspire ao descer. Dica: Não permita que o joelho avance além da ponta do pé ao descer, pois isso sobrecarrega a articulação. Mantenha a canela dianteira perpendicular ao chão. Um afundo mais longo enfatiza o glúteo máximo; um afundo mais curto enfatiza o quadríceps.
Empurre para cima e retorne à posição inicial enquanto expira. Dica: Use a ponta dos pés para enfatizar o quadríceps. Para focar nos glúteos, empurre com os calcanhares.
Repita com a perna oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Rear_Lunge'),
  ('Scaption com Halter', 'Ombros', ARRAY['Costas']::text[], 'Haltere', 'Força', 'Iniciante', 'Este exercício corretivo fortalece os músculos estabilizadores da escápula. Segure um halter leve em cada mão, com os braços estendidos ao lado do corpo e os polegares apontando para cima.
Inicie o movimento elevando os braços à frente do corpo, aproximadamente 30 graus em relação à linha central. Mantenha os braços totalmente estendidos durante o movimento.
Continue até que os braços fiquem paralelos ao chão e, em seguida, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Scaption'),
  ('Salto no Box Sentado com Halter', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Haltere', 'Cardio', 'Intermediário', 'Posicione um box a alguns palmos de distância lateral de um banco. Segure um halter contra o peito com as duas mãos e sente-se no banco de frente para o box. Essa é a posição inicial.
Plante os pés firmemente no chão e incline o tronco para frente, estendendo quadril e joelhos para impulsionar o salto.
Aterrisse no box com os dois pés, absorvendo o impacto flexionando quadril e joelhos.
Desça do box e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Seated_Box_Jump'),
  ('Elevação de Panturrilha Unilateral Sentado com Halter', 'Panturrilha', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Coloque um bloco no chão a cerca de 30 cm de um banco plano.
Sente-se no banco e apoie um halter sobre a coxa esquerda, cerca de 7 cm acima do joelho.
Posicione a parte da frente do pé esquerdo sobre o bloco. Essa é a posição inicial.
Eleve os dedos do pé o máximo possível enquanto expira, contraindo a panturrilha. Mantenha a contração por um segundo.
Retorne lentamente à posição inicial, descendo o calcanhar o máximo possível.
Repita o número de repetições indicado e, em seguida, troque para a perna direita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Seated_One-Leg_Calf_Raise'),
  ('Desenvolvimento com Halter', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Segure um halter em cada mão e sente-se em um banco com encosto. Apoie os halteres em pé sobre as coxas.
Eleve os halteres até a altura dos ombros um de cada vez, usando as coxas para ajudar na propulsão inicial.
Gire os pulsos de forma que as palmas das mãos fiquem voltadas para frente. Essa é a posição inicial.
Expire e empurre os halteres para cima até que se toquem no alto.
Após uma breve pausa na posição contraída, desça os pesos lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Shoulder_Press'),
  ('Encolhimento de Ombros com Halter', 'Costas', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com um halter em cada mão (palmas voltadas para o corpo), braços estendidos ao lado do corpo.
Eleve os ombros o mais alto possível enquanto expira. Mantenha a contração por um segundo. Dica: os braços devem permanecer estendidos o tempo todo. Não utilize os bíceps para levantar os halteres — apenas os ombros devem se mover.
Abaixe os halteres de volta à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Shrug'),
  ('Flexão Lateral com Halter', 'Abdômen', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com postura ereta segurando um halter na mão esquerda (palma voltada para o corpo) e a mão direita apoiada na cintura. Os pés devem estar na largura dos ombros. Essa é a posição inicial.
Mantendo as costas retas e a cabeça erguida, incline o tronco apenas na cintura para a direita o máximo possível. Inspire ao inclinar para o lado. Segure por um segundo e retorne à posição inicial expirando. Dica: mantenha o resto do corpo imóvel.
Repita o movimento inclinando para a esquerda desta vez. Segure por um segundo e retorne à posição inicial.
Repita pelo número de repetições recomendado e, em seguida, troque de mão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Side_Bend'),
  ('Agachamento com Halter', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com postura ereta segurando um halter em cada mão (palmas voltadas para as laterais das pernas).
Posicione as pernas na largura dos ombros com os pés ligeiramente apontados para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo compromete o equilíbrio — e preserve a coluna reta. Essa é a posição inicial. Obs.: esta descrição usa a posição média, que trabalha o desenvolvimento geral; você pode usar outras posições de pés se preferir.
Desça lentamente flexionando os joelhos, mantendo o tronco ereto e a cabeça erguida. Continue descendo até que as coxas fiquem paralelas ao chão. Dica: os joelhos devem formar uma linha imaginária com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha (passarem dos dedos), você está sobrecarregando o joelho de forma inadequada.
Suba expirando, empurrando o chão principalmente com os calcanhares enquanto estende as pernas e retorna à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Squat'),
  ('Agachamento com Halter até o Banco', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com postura ereta com um banco plano atrás de você, segurando um halter em cada mão (palmas voltadas para as laterais das pernas).
Posicione as pernas na largura dos ombros com os pés ligeiramente apontados para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo compromete o equilíbrio — e preserve a coluna reta. Essa é a posição inicial. Obs.: esta descrição usa a posição média, que trabalha o desenvolvimento geral; você pode usar outras posições de pés se preferir.
Desça lentamente flexionando os joelhos, mantendo o tronco ereto e a cabeça erguida. Continue descendo até tocar levemente o banco atrás de você. Inspire durante essa fase. Dica: os joelhos devem formar uma linha imaginária com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha (passarem dos dedos), você está sobrecarregando o joelho de forma inadequada.
Suba expirando, empurrando o chão principalmente com os calcanhares enquanto estende as pernas e retorna à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Squat_To_A_Bench'),
  ('Subida no Step com Halter', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com postura ereta segurando um halter em cada mão (palmas voltadas para as laterais das pernas).
Coloque o pé direito sobre a plataforma elevada. Suba estendendo o quadril e o joelho da perna direita. Use principalmente o calcanhar para elevar o restante do corpo e posicione o pé esquerdo também sobre a plataforma. Expire ao executar o esforço para subir.
Desça com a perna esquerda, flexionando o quadril e o joelho da perna direita enquanto inspira. Retorne à posição inicial colocando o pé direito ao lado do esquerdo no chão.
Repita com a perna direita pelo número de repetições recomendado e, em seguida, execute com a perna esquerda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Step_Ups'),
  ('Extensão de Tríceps com Halter — Pegada Pronada', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite em um banco plano segurando dois halteres diretamente acima dos ombros, com os braços totalmente estendidos formando um ângulo de 90 graus com o tronco e o chão.
As palmas das mãos devem estar voltadas para frente e os cotovelos devem estar fechados. Essa é a posição inicial.
Inspire e desça os halteres lentamente até próximo das orelhas. Mantenha a parte superior dos braços estacionária e os cotovelos fechados.
Expire e use o tríceps para retornar os pesos à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dumbbell_Tricep_Extension_-Pronated_Grip'),
  ('Alongamento Dinâmico de Costas', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com os pés na largura dos ombros. Essa é a posição inicial.
Mantendo os braços estendidos, balance-os para frente de 5 a 10 vezes, aumentando progressivamente a amplitude do movimento a cada repetição até que os braços fiquem acima da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dynamic_Back_Stretch'),
  ('Alongamento Dinâmico de Peito', 'Peito', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com as mãos juntas e os braços estendidos diretamente à sua frente. Essa é a posição inicial.
Mantendo os braços estendidos, leve-os rapidamente para trás o máximo possível e traga-os de volta, como se fosse bater palmas de forma exagerada. Repita de 5 a 10 vezes, aumentando a velocidade progressivamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Dynamic_Chest_Stretch'),
  ('Rosca com Barra W', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé segurando a Barra W pela pegada aberta nas extremidades externas. As palmas devem estar voltadas para frente e ligeiramente inclinadas para dentro devido ao formato da barra. Mantenha os cotovelos próximos ao tronco. Essa é a posição inicial.
Mantendo a parte superior dos braços estacionária, expire e execute a rosca contraindo os bíceps. Foque apenas no movimento dos antebraços.
Continue subindo até que os bíceps estejam totalmente contraídos e a barra esteja na altura dos ombros. Segure a posição contraída por um momento, apertando os bíceps.
Inspire e desça a barra lentamente até a posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'EZ-Bar_Curl'),
  ('Skullcrusher com Barra W', 'Tríceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Com pegada fechada, levante a Barra W e segure-a com os cotovelos alinhados enquanto se deita no banco. Os braços devem estar perpendiculares ao chão. Essa é a posição inicial.
Mantendo a parte superior dos braços estacionária, desça a barra flexionando os cotovelos. Inspire durante essa fase. Pause quando a barra estiver diretamente acima da testa.
Suba a barra de volta à posição inicial estendendo os cotovelos e expirando.
Repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'EZ-Bar_Skullcrusher'),
  ('Círculos com os Cotovelos', 'Ombros', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se ou fique em pé com os pés levemente afastados.
Apoie as mãos nos ombros com os cotovelos na altura dos ombros e apontados para os lados.
Faça círculos lentos com os cotovelos. Expire ao iniciar o círculo e inspire ao completá-lo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Elbow_Circles'),
  ('Cotovelo ao Joelho', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite no chão cruzando a perna direita sobre o joelho esquerdo flexionado. Entrelace as mãos atrás da cabeça, começando com as escápulas no chão. Essa é a posição inicial.
Execute o movimento flexionando a coluna e rotacionando o tronco para trazer o cotovelo esquerdo ao joelho direito.
Retorne à posição inicial e repita o movimento pelo número de repetições desejado antes de trocar de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Elbow_to_Knee'),
  ('Cotovelos para Trás', 'Peito', ARRAY['Ombros']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com postura ereta.
Apoie as duas mãos na lombar com os dedos apontando para baixo e os cotovelos abertos para os lados.
Puxe suavemente os cotovelos para trás, tentando aproximá-los um do outro.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Elbows_Back'),
  ('Afundo Posterior Elevado', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione a barra no rack na altura dos ombros com a carga adequada. Coloque uma plataforma elevada e curta atrás de você.
Encaixe a barra na parte superior das costas, mantendo a coluna arqueada e tensa. Suba na plataforma com os dois pés. Essa é a posição inicial.
Inicie o movimento dando um passo para trás com uma perna. Desça flexionando o quadril e o joelho até que o joelho toque o chão.
Pause e estenda o quadril e o joelho para subir, retornando completamente à posição inicial antes de trocar de perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Elevated_Back_Lunge'),
  ('Remada na Polia com Plataforma Elevada', 'Costas', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Pegue uma plataforma (pode ser de step ou de elevação de panturrilha) com cerca de 10 a 15 cm de altura.
Coloque-a no assento da máquina de remada na polia.
Sente-se na máquina e apoie os pés na plataforma frontal ou na barra de apoio, certificando-se de que os joelhos fiquem levemente flexionados e não travados.
Incline o tronco para frente mantendo o alinhamento natural da coluna e pegue os triângulos (V-bar).
Com os braços estendidos, puxe o cabo até que o tronco forme um ângulo de 90 graus com as pernas. A coluna deve estar levemente arqueada e o peito projetado para frente. Você deve sentir um bom alongamento no dorsal enquanto segura o cabo à frente. Essa é a posição inicial.
Mantendo o tronco fixo, puxe as alças em direção ao abdômen, mantendo os cotovelos próximos ao corpo, até tocar o abdômen. Expire durante o movimento. Nesse ponto, contraia bem os músculos das costas. Segure a contração por um segundo e retorne lentamente à posição inicial inspirando.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Elevated_Cable_Rows'),
  ('Elíptico', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Intermediário', 'Para começar, suba no elíptico e selecione a opção desejada no menu. A maioria dos aparelhos tem um modo manual ou programas pré-definidos. Em geral, você pode inserir idade e peso para estimar as calorias gastas. A inclinação pode ser ajustada para modificar a intensidade do treino.
Use as alças para monitorar a frequência cardíaca e manter uma intensidade adequada durante o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Elliptical_Trainer'),
  ('Abdominal na Bola de Pilates', 'Abdômen', ARRAY[]::text[], 'Bola', 'Força', 'Iniciante', 'Deite sobre uma bola de pilates com a parte inferior das costas pressionada contra a superfície esférica. Os joelhos devem estar flexionados e os pés firmes no chão. O tronco superior deve estar apoiado sobre a bola. Os braços podem ficar ao lado do corpo ou cruzados sobre o peito para evitar tensão no pescoço.
Desça o tronco em posição de alongamento mantendo o pescoço fixo o tempo todo. Essa é a posição inicial.
Com o quadril fixo, contraia o abdômen e eleve os ombros e o tronco até sentir uma boa contração abdominal. Os braços devem apenas deslizar pelas laterais das pernas (se estiverem ao lado) ou permanecer cruzados sobre o peito. A parte inferior das costas deve sempre estar em contato com a bola. Expire durante o movimento e mantenha a contração por um segundo.
Inspire e retorne à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Exercise_Ball_Crunch'),
  ('Encolhimento de Joelhos na Bola de Pilates', 'Abdômen', ARRAY[]::text[], 'Bola', 'Força', 'Iniciante', 'Posicione uma bola de pilates próxima a você e deite no chão na posição de flexão de braço, com as mãos no chão na largura dos ombros.
Apoie as canelas sobre a bola de pilates. Dica: nesse ponto, as pernas devem estar totalmente estendidas com as canelas sobre a bola e o tronco superior na posição de flexão, apoiado pelos dois braços estendidos. Essa é a posição inicial.
Mantendo as costas completamente retas e o tronco estacionário, puxe os joelhos em direção ao peito expirando, permitindo que a bola role para frente sob os tornozelos. Contraia o abdômen e segure a posição por um segundo.
Estenda lentamente as pernas, rolando a bola de volta à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Exercise_Ball_Pull-In'),
  ('Supino no Chão Unilateral com Kettlebell — Amplitude Estendida', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Iniciante', 'Deite no chão e posicione um kettlebell para pressionar com um braço, segurando pela alça. A perna do mesmo lado em que você vai pressionar deve estar flexionada, com o joelho cruzando a linha central do corpo.
Pressione o kettlebell estendendo o cotovelo e aduzindo o braço, empurrando-o acima do corpo. Retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Extended_Range_One-Arm_Kettlebell_Floor_Press'),
  ('Rotação Externa com Halter', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite de lado em um banco plano segurando um halter com um braço e usando a outra mão dobrada sobre o banco como apoio para a cabeça.
Flexione o cotovelo do braço que segura o halter de modo a criar um ângulo de 90 graus entre o braço e o antebraço. Dica: mantenha o braço paralelo ao tronco.
Flexione o cotovelo mantendo a parte superior do braço estacionária, de modo que o antebraço fique paralelo ao chão e perpendicular ao tronco (Dica: o antebraço ficará diretamente à sua frente). A parte superior do braço deve permanecer ao lado do tronco e paralela ao chão. Essa é a posição inicial.
Expirando, faça a rotação externa do antebraço de modo que o halter seja levantado em movimento semicircular, mantendo o ângulo de 90 graus entre o braço e o antebraço. Continue a rotação até que o antebraço fique perpendicular ao chão e apontando para o teto. Segure a contração por um segundo.
Inspirando, retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado e, em seguida, troque de braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'External_Rotation'),
  ('Rotação Externa com Elástico', 'Ombros', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda o elástico em um poste. O elástico deve estar na mesma altura do cotovelo. Fique de lado com o lado esquerdo voltado para o elástico, a alguns passos de distância.
Segure a extremidade do elástico com a mão direita e mantenha o cotovelo firmemente junto ao corpo. É recomendável prender uma almofada ou rolo de espuma no cotovelo para mantê-lo fixo.
Com a parte superior do braço posicionada, o cotovelo deve estar flexionado em 90 graus e a mão cruzando a frente do tronco. Essa é a posição inicial.
Execute o movimento rotacionando o braço como em um movimento de backhand, mantendo o cotovelo fixo.
Continue até onde conseguir, pause e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'External_Rotation_with_Band'),
  ('Rotação Externa na Polia', 'Ombros', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Ajuste a polia na mesma altura do cotovelo. Fique de lado com o lado esquerdo voltado para a polia, a alguns passos de distância.
Segure o cabo com a mão direita e mantenha o cotovelo firmemente junto ao corpo. É recomendável prender uma almofada ou rolo de espuma no cotovelo para mantê-lo fixo.
Com a parte superior do braço posicionada, o cotovelo deve estar flexionado em 90 graus e a mão cruzando a frente do tronco. Essa é a posição inicial.
Execute o movimento rotacionando o braço como em um movimento de backhand, mantendo o cotovelo fixo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'External_Rotation_with_Cable'),
  ('Face Pull na Polia', 'Ombros', ARRAY['Costas']::text[], 'Cabo', 'Força', 'Intermediário', 'De frente para uma polia alta com corda ou alça dupla acoplada, puxe o peso diretamente em direção ao rosto, abrindo as mãos durante o movimento. Mantenha os cotovelos paralelos ao chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Face_Pull'),
  ('Caminhada do Fazendeiro', 'Antebraço', ARRAY['Abdômen','Glúteos','Posterior','Costas','Quadríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Podem ser usados diversos equipamentos para a caminhada do fazendeiro. O exercício também pode ser realizado com halteres pesados ou barras curtas caso os implementos específicos não estejam disponíveis. Comece posicionando-se entre os implementos.
Pegue as alças e levante os pesos, empurrando pelos calcanhares, mantendo as costas retas e a cabeça erguida.
Caminhe com passos curtos e rápidos, sem esquecer de respirar. Percorra uma distância definida, normalmente de 15 a 30 metros, o mais rápido possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Farmers_Walk'),
  ('Skipping Rápido', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Comece em uma posição relaxada com uma perna ligeiramente à frente. Essa é a posição inicial.
Execute o skipping no padrão passo-salto: direita-direita-passo, esquerda-esquerda-passo, alternando continuamente.
Realize o skipping rápido mantendo contato próximo com o chão e reduzindo o tempo de voo, movendo-se o mais rápido possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Fast_Skipping'),
  ('Rosca de Dedos com Barra', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Segure uma barra com as duas mãos, palmas voltadas para cima, com as mãos na largura dos ombros.
Apoie os pés planos no chão, ligeiramente mais afastados que a largura dos ombros. Essa é a posição inicial.
Abaixe a barra o máximo possível estendendo os dedos. Permita que a barra role pelas mãos e a segure na última falange dos dedos.
Feche as mãos e suba a barra o máximo possível expirando. Mantenha a contração no topo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Finger_Curls'),
  ('Crucifixo no Banco Plano na Polia', 'Peito', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Posicione um banco plano entre duas polias baixas de modo que, ao se deitar, o peito fique alinhado com as polias.
Deite-se no banco e mantenha os pés no chão.
Peça ajuda a alguém para te entregar as alças. Segure cada alça individual com a pegada com as palmas voltadas para cima.
Estenda os braços ao lado do corpo com uma leve flexão nos cotovelos. Dica: mantenha essa leve flexão durante todo o movimento. Os braços devem estar paralelos ao chão. Essa é a posição inicial.
Eleve os braços em arco semicircular diretamente à frente, puxando os cabos até que as mãos se encontrem no topo do movimento. Contraia o peito durante o movimento e expire ao executá-lo. Segure a contração por um segundo no topo. Dica: na posição final, os braços devem estar perpendiculares ao tronco e ao chão, tocando-se acima do peito.
Retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Flat_Bench_Cable_Flyes'),
  ('Encolhimento de Pernas no Banco Plano', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite em um colchonete ou banco plano com as pernas para fora da extremidade.
Apoie as mãos sob os glúteos com as palmas para baixo ou segure as laterais do banco. Estenda as pernas. Essa é a posição inicial.
Flexione os joelhos e puxe as coxas em direção ao abdômen expirando. Continue até que os joelhos fiquem próximos ao peito. Segure a posição contraída por um segundo.
Inspire e retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Flat_Bench_Leg_Pull-In'),
  ('Elevação de Pernas Deitado no Banco Plano', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite com as costas no banco e as pernas estendidas para fora da extremidade.
Apoie as mãos sob os glúteos com as palmas para baixo ou segure as laterais do banco. Essa é a posição inicial.
Mantendo as pernas estendidas — o mais retas possível, com os joelhos levemente flexionados — eleve-as até formarem um ângulo de 90 graus com o chão. Expire durante essa fase e segure a contração no topo por um segundo.
Inspire e desça as pernas lentamente de volta à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Flat_Bench_Lying_Leg_Raise'),
  ('Rosca no Banco Inclinado com Halter — Ênfase no Flexor', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Segure o halter mais próximo da extremidade lateral afastada de você, deixando mais peso do lado mais próximo. (Essa pegada pode ser aplicada em todos os exercícios de rosca com halter para um efeito diferenciado.) Execute a rosca no banco inclinado normalmente, mas mantenha os pulsos recuados o máximo possível para neutralizar qualquer tensão sobre eles.
Sente-se em um banco inclinado a 45 graus segurando um halter em cada mão.
Deixe os braços pendurados ao lado do corpo, com os cotovelos fechados, e vire as palmas para frente com os polegares apontando para fora. Dica: mantenha essa posição das mãos durante todo o movimento — não gire os pulsos ao subir. Essa é a posição inicial.
Suba os dois halteres ao mesmo tempo até contrair completamente os bíceps e expire. Dica: não balance os braços nem use impulso. Mantenha o movimento controlado o tempo todo. Segure a posição contraída por um segundo no topo.
Inspire e retorne lentamente à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Flexor_Incline_Dumbbell_Curls'),
  ('Glute-Ham Raise no Chão', 'Posterior', ARRAY['Panturrilha','Glúteos']::text[], 'Nenhum', 'Força', 'Intermediário', 'Você pode realizar este exercício com a ajuda de um parceiro ou prendendo os pés sob algo estável.
Comece ajoelhado com as coxas e o tronco eretos. Se usar um parceiro, ele segurará firmemente seus pés para mantê-los na posição. Essa é a posição inicial.
Desça o corpo estendendo os joelhos, tomando cuidado para NÃO flexionar o quadril durante o movimento.
Apoie as mãos no chão ao chegar ao fim. Este exercício é muito difícil e você pode não conseguir realizá-lo sem ajuda. Use os braços para impulsionar levemente o retorno à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Floor_Glute-Ham_Raise'),
  ('Supino no Chão', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Ajuste os suportes (j-hooks) na altura adequada para enganchar a barra. Deite no chão com a cabeça próxima à extremidade do power rack. Mantendo as escápulas retraídas, retire a barra dos ganchos.
Desça a barra em direção à parte inferior do peito ou ao abdômen superior, apertando a barra e tentando puxá-la lateralmente durante a descida. Mantenha os cotovelos fechados durante todo o movimento. Desça até que a parte superior do braço toque o chão e pause, evitando que o peso bata ou quique no chão.
Empurre a barra de volta para cima o mais rápido possível, mantendo a barra, os pulsos e os cotovelos alinhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Floor_Press'),
  ('Supino no Chão com Correntes', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Ajuste os suportes (j-hooks) na altura adequada para enganchar a barra. Para este exercício, pendure as correntes diretamente sobre as extremidades da barra, procurando mantê-las afastadas dos pesos.
Deite no chão com a cabeça próxima à extremidade do power rack. Mantendo as escápulas retraídas, retire a barra dos ganchos.
Desça a barra em direção à parte inferior do peito ou ao abdômen superior, apertando a barra e tentando puxá-la lateralmente durante a descida. Mantenha os cotovelos fechados durante todo o movimento. Desça até que a parte superior do braço toque o chão e pause, evitando que o peso bata ou quique no chão.
Empurre a barra de volta para cima o mais rápido possível, mantendo a barra, os pulsos e os cotovelos alinhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Floor_Press_with_Chains'),
  ('Flutter Kicks', 'Glúteos', ARRAY['Posterior']::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de bruços em um banco plano com o quadril na borda da extremidade, as pernas estendidas com os pés elevados do chão e os braços sobre o banco segurando a borda frontal.
Contraia os glúteos e os isquiotibiais e estenda as pernas até que fiquem niveladas com o quadril. Essa é a posição inicial.
Inicie o movimento elevando a perna esquerda mais alto que a direita.
Desça a perna esquerda enquanto sobe a direita.
Continue alternando dessa forma (como se estivesse fazendo um batimento de pernas na natação) até completar o número de repetições recomendado para cada perna. Mantenha o movimento controlado o tempo todo. Dica: respire normalmente durante o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Flutter_Kicks'),
  ('Automassagem do Pé (SMR)', 'Panturrilha', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Este exercício alonga a fáscia dos músculos dos pés. Sente-se com os sapatos removidos. Use um rolo específico para pés ou um objeto similar, como um pedaço de tubo de PVC, e posicione o pé sobre ele no arco plantar. Essa é a posição inicial.
Pressione firmemente, rolando pelo arco plantar. Segure por 10 a 30 segundos e, em seguida, troque de pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Foot-SMR'),
  ('Arrasto Frontal com Empurrão no Trenó', 'Peito', ARRAY['Panturrilha','Glúteos','Posterior','Quadríceps','Ombros','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Acople uma corrente ou corda com alça dupla ao trenó. Você deve estar de costas para o trenó, segurando uma alça em cada mão.
Inicie o movimento avançando um passo. Inclinando o tronco para frente, estenda pernas e quadril para se mover, pausando a cada passo para estender os cotovelos e empurrar as mãos para frente. Continue avançando até retornar à posição inicial, pronto para o próximo empurrão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Forward_Drag_with_Press'),
  ('Agachamento Frankenstein', 'Quadríceps', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício ensina o posicionamento correto da barra e do corpo durante o clean e o agachamento frontal.
Posicione a barra na frente dos ombros, solte o grip e estenda os braços à frente. Os ombros devem ser empurrados para frente para criar uma prateleira, e a barra deve estar em contato com a garganta. Certifique-se de mover apenas as escápulas para frente; não arredonde a coluna torácica.
Agache flexionando os joelhos e os quadris, sentando-se entre as pernas. Mantenha o tronco ereto, os braços elevados e os ombros para frente — a barra deve permanecer no lugar. Desça até o fundo do agachamento, até que os isquiotibiais toquem as panturrilhas.
Retorne à posição ereta impulsionando pela parte da frente do calcanhar e estendendo os joelhos e os quadris.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Frankenstein_Squat'),
  ('Agachamento com Salto Livre', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Corpo', 'Força', 'Intermediário', 'Cruze os braços sobre o peito.
Com a cabeça erguida e as costas retas, posicione os pés na largura dos ombros.
Mantendo as costas retas e o peito erguido, agache ao inspirar até que as coxas fiquem paralelas ao chão ou abaixo dele.
Empurrando principalmente com a parte da frente dos pés, salte verticalmente o mais alto possível, usando as coxas como molas. Expire durante essa parte do movimento.
Ao tocar o chão novamente, imediatamente agache e salte outra vez.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Freehand_Jump_Squat'),
  ('Saltos de Sapo', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Fique em pé com as mãos atrás da cabeça e agache mantendo o tronco ereto e a cabeça levantada. Esta será sua posição inicial.
Salte para frente alguns passos, evitando saltar desnecessariamente alto. Ao aterrissar, absorva o impacto com as pernas e salte novamente. Repita esse movimento de 5 a 10 vezes.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Frog_Hops'),
  ('Abdominal de Sapo', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Intermediário', 'Deite com as costas planas no chão (ou colchonete) e as pernas estendidas à frente.
Dobre os joelhos e posicione as faces externas das coxas no chão (ou colchonete) enquanto junta as plantas dos pés.
Empurre as plantas dos pés e traga-as o mais perto possível de você, mantendo as faces externas das coxas no chão (ou quase tocando). Dica: Nessa posição, as pernas devem formar um formato de losango.
Cruze os braços à frente tocando os ombros opostos. Esta será sua posição inicial.
Ao expirar, achate a lombar contra o chão enquanto sobe o tronco. Dica: Será como executar o primeiro ¼ de movimento de um abdominal. Mantenha a posição do topo por um segundo.
Ao inspirar, abaixe lentamente de volta à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Frog_Sit-Ups'),
  ('Agachamento Frontal com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Avançado', 'Este exercício é mais bem realizado dentro de um rack de agachamento por segurança. Para começar, ajuste a barra na altura que melhor se adequa à sua estatura. Com a barra carregada, passe os braços por baixo dela mantendo os cotovelos altos e o braço levemente acima da paralela com o chão. Apoie a barra sobre os deltoides e cruze os braços segurando a barra para total controle.
Retire a barra do rack empurrando com as pernas e ao mesmo tempo erguendo o tronco.
Afaste-se do rack e posicione as pernas na largura dos ombros, com as pontas dos pés levemente voltadas para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo pode desestabilizar o equilíbrio — e mantenha as costas retas. Esta será sua posição inicial. (Nota: Usaremos a posição média descrita acima, que trabalha o desenvolvimento geral; porém você pode escolher qualquer uma das três posições descritas na seção de posicionamento dos pés.)
Comece a descer lentamente dobrando os joelhos enquanto mantém a postura ereta com a cabeça erguida. Continue descendo até o ângulo entre a coxa e a panturrilha ficar levemente abaixo de 90 graus (ponto em que as coxas ficam abaixo da paralela com o chão). Inspire durante essa fase do movimento. Dica: Se o exercício for executado corretamente, a frente dos joelhos deve formar uma linha imaginária perpendicular ao chão alinhada com as pontas dos pés. Se os joelhos ultrapassarem essa linha, você estará sobrecarregando as articulações indevidamente.
Comece a subir a barra expirando, empurrando o chão principalmente com o meio do pé enquanto estende as pernas e retorna à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Barbell_Squat'),
  ('Agachamento Frontal com Barra até o Banco', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Avançado', 'Este exercício é mais bem realizado dentro de um rack de agachamento por segurança. Para começar, posicione um banco plano atrás de você e ajuste a barra na altura que melhor se adequa à sua estatura. Com a barra carregada, passe os braços por baixo dela mantendo os cotovelos altos e o braço levemente acima da paralela com o chão. Apoie a barra sobre os deltoides e cruze os braços segurando a barra para total controle.
Retire a barra do rack empurrando com as pernas e ao mesmo tempo erguendo o tronco.
Afaste-se do rack e posicione as pernas na largura dos ombros, com as pontas dos pés levemente voltadas para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo pode desestabilizar o equilíbrio — e mantenha as costas retas. Esta será sua posição inicial. (Nota: Usaremos a posição média descrita acima, que trabalha o desenvolvimento geral; porém você pode escolher qualquer uma das três posições descritas na seção de posicionamento dos pés.)
Comece a descer lentamente dobrando os joelhos enquanto mantém a postura ereta com a cabeça erguida. Continue descendo até tocar o banco com os glúteos. Inspire durante essa fase do movimento. Dica: Se o exercício for executado corretamente, a frente dos joelhos deve formar uma linha imaginária perpendicular ao chão alinhada com as pontas dos pés. Se os joelhos ultrapassarem essa linha, você estará sobrecarregando as articulações indevidamente.
Comece a subir a barra expirando, empurrando o chão principalmente com o calcanhar enquanto estende as pernas e retorna à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Barbell_Squat_To_A_Bench'),
  ('Salto Frontal na Caixa', 'Posterior', ARRAY['Glúteos','Quadríceps','Panturrilha']::text[], 'Outro', 'Cardio', 'Iniciante', 'Posicione uma caixa de altura adequada a 30–60 cm à sua frente. Fique em pé com os pés na largura dos ombros. Esta será sua posição inicial.
Faça um agachamento curto em preparação para o salto, balançando os braços para trás.
Impulsione-se saindo dessa posição, estendendo quadris, joelhos e tornozelos para saltar o mais alto possível. Leve os braços para frente e para cima.
Aterrisse na caixa com os joelhos flexionados, absorvendo o impacto com as pernas. Você pode saltar de volta ao chão ou, preferencialmente, descer um pé de cada vez.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Box_Jump'),
  ('Elevação Frontal na Polia', 'Ombros', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Selecione o peso em uma polia baixa e segure o acessório de cabo com a mão esquerda.
Fique de costas para a polia e deixe o braço estendido para baixo com o cabo na frente das coxas, palma voltada para a coxa. Esta será sua posição inicial.
Mantendo o tronco firme (sem balançar), eleve o braço esquerdo à frente com uma leve flexão no cotovelo e a palma sempre voltada para baixo. Continue subindo até o braço ficar levemente acima da paralela com o chão. Expire ao executar essa parte do movimento e faça uma breve pausa no topo.
Ao inspirar, abaixe o braço lentamente de volta à posição inicial.
Após completar todas as repetições recomendadas com esse braço, troque para o braço direito e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Cable_Raise'),
  ('Saltos Frontais sobre Cones (ou obstáculos)', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Posicione uma fileira de cones ou pequenos obstáculos a alguns passos de distância entre si.
Fique em pé na frente do primeiro cone com os pés na largura dos ombros. Esta será sua posição inicial.
Salte com os dois pés sobre o primeiro cone, balançando ambos os braços durante o salto.
Absorva o impacto da aterrissagem dobrando os joelhos e, ao sair desse salto, pule sobre o próximo cone.
Continue até ter pulado sobre todos os cones.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Cone_Hops_or_hurdle_hops'),
  ('Elevação Frontal com Halteres', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue dois halteres e fique em pé com o tronco ereto e os halteres na frente das coxas, braços estendidos e palmas voltadas para as coxas. Esta será sua posição inicial.
Mantendo o tronco firme (sem balançar), eleve o halter esquerdo à frente com uma leve flexão no cotovelo e as palmas sempre voltadas para baixo. Continue subindo até o braço ficar levemente acima da paralela com o chão. Expire ao executar essa parte do movimento e faça uma breve pausa no topo. Inspire após a pausa.
Abaixe o halter esquerdo lentamente à posição inicial enquanto simultaneamente eleva o halter direito.
Continue alternando os braços até completar todas as repetições recomendadas para cada lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Dumbbell_Raise'),
  ('Elevação Frontal com Halteres no Banco Inclinado', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco inclinado com a inclinação entre 30 e 60 graus, segurando um halter em cada mão. Dica: Você pode variar o ângulo para trabalhar o músculo de formas diferentes.
Estenda os braços à frente com as palmas voltadas para baixo e os halteres a cerca de 2 cm acima das coxas. Esta será sua posição inicial.
Eleve os halteres lentamente até ficarem levemente acima dos ombros, mantendo os cotovelos travados. Contraia por um segundo no topo e expire durante essa fase do movimento. Dica: Mantenha a cabeça apoiada no banco e os pés no chão o tempo todo.
Abaixe os braços de volta à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Incline_Dumbbell_Raise'),
  ('Elevação Frontal de Pernas', 'Posterior', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique em pé ao lado de uma cadeira ou outro apoio, segurando com uma mão.
Balance a perna para frente mantendo-a estendida. Continue com um movimento descendente, levando a perna o máximo para trás que sua flexibilidade permitir. Repita de 5 a 10 vezes e, em seguida, troque de perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Leg_Raises'),
  ('Elevação Frontal com Anilha', 'Ombros', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Em pé, segure uma anilha com ambas as mãos nas posições de 3 e 9 horas. As palmas devem estar voltadas uma para a outra, os braços estendidos com uma leve flexão nos cotovelos e a anilha posicionada próxima à cintura, à frente do corpo. Dica: Os braços permanecerão nessa posição durante todo o exercício. Esta será sua posição inicial.
Eleve a anilha lentamente ao expirar até ficar levemente acima da altura dos ombros. Segure a contração por um segundo. Dica: Não balance o peso nem dobre os cotovelos. O tronco deve permanecer estático durante todo o movimento.
Ao inspirar, abaixe a anilha lentamente de volta à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Plate_Raise'),
  ('Elevação Frontal e Pullover', 'Peito', ARRAY['Costas','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Deite em um banco plano segurando uma barra com pegada pronada (palmas para baixo) a cerca de 38 cm de distância entre as mãos.
Apoie a barra nas coxas superiores, estenda os braços e trave-os mantendo uma leve flexão nos cotovelos. Esta será sua posição inicial.
Eleve o peso em um movimento semicircular mantendo os braços retos ao inspirar. Continue o movimento até a barra estar do outro lado, acima da cabeça. (Dica: a barra percorrerá aproximadamente 180 graus.) Nesse ponto, os braços devem estar paralelos ao chão com as palmas voltadas para o teto.
Retorne a barra à posição inicial revertendo o movimento ao expirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Raise_And_Pullover'),
  ('Agachamento Frontal (Pegada de Clean)', 'Quadríceps', ARRAY['Abdômen','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione a barra no rack levemente abaixo da altura dos ombros. Apoie a barra sobre os deltoides, pressionando as clavículas, e toque levemente a garganta. As mãos devem estar na pegada de clean, tocando a barra apenas com os dedos para ajudar a mantê-la no lugar.
Retire a barra do rack empurrando com as pernas e ao mesmo tempo erguendo o tronco. Afaste-se do rack e posicione os pés na largura dos ombros, com as pontas levemente voltadas para fora. Mantenha a cabeça e os cotovelos elevados o tempo todo. Esta será sua posição inicial.
Dobre os joelhos e desça sentando entre as pernas. Continue descendo até os isquiotibiais tocarem as panturrilhas. Mantenha os joelhos alinhados com os pés, usando conscientemente os abdutores para empurrar os joelhos para fora durante o agachamento.
Comece a subir a barra ao expirar, empurrando o chão principalmente com o calcanhar ou o meio do pé enquanto estende as pernas e retorna à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Squat_Clean_Grip'),
  ('Agachamento Frontal com Dois Kettlebells', 'Quadríceps', ARRAY['Panturrilha','Glúteos']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Faça o clean de dois kettlebells até os ombros. Para isso, estenda as pernas e os quadris puxando os kettlebells em direção aos ombros. Gire os punhos durante o movimento.
Olhando sempre à frente, agache o mais baixo possível e faça uma pausa no fundo. Ao descer, empurre os joelhos para fora. Você deve se sentar entre as pernas mantendo o tronco ereto, com a cabeça e o peito para cima.
Suba impulsionando pelos calcanhares e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Squats_With_Two_Kettlebells'),
  ('Elevação Frontal com Dois Halteres', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue dois halteres e fique em pé com o tronco ereto e os halteres na frente das coxas, braços estendidos e palmas voltadas para as coxas. Esta será sua posição inicial.
Mantendo o tronco firme (sem balançar), eleve os dois halteres à frente com uma leve flexão nos cotovelos e as palmas sempre voltadas para baixo. Continue subindo até os braços ficarem levemente acima da paralela com o chão. Expire ao executar essa parte do movimento e faça uma breve pausa no topo.
Ao inspirar, abaixe os halteres lentamente de volta à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Front_Two-Dumbbell_Raise'),
  ('Puxada com Amplitude Total de Movimento', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Intermediário', 'Em pé ou sentado em um banco alto, segure dois cabos de alça (stirrup) presos às polias altas. Pegue com a mão oposta de forma que os braços se cruzem à sua frente e as palmas fiquem voltadas para frente.
Mantenha o peito erguido e uma leve curvatura lombar, puxe as alças para baixo como em uma puxada normal. A amplitude de movimento seguirá um arco. Durante o movimento, gire as mãos de forma que na posição final as palmas fiquem voltadas uma para a outra, em vez de para frente. Retorne lentamente à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Full_Range-Of-Motion_Lat_Pulldown'),
  ('Barra Fixa Esternal de Gironda', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Intermediário', 'Segure a barra de barra fixa com pegada supinada (palmas voltadas para você) na largura dos ombros.
Fique pendurado com os braços totalmente estendidos, empurre o peito para fora e incline o tronco para trás. Dica: Você ficará inclinado para trás durante todo o movimento. Esta será sua posição inicial.
Comece a se puxar em direção à barra com a coluna arqueada durante todo o movimento e a cabeça inclinada o máximo possível para longe da barra. Expire ao executar essa parte do movimento. Dica: No ponto mais alto do movimento, os quadris e as pernas estarão a cerca de 45 graus em relação ao chão.
Continue puxando até a clavícula passar pela barra e a parte inferior do peito ou o esterno tocá-la. Mantenha a contração por um segundo. Dica: Ao concluir essa fase, a cabeça estará paralela ao chão.
Comece a descer lentamente de volta à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Gironda_Sternum_Chins'),
  ('Elevação Glúteo-Femoral', 'Posterior', ARRAY['Panturrilha','Glúteos']::text[], 'Máquina', 'Força', 'Intermediário', 'Comece ajustando o equipamento ao seu corpo. Posicione os pés contra a plataforma entre os rolos, deitando de bruços. Os joelhos devem ficar logo atrás do suporte.
Inicie o movimento a partir da posição mais baixa. Mantenha as costas arqueadas e comece o movimento flexionando os joelhos. Pressione os dedos dos pés contra a plataforma ao fazer isso. Mantenha a parte superior do corpo alinhada e continue até ficar ereto.
Retorne à posição inicial de forma controlada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Glute_Ham_Raise'),
  ('Kickback de Glúteo', 'Glúteos', ARRAY['Posterior']::text[], 'Corpo', 'Força', 'Iniciante', 'Ajoelhe-se no chão ou em um colchonete e apoie-se com os braços estendidos à frente (perpendiculares ao tronco) na posição de flexão, com as mãos na largura dos ombros. A cabeça deve estar olhando para frente e os joelhos devem formar um ângulo de 90 graus entre os isquiotibiais e as panturrilhas. Esta será sua posição inicial.
Ao expirar, eleve a perna direita até os isquiotibiais ficarem alinhados com as costas, mantendo o ângulo de 90 graus. Contraia os glúteos durante todo o movimento e segure a contração no topo por um segundo. Dica: No final do movimento, a coxa deve estar paralela ao chão e a panturrilha perpendicular a ele.
Volte à posição inicial ao inspirar e repita com a perna esquerda.
Continue alternando as pernas até completar todas as repetições recomendadas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Glute_Kickback'),
  ('Agachamento Goblet', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Iniciante', 'Fique em pé segurando um kettlebell leve pelas alças (chifres) perto do peito. Esta será sua posição inicial.
Agache entre as pernas até os isquiotibiais tocarem as panturrilhas. Mantenha o peito e a cabeça erguidos e as costas retas.
Na posição mais baixa, faça uma pausa e use os cotovelos para empurrar os joelhos para fora. Retorne à posição inicial e repita de 10 a 20 repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Goblet_Squat'),
  ('Good Morning', 'Posterior', ARRAY['Abdômen','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra no rack na altura dos ombros. Posicione a barra na parte posterior dos ombros, como no agachamento, e não no topo dos ombros. Mantenha as costas firmes, as escápulas retraídas e os joelhos levemente dobrados. Afaste-se do rack.
Inicie o movimento inclinando o tronco pelos quadris, levando-os para trás enquanto desce até quase a paralela. Mantenha as costas arqueadas e a coluna cervical em alinhamento correto.
Reverta o movimento estendendo os quadris com os glúteos e os isquiotibiais. Continue até retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Good_Morning'),
  ('Good Morning nos Pinos', 'Posterior', ARRAY['Abdômen','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra no rack aproximadamente na altura do estômago. Passe por baixo da barra e posicione-a na parte posterior dos ombros, como no agachamento, e não sobre os trapézios. Na altura correta, você deve estar quase paralelo ao chão ao se curvar. Mantenha as costas firmes, as escápulas retraídas e os joelhos levemente dobrados. Mantenha as costas arqueadas e a coluna cervical em alinhamento correto.
Inicie o movimento estendendo os quadris com os glúteos e os isquiotibiais até ficar em pé com o peso. Abaixe lentamente o peso de volta aos pinos, retornando à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Good_Morning_off_Pins'),
  ('Barra Fixa com Abdominal (Gorilla)', 'Abdômen', ARRAY['Bíceps','Costas']::text[], 'Corpo', 'Força', 'Intermediário', 'Penture-se na barra com pegada supinada (palmas voltadas para você) levemente mais larga que a largura dos ombros.
Dobre os joelhos a 90 graus de forma que as panturrilhas fiquem paralelas ao chão e as coxas perpendiculares a ele. Esta será sua posição inicial.
Ao expirar, suba puxando o corpo enquanto simultaneamente traz os joelhos para cima até a altura do peito. Pare de subir quando o nariz estiver no mesmo nível da barra. Dica: Nesse ponto, o abdominal também deve estar completamente contraído.
Comece a inspirar lentamente enquanto retorna à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Gorilla_Chin_Crunch'),
  ('Alongamento de Virilha e Costas', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Sente-se no chão com os joelhos dobrados e os pés juntos.
Entrelace os dedos atrás da cabeça. Esta será sua posição inicial.
Curve o tronco para baixo, levando os cotovelos para dentro das coxas. Após uma breve pausa, retorne à posição inicial com a cabeça erguida e as costas retas. Repita de 10 a 20 repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Groin_and_Back_Stretch'),
  ('Groiners', 'Quadríceps', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Intermediário', 'Comece na posição de flexão no chão. Esta será sua posição inicial.
Com os dois pés juntos, salte para frente aterrissando com os pés ao lado das mãos. Mantenha a cabeça erguida ao fazer isso.
Retorne à posição inicial e repita imediatamente o movimento, continuando por 10 a 20 repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Groiners'),
  ('Hack Squat', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Iniciante', 'Apoie as costas contra o suporte traseiro da máquina e encaixe os ombros sob as alças de suporte.
Posicione os pés na plataforma na largura dos ombros, com as pontas levemente voltadas para fora. Dica: Mantenha a cabeça erguida e as costas sempre em contato com o suporte.
Segure as alças laterais da máquina e desative as travas de segurança (na maioria dos modelos, isso é feito girando as alças laterais da posição frontal para a diagonal).
Estenda as pernas sem travar os joelhos. Esta será sua posição inicial. (Nota: Usaremos a posição média descrita acima, que trabalha o desenvolvimento geral; porém você pode escolher qualquer uma das três posições descritas na seção de posicionamento dos pés.)
Comece a descer lentamente dobrando os joelhos enquanto mantém a postura ereta com a cabeça erguida (costas sempre no suporte). Continue descendo até o ângulo entre a coxa e a panturrilha ficar levemente abaixo de 90 graus (ponto em que as coxas ficam abaixo da paralela com o chão). Inspire durante essa fase. Dica: A frente dos joelhos deve formar uma linha perpendicular ao chão alinhada com as pontas dos pés. Se os joelhos ultrapassarem essa linha, você estará sobrecarregando as articulações indevidamente.
Comece a subir ao expirar, empurrando o chão principalmente com o calcanhar enquanto estende as pernas e retorna à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hack_Squat'),
  ('Rosca Martelo', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto e um halter em cada mão, segurando-os ao longo do corpo com os cotovelos próximos ao tronco.
As palmas das mãos devem estar voltadas para o tronco. Esta será sua posição inicial.
Mantendo o braço superior fixo, expire e rosqueie o peso para cima contraindo o bíceps. Continue subindo até o bíceps estar totalmente contraído e o halter na altura do ombro. Segure a posição por um breve momento enquanto aperta o bíceps. Dica: Foque em manter o cotovelo estático e mover apenas o antebraço.
Após a breve pausa, inspire e abaixe lentamente os halteres de volta à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hammer_Curls'),
  ('Supino Inclinado com Halteres Pegada Neutra', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco inclinado com um halter em cada mão apoiado sobre as coxas. As palmas das mãos ficarão voltadas uma para a outra.
Use as coxas para ajudar a levantar os halteres um de cada vez até a altura dos ombros.
Com os halteres na altura dos ombros, mantenha a pegada neutra (palmas voltadas uma para a outra). Mantenha os cotovelos abertos com o braço superior alinhado aos ombros (perpendicular ao tronco) e os cotovelos formando um ângulo de 90 graus entre o braço e o antebraço. Esta será sua posição inicial.
Abaixe os halteres lentamente para as laterais ao inspirar. Mantenha o controle total dos halteres o tempo todo.
Ao expirar, empurre os halteres para cima usando os músculos peitorais. Trave os braços na posição contraída, segure por um segundo e comece a descer lentamente. Dica: O movimento de descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, apoie os halteres nas coxas e depois abaixe-os ao chão. Esta é a forma mais segura de guardar os halteres.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hammer_Grip_Incline_DB_Bench_Press'),
  ('Liberação Miofascial de Isquiotibiais (SMR)', 'Posterior', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Iniciante', 'Na posição sentada, estenda as pernas sobre um rolo de espuma posicionado na parte posterior das coxas. Apoie as mãos ao lado ou atrás do corpo para suportar o peso. Esta será sua posição inicial.
Com as mãos, eleve os quadris do chão e transfira o peso para uma perna de cada vez. Relaxe os isquiotibiais da perna que está sendo trabalhada.
Role sobre o espuma da parte inferior do quadril até logo acima da parte posterior do joelho, fazendo pausas de 10 a 30 segundos nos pontos de tensão. Repita para a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hamstring-SMR'),
  ('Alongamento de Isquiotibiais', 'Posterior', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite de costas com uma perna estendida acima de você, com o quadril a 90 graus. Mantenha a outra perna plana no chão.
Passe um cinto, faixa ou corda pela planta do pé. Esta será sua posição inicial.
Puxe o cinto para criar tensão nas panturrilhas e nos isquiotibiais. Mantenha esse alongamento por 10 a 30 segundos e repita com a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hamstring_Stretch'),
  ('Flexão no Handstand', 'Ombros', ARRAY['Tríceps']::text[], 'Corpo', 'Força', 'Avançado', 'De costas para a parede, curve o tronco e apóie as duas mãos no chão na largura dos ombros.
Chute as pernas para cima contra a parede com os braços estendidos. O corpo deve ficar invertido com braços e pernas totalmente estendidos. Mantenha o corpo o mais alinhado possível. Dica: Se for a primeira vez, peça ajuda a um parceiro. Mantenha o rosto voltado para a parede, não para baixo.
Desça lentamente ao inspirar até a cabeça quase tocar o chão. Dica: É extremamente importante descer devagar para evitar lesões na cabeça.
Empurre-se de volta para cima lentamente ao expirar até os cotovelos ficarem quase travados.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Handstand_Push-Ups'),
  ('Hang Clean', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com uma pegada na largura dos ombros, dupla pronada ou em gancho, com a barra pendurada na posição de meia coxa. As costas devem estar retas e levemente inclinadas para frente.
Inicie o movimento estendendo agressivamente quadris, joelhos e tornozelos, impulsionando o peso para cima. Ao fazer isso, eleve os ombros em direção às orelhas.
Imediatamente se recupere impulsionando pelos calcanhares, mantendo o tronco ereto e os cotovelos elevados. Continue até ficar totalmente em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hang_Clean'),
  ('Hang Clean - Abaixo dos Joelhos', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com uma pegada na largura dos ombros, dupla pronada ou em gancho, com a barra logo abaixo dos joelhos. As costas devem estar retas e levemente inclinadas para frente.
Inicie o movimento estendendo agressivamente quadris, joelhos e tornozelos, impulsionando o peso para cima. Ao fazer isso, eleve os ombros em direção às orelhas. Com a extensão completa, passe para a terceira puxada encolhendo os ombros agressivamente e flexionando os braços com os cotovelos para cima e para fora.
No pico da extensão, puxe-se para baixo agressivamente, girando os cotovelos sob a barra. Receba a barra na posição de agachamento frontal — a profundidade depende da altura da barra ao final da terceira puxada. A barra deve estar apoiada sobre os ombros protraídos, tocando levemente a garganta com as mãos relaxadas. Continue descendo até a posição mais funda do agachamento para facilitar a recuperação.
Imediatamente se recupere impulsionando pelos calcanhares, mantendo o tronco ereto e os cotovelos elevados. Continue até ficar totalmente em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hang_Clean_-_Below_the_Knees'),
  ('Hang Snatch', 'Posterior', ARRAY['Abdômen','Panturrilha','Antebraço','Glúteos','Costas','Quadríceps','Ombros']::text[], 'Barra', 'Força', 'Avançado', 'Comece com uma pegada aberta na barra, pronada ou em gancho. Os pés devem estar diretamente abaixo dos quadris com as pontas ligeiramente voltadas para fora. Os joelhos devem estar levemente dobrados e o tronco inclinado para frente. A coluna deve estar totalmente estendida e a cabeça olhando para frente. A barra deve estar na altura dos quadris. Esta será sua posição inicial.
Estenda agressivamente as pernas e os quadris. No pico da extensão, eleve os ombros e permita que os cotovelos se abram para os lados.
Ao mover os pés para a posição de recepção, puxe-se com força para baixo da barra enquanto a eleva acima da cabeça. Receba a barra com o corpo o mais baixo possível e os braços totalmente estendidos acima da cabeça.
Retorne à posição em pé com o peso acima da cabeça. Em seguida, retorne o peso ao chão de forma controlada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hang_Snatch'),
  ('Hang Snatch - Abaixo dos Joelhos', 'Posterior', ARRAY['Abdômen','Panturrilha','Antebraço','Glúteos','Costas','Quadríceps','Ombros']::text[], 'Barra', 'Força', 'Avançado', 'Comece com uma pegada aberta na barra, pronada ou em gancho. Os pés devem estar diretamente abaixo dos quadris com as pontas ligeiramente voltadas para fora. Os joelhos devem estar levemente dobrados e o tronco inclinado para frente. A coluna deve estar totalmente estendida e a cabeça olhando para frente. A barra deve estar logo abaixo dos joelhos. Esta será sua posição inicial.
Estenda agressivamente as pernas e os quadris. No pico da extensão, eleve os ombros e permita que os cotovelos se abram para os lados.
Ao mover os pés para a posição de recepção, puxe-se com força para baixo da barra enquanto a eleva acima da cabeça. Receba a barra com o corpo o mais baixo possível e os braços totalmente estendidos acima da cabeça.
Retorne à posição em pé com o peso acima da cabeça e, em seguida, retorne o peso ao chão de forma controlada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hang_Snatch_-_Below_Knees'),
  ('Good Morning na Barra Suspensa', 'Posterior', ARRAY['Abdômen','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra no rack aproximadamente na altura do estômago. Suspenda a barra usando correntes ou straps.
Passe por baixo da barra e posicione-a na parte posterior dos ombros, como no agachamento, e não sobre os trapézios. Na altura correta, você deve estar quase paralelo ao chão ao se curvar. Mantenha as costas firmes, as escápulas retraídas e os joelhos levemente dobrados. Mantenha as costas arqueadas e a coluna cervical em alinhamento correto.
Inicie o movimento estendendo os quadris com os glúteos e os isquiotibiais até ficar totalmente em pé com o peso.
Abaixe lentamente o peso de volta à posição inicial, onde fica sustentado pelas correntes.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hanging_Bar_Good_Morning'),
  ('Elevação de Pernas Pendurado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Avançado', 'Penture-se na barra com os dois braços totalmente estendidos acima de você, usando pegada aberta ou média. As pernas devem estar estendidas para baixo com a pelve levemente inclinada para trás. Esta será sua posição inicial.
Eleve as pernas até o tronco formar um ângulo de 90 graus com elas. Expire ao executar esse movimento e segure a contração por um segundo.
Retorne lentamente à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hanging_Leg_Raise'),
  ('Pike Pendurado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Avançado', 'Penture-se na barra com as pernas e os pés juntos, usando pegada pronada (palmas voltadas para longe de você) levemente mais larga que a largura dos ombros. Dica: Você pode usar straps de pulso para facilitar a sustentação na barra.
Dobre os joelhos a 90 graus e traga as coxas para frente de forma que as panturrilhas fiquem perpendiculares ao chão e as coxas paralelas a ele. Esta será sua posição inicial.
Eleve as pernas ao expirar até quase tocar a barra com as canelas. Dica: Tente estender as pernas o máximo possível no topo do movimento.
Abaixe as pernas o mais lentamente possível até chegar à posição inicial. Dica: Evite balançar e usar impulso o tempo todo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hanging_Pike'),
  ('Arrancada com Equilíbrio (Heaving Snatch Balance)', 'Quadríceps', ARRAY['Abdômen','Antebraço','Glúteos','Posterior','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício auxilia no aprendizado da arrancada. Comece segurando uma carga leve sobre a parte posterior dos ombros. Os pés devem estar um pouco mais afastados que a largura do quadril, com os dedos levemente voltados para fora — a mesma posição de um agachamento.
Faça uma leve flexão dos joelhos e suba rapidamente para descarregar a barra por um instante. Impulsione o corpo para baixo, elevando a barra acima da cabeça enquanto desce até o agachamento completo.
Retorne à posição em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Heaving_Snatch_Balance'),
  ('Empurrão no Saco Pesado', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Outro', 'Cardio', 'Iniciante', 'Utilize um saco de boxe pesado para este exercício. Fique em pé ao lado do saco, com os pés afastados e escalonados. Coloque a mão no saco na altura do peito. Essa é a posição inicial.
Gire o tronco na cintura e empurre o saco para frente com a máxima força possível. Execute o movimento de forma explosiva, afastando o saco do corpo.
Receba o saco no retorno revertendo o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Heavy_Bag_Thrust'),
  ('Rosca na Polia Alta', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Fique de pé entre dois cabos altos e segure um handle em cada mão. Posicione os braços paralelos ao chão com as palmas voltadas para você. Essa é a posição inicial.
Faça a rosca trazendo os handles em direção às orelhas. Contraia o bíceps e expire durante o movimento. Os braços devem permanecer fixos — apenas os antebraços se movem. Segure por um segundo na posição de contração máxima.
Retorne lentamente os braços à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'High_Cable_Curls'),
  ('Círculos de Quadril (de Quatro)', 'Glúteos', ARRAY['Quadríceps']::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Posicione-se de quatro, apoiado nas mãos e joelhos. Mantendo boa postura, eleve um joelho dobrado do chão. Essa é a posição inicial.
Com o joelho flexionado, faça um arco rotacional com o fêmur, desenhando um círculo amplo com o joelho.
Execute o movimento lentamente pelo número de repetições desejado e repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hip_Circles_prone'),
  ('Extensão de Quadril com Elástico', 'Glúteos', ARRAY['Posterior']::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda uma extremidade do elástico na parte inferior de um suporte e fixe a outra no tornozelo.
De frente para o ponto de fixação, segure o suporte para se estabilizar.
Mantendo a cabeça e o peito elevados, leve a perna resistida para trás o máximo possível, mantendo o joelho estendido.
Retorne a perna à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hip_Extension_with_Bands'),
  ('Flexão de Quadril com Elástico', 'Quadríceps', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda uma extremidade do elástico na parte inferior de um suporte e fixe a outra no tornozelo.
Vire-se de costas para o ponto de fixação.
Mantendo a cabeça e o peito elevados, eleve o joelho até 90 graus e segure por um instante.
Retorne a perna à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hip_Flexion_with_Band'),
  ('Elevação de Quadril com Elástico', 'Glúteos', ARRAY['Panturrilha','Posterior']::text[], 'Elástico', 'Força', 'Iniciante', 'Escolha um elástico adequado e deite-se no meio do rack, fixando o elástico em cada lado. Se o rack não tiver pinos, prenda o elástico com halteres pesados ou objetos similares; certifique-se de que não vão se mover.
Ajuste sua posição para que o elástico fique diretamente sobre o quadril. Dobre os joelhos e apoie os pés no chão. As mãos podem ficar no chão ou segurando o elástico no lugar.
Mantendo os ombros no chão, empurre pelos calcanhares para elevar o quadril, pressionando contra o elástico o mais alto possível.
Segure no topo do movimento e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hip_Lift_with_Band'),
  ('Abraço na Bola', 'Costas', ARRAY['Panturrilha','Glúteos']::text[], 'Bola', 'Alongamento', 'Iniciante', 'Sente-se no chão.
Posicione uma bola de exercício entre as pernas e abaixe o quadril em direção ao chão.
Envolva a bola com os braços para apoiar o corpo. Ajuste as pernas de forma que os pés fiquem planos no chão e os joelhos alinhados com os tornozelos. Mantenha um bom apoio na bola para evitar que ela role e você caia para trás.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hug_A_Ball'),
  ('Abraço de Joelhos ao Peito', 'Costas', ARRAY['Glúteos']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite-se de costas e puxe ambos os joelhos em direção ao peito.
Passe os braços por baixo dos joelhos, não por cima (isso sobrecarregaria as articulações dos joelhos).
Puxe os joelhos lentamente em direção aos ombros. Esse movimento também alonga os glúteos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hug_Knees_To_Chest'),
  ('Salto sobre Barreiras', 'Posterior', ARRAY['Glúteos','Quadríceps','Panturrilha']::text[], 'Outro', 'Cardio', 'Iniciante', 'Monte uma fileira de barreiras ou pequenos obstáculos, deixando alguns passos de distância entre eles.
Fique de pé na frente da primeira barreira com os pés na largura dos ombros. Essa é a posição inicial.
Salte com os dois pés sobre a primeira barreira, balançando os dois braços durante o salto.
Absorva o impacto da aterrissagem dobrando os joelhos e já salte imediatamente para a próxima barreira. Continue até ultrapassar todas as barreiras.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hurdle_Hops'),
  ('Hiperextensão Lombar', 'Costas', ARRAY['Glúteos','Posterior']::text[], 'Outro', 'Força', 'Iniciante', 'Deite-se de bruços no banco de hiperextensão, fixando os tornozelos sob os apoios.
Ajuste o apoio superior, se possível, para que a parte superior das coxas fique plana sobre o apoio largo, permitindo que você se curve na cintura sem restrição.
Com o corpo reto, cruze os braços à frente (preferível) ou atrás da cabeça. Essa é a posição inicial. Dica: você pode segurar um anilha para aumentar a resistência.
Curve o tronco lentamente para baixo o máximo possível, mantendo as costas retas. Inspire durante o movimento. Continue até sentir um bom alongamento nos isquiotibiais ou até não conseguir avançar sem arredondar as costas. Dica: nunca arredonde as costas neste exercício.
Suba o tronco lentamente de volta à posição inicial enquanto expira. Dica: evite arquear as costas além da linha reta e não faça movimentos bruscos com o tronco para proteger a coluna.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hyperextensions_Back_Extensions'),
  ('Hiperextensão Lombar sem Banco Específico', 'Costas', ARRAY['Glúteos','Posterior']::text[], 'Corpo', 'Força', 'Intermediário', 'Com alguém segurando seus pés, deslize até a borda de um banco plano até que o quadril fique fora do banco. Dica: todo o tronco deve ficar suspenso em direção ao chão. A amplitude será menor do que no banco de hiperextensão pela diferença de altura.
Com o corpo reto, cruze os braços à frente (preferível) ou atrás da cabeça. Essa é a posição inicial. Dica: você pode segurar um anilha para aumentar a resistência.
Curve o tronco lentamente para baixo o máximo possível, mantendo as costas retas. Inspire durante o movimento. Continue até quase tocar o chão ou sentir um bom alongamento nos isquiotibiais. Dica: nunca arredonde as costas.
Suba o tronco lentamente de volta à posição inicial enquanto expira. Dica: evite arquear as costas além da linha reta e não faça movimentos bruscos.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Hyperextensions_With_No_Hyperextension_Bench'),
  ('Alongamento de Trato Iliotibial e Glúteo', 'Glúteos', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Passe uma faixa, corda ou elástico ao redor de um pé e cruze essa perna para o lado oposto, mantendo-a estendida enquanto está deitado. Essa é a posição inicial.
Mantenha o pé afastado do chão e puxe a faixa para criar tensão, dorsiflexionando os dedos. Segure por 10 a 20 segundos e repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'IT_Band_and_Glute_Stretch'),
  ('Liberação Miofascial do Trato Iliotibial (Foam Roller)', 'Glúteos', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Deite-se de lado com a perna de baixo apoiada sobre o foam roller, entre o quadril e o joelho. A outra perna pode ser cruzada à frente.
Transfira o máximo de peso suportável para a perna de baixo; não é necessário manter contato com o chão. Relaxe a musculatura da perna sendo trabalhada.
Role a perna sobre o foam do quadril até o joelho, pausando por 10 a 30 segundos nos pontos de tensão. Repita com a perna oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Iliotibial_Tract-SMR'),
  ('Lagarta (Inchworm)', 'Posterior', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique em pé com os pés unidos. Mantendo as pernas estendidas, incline o tronco e apoie as mãos no chão diretamente à sua frente. Essa é a posição inicial.
Caminhe com as mãos lentamente para frente, alternando esquerda e direita. Flexione apenas no quadril, mantendo as pernas estendidas.
Continue até que o corpo esteja paralelo ao chão na posição de flexão.
Mantenha as mãos no lugar e dê pequenos passos com os pés em direção às mãos.
Continue caminhando com os pés até eles alcançarem as mãos, mantendo as pernas estendidas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Inchworm'),
  ('Extensão de Tríceps com Barra no Banco Inclinado', 'Tríceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Intermediário', 'Segure uma barra com pegada pronada (palmas para baixo) um pouco mais fechada que a largura dos ombros.
Deite-se em um banco inclinado a um ângulo entre 45 e 75 graus.
Leve a barra acima da cabeça com os braços estendidos e cotovelos fechados. Os braços devem estar alinhados com o tronco acima da cabeça. Essa é a posição inicial.
Baixe a barra em movimento semicircular atrás da cabeça até os antebraços tocarem os bíceps. Inspire durante o movimento. Dica: mantenha os braços estáticos e próximos à cabeça — apenas os antebraços se movem.
Retorne à posição inicial expirando e contraindo o tríceps. Segure a contração por um segundo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Barbell_Triceps_Extension'),
  ('Remada no Banco Inclinado com Halter', 'Costas', ARRAY['Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Pegue um halter em cada mão e deite-se de bruços em um banco inclinado a aproximadamente 30 graus.
Deixe os braços pendurados ao longo do corpo, totalmente estendidos apontando para o chão.
Gire os punhos até obter pegada pronada (palmas para baixo).
Agora abra os cotovelos para o lado. Essa é a posição inicial.
Ao expirar, puxe os halteres para cima como em um supino invertido — flexione os cotovelos e eleve os braços enquanto os antebraços ficam pendentes. Continue até os braços estarem na mesma altura das costas. Dica: os cotovelos saem para o lado e o tronco com os braços devem formar a letra "T" no topo. Segure a contração por um segundo.
Retorne lentamente à posição inicial inspirando.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Bench_Pull'),
  ('Supino Inclinado na Polia', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Ajuste o peso adequado e sente-se segurando os handles. Os braços devem estar a aproximadamente 45 graus em relação ao tronco, cabeça e peito elevados e cotovelos dobrados a cerca de 90 graus. Essa é a posição inicial.
Estenda os cotovelos empurrando os handles para frente em linha reta. Mantenha as escápulas retraídas durante o movimento.
Após uma breve pausa na extensão total, retorne à posição inicial mantendo a tensão nos cabos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Cable_Chest_Press'),
  ('Crucifixo Inclinado na Polia', 'Peito', ARRAY['Ombros']::text[], 'Cabo', 'Força', 'Intermediário', 'Para assumir a posição inicial, ajuste as polias na posição mais baixa possível (abaixo do tronco).
Posicione um banco inclinado a 45 graus entre as polias, selecione o peso em cada lado e segure um handle em cada mão.
Deite-se no banco inclinado e leve as mãos juntas acima do rosto com os braços estendidos. Essa é a posição inicial.
Com uma leve flexão dos cotovelos (para não sobrecarregar o tendão do bíceps), abra os braços em arco amplo para os lados até sentir o alongamento no peitoral. Inspire nessa fase. Dica: os braços permanecem estáticos — o movimento ocorre apenas na articulação do ombro.
Retorne os braços à posição inicial contraindo o peitoral e expirando. Segure a contração por um segundo. Dica: use o mesmo arco de movimento da descida.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Cable_Flye'),
  ('Supino Inclinado com Halteres (Pegada Neutra)', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco inclinado com um halter em cada mão apoiados sobre as coxas. As palmas devem estar voltadas uma para a outra.
Com a ajuda das coxas, suba os halteres um de cada vez até a largura dos ombros.
Na largura dos ombros, mantenha a pegada neutra (palmas voltadas uma para a outra). Afaste os cotovelos com os braços alinhados aos ombros (perpendiculares ao tronco) e dobre os cotovelos a 90 graus. Essa é a posição inicial.
Desça os halteres lentamente para os lados enquanto inspira. Mantenha o controle total a todo momento.
Expirando, empurre os halteres para cima com o peitoral. Trave os braços na contração, segure por um segundo e desça lentamente. Dica: a descida deve durar pelo menos o dobro do tempo da subida.
Repita pelo número de repetições indicado.
Ao terminar, apoie os halteres sobre as coxas e depois coloque-os no chão. Essa é a forma mais segura de soltar os halteres.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Dumbbell_Bench_With_Palms_Facing_In'),
  ('Rosca com Halter no Banco Inclinado', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco inclinado com um halter em cada mão com os braços estendidos. Mantenha os cotovelos próximos ao tronco e gire as palmas até ficarem voltadas para frente. Essa é a posição inicial.
Mantendo os braços estáticos, faça a rosca elevando os halteres enquanto contrai o bíceps e expira. Apenas os antebraços se movem. Continue até a contração máxima, com os halteres na altura dos ombros. Segure por um segundo.
Desça os halteres lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Dumbbell_Curl'),
  ('Crucifixo com Halter no Banco Inclinado', 'Peito', ARRAY['Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em cada mão e deite-se em um banco inclinado a no máximo 30 graus.
Estenda os braços acima do corpo com uma leve flexão nos cotovelos.
Gire os punhos de modo que as palmas estejam voltadas para você. Dica: os dedinhos devem estar próximos um do outro. Essa é a posição inicial.
Inspirando, abra os braços lentamente para o lado mantendo-os estendidos e girando os punhos até as palmas ficarem voltadas uma para a outra. Dica: ao final do movimento, os braços estarão ao longo do corpo com as palmas voltadas para o teto.
Expirando, suba os halteres de volta à posição inicial revertendo o movimento e girando as mãos para que os dedinhos fiquem próximos novamente. Dica: o movimento ocorre apenas nas articulações do ombro e do punho, sem movimento no cotovelo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Dumbbell_Flyes'),
  ('Crucifixo com Halter no Banco Inclinado com Rotação', 'Peito', ARRAY['Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em cada mão e deite-se em um banco inclinado a no máximo 30 graus.
Estenda os braços acima do corpo com uma leve flexão nos cotovelos.
Gire os punhos de modo que as palmas estejam voltadas para você. Dica: os dedinhos devem estar próximos um do outro. Essa é a posição inicial.
Inspirando, abra os braços lentamente para o lado mantendo-os estendidos e girando os punhos até as palmas ficarem voltadas uma para a outra. Dica: ao final do movimento, os braços estarão ao longo do corpo com as palmas voltadas para o teto.
Expirando, suba os halteres de volta à posição inicial revertendo o movimento e girando as mãos para que os dedinhos fiquem próximos novamente. Dica: o movimento ocorre apenas nas articulações do ombro e do punho, sem movimento no cotovelo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Dumbbell_Flyes_-_With_A_Twist'),
  ('Supino Inclinado com Halteres', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco inclinado com um halter em cada mão apoiados sobre as coxas. As palmas devem estar voltadas uma para a outra.
Com a ajuda das coxas, suba os halteres um de cada vez até a largura dos ombros.
Na largura dos ombros, gire os punhos para que as palmas fiquem voltadas para frente. Essa é a posição inicial.
Mantenha o controle total dos halteres. Expire e empurre os halteres para cima com o peitoral.
Trave os braços no topo, segure por um segundo e desça o peso lentamente. Dica: a descida deve durar cerca do dobro do tempo da subida.
Repita pelo número de repetições indicado.
Ao terminar, apoie os halteres sobre as coxas e depois coloque-os no chão. Essa é a forma mais segura de soltar os halteres.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Dumbbell_Press'),
  ('Rosca Martelo no Banco Inclinado', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco inclinado com um halter em cada mão. Mantenha as costas bem apoiadas no banco e os pés unidos. Deixe os halteres pendurados ao longo do corpo com pegada neutra. Essa é a posição inicial.
Inicie o movimento flexionando os cotovelos, mantendo os braços estáticos.
Suba até a contração máxima, pause e retorne lentamente à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Hammer_Curls'),
  ('Rosca Bíceps Interno no Banco Inclinado', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em cada mão e deite-se em um banco inclinado.
Os halteres devem estar com os braços estendidos ao longo do corpo e as palmas voltadas para fora. Essa é a posição inicial.
Expirando, faça a rosca girando os halteres para cima e para fora, mantendo os antebraços alinhados com os deltoides laterais. Continue até os halteres chegarem à altura dos ombros, ao lado dos deltoides. Dica: o final do movimento deve se parecer com uma pose dupla de bíceps.
Após um segundo de contração no topo, inspire e desça os halteres lentamente pela mesma trajetória.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Inner_Biceps_Curl'),
  ('Flexão Inclinada', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique de frente para um banco ou plataforma elevada. Apoie as mãos na borda, um pouco mais abertas que a largura dos ombros.
Afaste os pés do banco com os braços e o corpo retos. Os braços devem ser perpendiculares ao corpo. Mantendo o corpo reto, desça o peito até a borda dobrando os braços.
Empurre o corpo para cima até os braços estarem estendidos. Repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Push-Up'),
  ('Flexão Inclinada com Pegada Fechada', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique de frente para a barra do Smith ou uma plataforma elevada em altura adequada.
Apoie as mãos próximas uma da outra na barra.
Afaste os pés da barra com os braços e o corpo retos. Essa é a posição inicial.
Mantendo o corpo reto, desça o peito até a barra dobrando os braços.
Retorne à posição inicial estendendo os cotovelos e empurrando o corpo para cima.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Push-Up_Close-Grip'),
  ('Flexão Inclinada com Salto (Depth Jump)', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Outro', 'Cardio', 'Iniciante', 'Para este exercício, você precisará de uma caixa de aproximadamente 30 cm de altura e dois tapetes grossos ou degraus de aeróbica.
Posicione os degraus logo fora da linha dos ombros e coloque os pés em cima da caixa na posição de flexão inclinada, com as mãos por dentro dos degraus. Essa é a posição inicial.
Dobre os cotovelos para baixar o corpo, inverta rapidamente o movimento e empurre o corpo para cima saindo do chão. Ao sair do chão, leve as mãos para os degraus e dobre os cotovelos para absorver o impacto.
Repita o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Push-Up_Depth_Jump'),
  ('Flexão Inclinada (Pegada Média)', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique de frente para a barra do Smith ou uma plataforma elevada em altura adequada.
Apoie as mãos na barra na largura dos ombros.
Afaste os pés da barra com os braços e o corpo retos. Essa é a posição inicial.
Mantendo o corpo reto, desça o peito até a barra dobrando os braços.
Retorne à posição inicial estendendo os cotovelos e empurrando o corpo para cima.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Push-Up_Medium'),
  ('Flexão Inclinada com Pegada Supinada', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique de frente para a barra do Smith ou uma plataforma elevada em altura adequada.
Apoie as mãos na barra com as palmas voltadas para cima, na largura dos ombros.
Afaste os pés da barra com os braços e o corpo retos. Essa é a posição inicial.
Mantendo o corpo reto, desça o peito até a barra dobrando os braços.
Retorne à posição inicial estendendo os cotovelos e empurrando o corpo para cima.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Push-Up_Reverse_Grip'),
  ('Flexão Inclinada com Pegada Aberta', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique de frente para a barra do Smith ou uma plataforma elevada em altura adequada.
Apoie as mãos na barra mais abertas que a largura dos ombros.
Afaste os pés da barra com os braços e o corpo retos. Os braços devem ser perpendiculares ao corpo. Essa é a posição inicial.
Mantendo o corpo reto, desça o peito até a barra dobrando os braços.
Retorne à posição inicial estendendo os cotovelos e empurrando o corpo para cima.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Incline_Push-Up_Wide'),
  ('Alongamento de Virilha Intermediário', 'Posterior', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Deite-se de costas com as pernas estendidas. Passe uma faixa, corda ou elástico ao redor de um pé e abra essa perna para o lado o máximo possível. Essa é a posição inicial.
Puxe suavemente a faixa para criar tensão na virilha e nos isquiotibiais. Segure por 10 a 20 segundos e repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Intermediate_Groin_Stretch'),
  ('Alongamento Intermediário de Flexores de Quadril e Quadríceps', 'Quadríceps', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Deite-se de bruços no chão, com uma corda, faixa ou elástico envolto em um dos pés.
Flexione o joelho e estenda o quadril da perna a ser alongada, usando as duas mãos para puxar a faixa. O joelho e o quadril devem sair do chão, criando tensão nos flexores do quadril e no quadríceps. Segure o alongamento por 10 a 20 segundos e repita na outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Intermediate_Hip_Flexor_and_Quad_Stretch'),
  ('Rotação Interna com Elástico', 'Ombros', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Prenda o elástico ao redor de um suporte na altura do cotovelo. Fique de lado com o lado direito voltado para o elástico, a alguns passos de distância.
Segure a extremidade do elástico com a mão direita e pressione o cotovelo firmemente contra o lado do corpo. Recomenda-se usar uma almofada ou rolo de espuma para manter o cotovelo fixo.
Com o braço posicionado, o cotovelo deve estar dobrado a 90 graus e a mão afastada do tronco. Essa é a posição inicial.
Execute o movimento girando o antebraço como em um movimento de forehand, mantendo o cotovelo no lugar.
Avance o máximo possível, pause e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Internal_Rotation_with_Band'),
  ('Remada Invertida', 'Costas', ARRAY[]::text[], 'Nenhum', 'Força', 'Iniciante', 'Posicione uma barra no rack na altura da cintura. Você também pode usar o Smith.
Segure a barra com pegada mais aberta que a largura dos ombros e posicione-se pendurado abaixo dela. O corpo deve estar reto com os calcanhares no chão e os braços totalmente estendidos. Essa é a posição inicial.
Flexione os cotovelos puxando o peito em direção à barra. Retraia as escápulas durante o movimento.
Pause no topo do movimento e retorne à posição inicial.
Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Inverted_Row'),
  ('Remada Invertida com Alças', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Iniciante', 'Prenda uma corda ou alças de suspensão em um rack ou estrutura estável. Segure as extremidades e posicione-se deitado de costas, suspenso pelas alças. O corpo deve estar reto com os calcanhares no chão e os braços totalmente estendidos. Essa é a posição inicial.
Flexione os cotovelos puxando o peito em direção às mãos. Retraia as escápulas durante o movimento.
Pause no topo do movimento e retorne à posição inicial.
Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Inverted_Row_with_Straps'),
  ('Cruz de Ferro (Iron Cross)', 'Ombros', ARRAY['Peito','Glúteos','Posterior','Costas','Quadríceps']::text[], 'Haltere', 'Força', 'Intermediário', '', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Iron_Cross'),
  ('Cruz de Ferro — Alongamento', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Deite-se de bruços no chão com os braços estendidos para os lados e as palmas pressionadas contra o chão. Essa é a posição inicial.
Flexione um joelho e leve essa perna cruzando as costas do corpo, tentando tocar o chão próximo à mão oposta.
Retorne rapidamente a perna à posição inicial e repita com a outra perna. Continue alternando por 10 a 20 repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Iron_Crosses_stretch'),
  ('Contração Isométrica de Peitoral', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Sentado ou em pé, dobre os braços a 90 graus e una as palmas das mãos na frente do peito. Dica: as mãos devem estar abertas com as palmas unidas e os dedos apontando para frente (perpendiculares ao tronco).
Pressione as mãos uma contra a outra contraindo o peitoral. Comece com tensão leve e aumente gradualmente. Mantenha a respiração normal durante a contração.
Segure pelo número de segundos indicado.
Solte a tensão lentamente.
Descanse pelo tempo indicado e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Isometric_Chest_Squeezes'),
  ('Exercício Isométrico de Pescoço - Frente e Trás', 'Ombros', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Com a cabeça e o pescoço em posição neutra (cabeça ereta olhando para a frente), coloque as duas mãos na parte frontal da cabeça.
Empurre suavemente para frente contraindo os músculos do pescoço, mas resistindo a qualquer movimento da cabeça. Comece com tensão leve e aumente gradualmente. Mantenha a respiração normal durante a contração.
Segure pelo tempo recomendado.
Solte a tensão lentamente.
Descanse pelo tempo recomendado e repita com as mãos posicionadas na parte traseira da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Isometric_Neck_Exercise_-_Front_And_Back'),
  ('Exercício Isométrico de Pescoço - Laterais', 'Ombros', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Com a cabeça e o pescoço em posição neutra (cabeça ereta olhando para a frente), coloque a mão esquerda no lado esquerdo da cabeça.
Empurre suavemente para a esquerda contraindo os músculos do lado esquerdo do pescoço, mas resistindo a qualquer movimento da cabeça. Comece com tensão leve e aumente gradualmente. Mantenha a respiração normal durante a contração.
Segure pelo tempo recomendado.
Solte a tensão lentamente.
Descanse pelo tempo recomendado e repita com a mão direita posicionada no lado direito da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Isometric_Neck_Exercise_-_Sides'),
  ('Isometric Wipers', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Assuma a posição de flexão, apoiando o peso nas mãos e nas pontas dos pés com o corpo reto. As mãos devem estar ligeiramente mais afastadas que a largura dos ombros. Esta é a posição inicial.
Desloque o peso do corpo o máximo possível para um lado, permitindo que o cotovelo desse lado se dobre enquanto você abaixa o corpo.
Reverta o movimento estendendo o braço dobrado, empurrando o corpo para cima e descendo para o outro lado.
Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Isometric_Wipers'),
  ('JM Press', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Inicie o exercício da mesma forma que um supino com pegada fechada. Deite em um banco plano segurando a barra com os braços estendidos e os cotovelos para dentro. Porém, em vez de manter os braços perpendiculares ao tronco, posicione a barra diretamente acima da parte superior do peito. Esta é a posição inicial.
A partir da posição totalmente estendida, baixe a barra como se fosse fazer uma extensão de tríceps deitado. Inspire durante esse movimento. Ao chegar na metade do caminho, deixe a barra recuar cerca de 2,5 cm movendo os braços em direção às pernas até ficarem perpendiculares ao tronco. Dica: mantenha o ângulo dos cotovelos constante ao trazer os braços para frente.
Ao expirar, pressione a barra de volta para cima usando o tríceps, como em um supino com pegada fechada.
Retorne à posição inicial e recomece.
Repita pela quantidade de repetições recomendada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'JM_Press'),
  ('Abdominal Canivete', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de costas no chão (ou sobre um colchonete) com os braços estendidos atrás da cabeça e as pernas também estendidas. Esta é a posição inicial.
Ao expirar, dobre o tronco na cintura enquanto eleva simultaneamente as pernas e os braços até se encontrarem na posição de canivete. Dica: as pernas devem ser mantidas estendidas e erguidas a aproximadamente 35-45 graus do chão; os braços devem estar estendidos e paralelos às pernas; a parte superior do tronco deve sair do chão.
Ao inspirar, abaixe os braços e as pernas de volta à posição inicial.
Repita pela quantidade de repetições recomendada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Jackknife_Sit-Up'),
  ('Abdominal Janda', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Posicione-se no chão na posição básica de abdominal: joelhos dobrados a noventa graus, pés apoiados no chão e braços cruzados sobre o peito ou ao lado do corpo. Esta é a posição inicial.
Contraia fortemente glúteos e isquiotibiais, encha os pulmões de ar e suba lentamente (contagem de três a seis segundos) expirando de forma gradual. Dica: é fundamental contrair glúteos e isquiotibiais pois isso desativa os flexores do quadril por meio de inibição recíproca, fazendo com que os músculos opostos aos contraídos relaxem.
Ao inspirar, retorne lentamente e de forma controlada à posição inicial.
Repita pela quantidade de repetições recomendada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Janda_Sit-Up'),
  ('Agachamento Jefferson', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Coloque uma barra no chão.
Fique de pé no meio da barra, no sentido do comprimento.
Agache dobrando os joelhos e mantendo as costas retas; segure a parte dianteira da barra com a mão direita em pegada neutra (palma voltada para a esquerda).
Segure a parte traseira da barra com a mão esquerda em pegada neutra (palma voltada para a direita). Dica: mantenha a pegada equilibrada na barra. O tronco deve ficar bem no centro da barra, com distância igual entre o tronco e a mão direita (à frente) e entre o tronco e a mão esquerda (atrás).
Fique de pé erguendo o peso. Dica: os pés devem estar na largura dos ombros e os dedos levemente apontados para fora.
Agache dobrando os joelhos e mantendo as costas retas até as coxas ficarem paralelas ao chão. Dica: mantenha as costas o mais verticais possível, a cabeça erguida e os joelhos sem ultrapassar a ponta dos pés. Inspire durante essa fase do movimento.
Volte à posição inicial empurrando com os pés. Dica: mantenha a barra suspensa na altura dos braços com os cotovelos ligeiramente dobrados — os braços servem apenas como ganchos. Evite puxar com eles. Faça o levantamento com as coxas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Jefferson_Squats'),
  ('Jerk Balance', 'Ombros', ARRAY['Glúteos','Posterior','Quadríceps','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício ajuda a aprender a descer suficientemente durante o jerk e corrige quem recua durante o movimento. Comece com a barra na posição de jerk, ombros à frente, tronco ereto e os pés levemente afastados.
Inicie o movimento como faria em um jerk normal: dobre levemente os joelhos mantendo o tronco vertical e impulsione para cima com força, usando o momentum e não os braços para elevar a carga.
Mantenha o pé traseiro no lugar, usando-o para impulsionar o corpo para frente em um split completo ao projetar a carga. Recupere-se ficando de pé com a carga acima da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Jerk_Balance'),
  ('Jerk Dip Squat', 'Quadríceps', ARRAY['Abdômen','Panturrilha']::text[], 'Barra', 'Força', 'Intermediário', 'Este movimento fortalece a fase de descida do jerk. Comece com a barra na posição de jerk, ombros à frente para criar uma prateleira e a barra em leve contato com a garganta. Os pés devem estar diretamente abaixo dos quadris, com os dedos apontados para fora conforme o conforto.
Mantendo o tronco vertical, desça flexionando os joelhos, permitindo que avancem para frente sem mover os quadris para trás. A descida não deve ser excessiva. Retorne à posição inicial impulsionando com força pelos pés.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Jerk_Dip_Squat'),
  ('Corrida Leve na Esteira', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Iniciante', 'Suba na esteira e selecione a opção desejada no menu. A maioria das esteiras possui configuração manual ou programas pré-definidos. Geralmente é possível inserir idade e peso para estimar as calorias queimadas. A inclinação pode ser ajustada para aumentar a intensidade do treino.
A esteira oferece praticidade, benefícios cardiovasculares e geralmente causa menos impacto do que correr ao ar livre. Uma pessoa de 68 kg queima quase 250 calorias trotando por 30 minutos, em comparação com mais de 450 calorias correndo em ritmo mais forte. Mantenha a postura correta durante a corrida e segure nas alças apenas quando necessário, como ao descer ou verificar a frequência cardíaca.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Jogging_Treadmill'),
  ('Carga de Barril (Strongman)', 'Costas', ARRAY['Abdômen','Bíceps','Panturrilha','Antebraço','Glúteos','Posterior','Quadríceps','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Posicione o número desejado de barris a uma distância da plataforma de carregamento, normalmente entre 9 e 15 metros.
Comece segurando a alça próxima do primeiro barril, inclinando-o para o lado para pegar a borda oposta da base. Levante o barril até a altura do peito.
Quanto mais alto você conseguir posicionar o barril, mais rápido conseguirá se mover até a plataforma. Em geral, apoiar no ombro não é permitido. Segure firmemente o barril. Mova-se o mais rápido possível até a plataforma e carregue-a, estendendo quadris, joelhos e tornozelos para erguê-la o máximo possível.
Retorne à posição inicial para pegar o próximo barril e repita até concluir a prova.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Keg_Load'),
  ('Desenvolvimento Arnold com Kettlebell', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Suba o kettlebell até o ombro em movimento de clean. Faça o clean estendendo as pernas e o quadril enquanto eleva o kettlebell em direção ao ombro. A palma deve estar voltada para dentro.
Olhando para frente, pressione o kettlebell para fora e para cima, rotacionando o pulso de modo que a palma fique voltada para frente no topo do movimento.
Retorne o kettlebell à posição inicial com a palma voltada para dentro.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Arnold_Press'),
  ('Kettlebell Dead Clean', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas','Quadríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Coloque o kettlebell entre os pés. Para assumir a posição inicial, empurre o quadril para trás e olhe para frente.
Suba o kettlebell até o ombro em movimento de clean. Faça o clean estendendo as pernas e o quadril enquanto eleva o kettlebell em direção ao ombro. Rotacione o pulso durante o movimento.
Abaixe o kettlebell mantendo os isquiotibiais tensionados: mantenha as costas retas e o quadril para fora.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Dead_Clean'),
  ('Kettlebell Figura 8', 'Abdômen', ARRAY['Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Coloque um kettlebell entre as pernas e adote uma postura mais larga que a largura dos ombros. Incline o tronco empurrando o quadril para trás e mantendo as costas planas.
Pegue o kettlebell e passe-o para a outra mão por entre as pernas. A mão que recebe deve chegar vindo de trás das pernas. Repita alternando os lados por várias repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Figure_8'),
  ('Kettlebell Hang Clean', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Coloque o kettlebell entre os pés. Para assumir a posição inicial, empurre o quadril para trás e olhe para frente.
Suba o kettlebell até o ombro em movimento de clean. Faça o clean estendendo as pernas e o quadril enquanto eleva o kettlebell em direção ao ombro. Rotacione o pulso durante o movimento.
Abaixe o kettlebell até a posição de suspensão entre as pernas mantendo os isquiotibiais tensionados. Mantenha a cabeça erguida o tempo todo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Hang_Clean'),
  ('Levantamento Terra com Kettlebell em Uma Perna', 'Posterior', ARRAY['Glúteos','Costas']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Segure um kettlebell pela alça com uma das mãos. Fique em pé sobre a perna do mesmo lado em que segura o kettlebell.
Com o joelho dessa perna levemente dobrado, realize um levantamento terra com pernas rígidas, dobrando no quadril e estendendo a perna livre para trás para equilíbrio.
Continue abaixando o kettlebell até ficar paralelo ao chão e, em seguida, retorne à posição ereta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_One-Legged_Deadlift'),
  ('Kettlebell — Passagem Entre as Pernas', 'Abdômen', ARRAY['Glúteos','Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Coloque um kettlebell entre as pernas e adote uma postura confortável. Incline o tronco empurrando o quadril para trás e mantendo as costas planas.
Pegue o kettlebell e passe-o para a outra mão por entre as pernas, no padrão de um "W". Repita alternando os lados por várias repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Pass_Between_The_Legs'),
  ('Kettlebell Pirate Ships', 'Ombros', ARRAY['Abdômen']::text[], 'Kettlebell', 'Força', 'Iniciante', 'Com os pés afastados, segure um kettlebell com as duas mãos e deixe-o pendurado na altura da cintura com os braços estendidos. Esta é a posição inicial.
Inicie o movimento girando para um lado e balançando o kettlebell até a altura da cabeça. Faça uma breve pausa no topo do movimento.
Deixe o kettlebell descer enquanto gira para o lado oposto, elevando-o novamente até a altura da cabeça.
Repita pelo número desejado de repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Pirate_Ships'),
  ('Agachamento Pistola com Kettlebell', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Avançado', 'Segure um kettlebell com as duas mãos pelas alças laterais. Mantenha uma perna suspensa e agache na outra.
Desça flexionando o joelho e recuando o quadril, segurando o kettlebell à frente do corpo.
Segure a posição inferior por um segundo e reverta o movimento, empurrando pelo calcanhar e mantendo a cabeça e o peito erguidos.
Abaixe novamente e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Pistol_Squat'),
  ('Desenvolvimento com Kettlebell Sentado', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Sente-se no chão e estenda as pernas confortavelmente.
Suba um kettlebell até o ombro em movimento de clean.
Pressione o kettlebell para cima até travá-lo acima da cabeça. Retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Seated_Press'),
  ('Desenvolvimento Gangorra com Kettlebell', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Suba dois kettlebells até os ombros em movimento de clean.
Pressione um kettlebell para cima.
Abaixe-o e imediatamente pressione o outro. Certifique-se de realizar o mesmo número de repetições nos dois lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Seesaw_Press'),
  ('Puxada Alta Sumô com Kettlebell', 'Costas', ARRAY['Quadríceps','Glúteos','Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Coloque um kettlebell no chão entre os pés. Adote uma postura larga e segure o kettlebell com as duas mãos. Recue o quadril o máximo possível com os joelhos dobrados. Mantenha o peito e a cabeça erguidos. Esta é a posição inicial.
Inicie o movimento estendendo quadris e joelhos, puxando simultaneamente o kettlebell até os ombros e elevando os cotovelos. Reverta o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Sumo_High_Pull'),
  ('Kettlebell Thruster', 'Ombros', ARRAY['Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Suba dois kettlebells até os ombros em movimento de clean. Faça o clean estendendo as pernas e o quadril enquanto puxa os kettlebells em direção aos ombros. Rotacione os pulsos durante o movimento. Esta é a posição inicial.
Inicie o agachamento flexionando quadris e joelhos, descendo os quadris entre as pernas. Mantenha as costas eretas e desça o máximo possível.
No ponto mais baixo, reverta o movimento e suba estendendo joelhos e quadris, empurrando pelos calcanhares. Ao mesmo tempo, pressione os dois kettlebells acima da cabeça estendendo completamente os braços, usando o momentum do agachamento para impulsionar os pesos.
Ao iniciar a próxima repetição, retorne os pesos aos ombros.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Thruster'),
  ('Turkish Get-Up com Kettlebell (Estilo Afundo)', 'Ombros', ARRAY['Abdômen','Posterior','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Deite de costas no chão e pressione o kettlebell para a posição final estendendo o cotovelo. Dobre o joelho do mesmo lado em que segura o kettlebell.
Mantendo o kettlebell travado o tempo todo, gire para o lado oposto e use o braço livre para se ajudar a avançar até a posição de afundo. Com a mão livre, empurre-se até a posição sentada e progrida até um joelho no chão.
Olhando para o kettlebell, levante-se lentamente. Reverta o movimento de volta à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Turkish_Get-Up_Lunge_style'),
  ('Turkish Get-Up com Kettlebell (Estilo Agachamento)', 'Ombros', ARRAY['Abdômen','Panturrilha','Posterior','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Deite de costas no chão e pressione o kettlebell para a posição final estendendo o cotovelo. Dobre o joelho do mesmo lado em que segura o kettlebell.
Mantendo o kettlebell travado o tempo todo, gire para o lado oposto e use o braço livre para se ajudar a avançar até a posição de agachamento.
Com a mão livre, empurre-se até a posição sentada e progrida até ficar de pé. Olhando para o kettlebell, levante-se lentamente. Reverta o movimento de volta à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Turkish_Get-Up_Squat_style'),
  ('Moinho de Vento com Kettlebell', 'Abdômen', ARRAY['Glúteos','Posterior','Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Coloque um kettlebell à frente do pé da perna que estará à frente e faça um clean seguido de desenvolvimento com o braço oposto. Faça o clean até o ombro estendendo as pernas e o quadril enquanto puxa o kettlebell. Rotacione o pulso de modo que a palma fique voltada para frente. Pressione-o para cima estendendo o cotovelo.
Mantendo o kettlebell travado acima da cabeça, empurre o quadril para fora na direção do braço com o kettlebell. Gire os pés 45 graus em relação ao braço com o kettlebell. Incline-se para um lado a partir do quadril, projetando o quadril para fora, até conseguir tocar o chão com a mão livre. Mantenha os olhos no kettlebell o tempo todo.
Pause por um segundo ao tocar o chão e reverta o movimento de volta à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kettlebell_Windmill'),
  ('Muscle Up com Balanço (Kipping)', 'Costas', ARRAY['Abdômen','Bíceps','Antebraço','Ombros','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Segure os anéis com pegada falsa, com a base das palmas apoiadas sobre os anéis.
Comece o movimento balançando as pernas levemente para trás.
Reverta o balanço jogando as pernas para frente e para cima, recuando queixo e peito e puxando com os dois braços ao mesmo tempo. Ao atingir o topo da barra fixa, puxe os anéis até as axilas enquanto rola os ombros para frente, permitindo que os cotovelos se movam para trás. Essa posição é a correta para iniciar a fase de mergulho do movimento.
Mantendo controle e estabilidade, estenda os cotovelos para concluir o movimento.
Desça com cuidado até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kipping_Muscle_Up'),
  ('Joelho Cruzado (Mobilidade)', 'Glúteos', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite no chão com a perna direita estendida. Dobre a perna esquerda e cruze-a sobre o corpo, pressionando o joelho em direção ao chão com a mão direita. (O joelho não precisa tocar o chão se houver tensão.)
Posicione o braço esquerdo confortavelmente ao lado do corpo e vire a cabeça para a esquerda. Imagine que há um peso preso ao cóccix; deixe o cóccix cair em direção ao chão enquanto o peito se abre na direção oposta para alongar a lombar. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Knee_Across_The_Body'),
  ('Círculos com os Joelhos', 'Panturrilha', ARRAY['Posterior','Quadríceps']::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique de pé com as pernas juntas e as mãos na cintura.
Faça movimentos circulares com os joelhos respirando normalmente.
Repita pela quantidade de repetições recomendada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Knee_Circles'),
  ('Elevação de Joelhos/Quadril nas Paralelas', 'Abdômen', ARRAY[]::text[], 'Outro', 'Força', 'Iniciante', 'Posicione-se no banco de elevação de joelhos com os antebraços apoiados nos suportes e as mãos nas alças. Os braços devem estar dobrados a 90 graus.
O tronco deve estar reto com a lombar pressionada contra o encosto e as pernas estendidas apontando para o chão. Esta é a posição inicial.
Ao expirar, eleve as pernas mantendo-as estendidas. Continue até que fiquem aproximadamente paralelas ao chão e segure a contração por um segundo. Dica: não use impulso ou balanço durante o exercício.
Retorne lentamente à posição inicial ao inspirar.
Repita pela quantidade de repetições recomendada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Knee_Hip_Raise_On_Parallel_Bars'),
  ('Salto com Encolhimento de Joelhos', 'Posterior', ARRAY['Glúteos','Quadríceps','Panturrilha']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Comece em posição confortável com os joelhos levemente dobrados. Mantenha as mãos à frente com as palmas voltadas para baixo e as pontas dos dedos juntas na altura do peito. Esta é a posição inicial.
Faça uma rápida descida em ¼ de agachamento e exploda imediatamente para cima. Puxe os joelhos em direção ao peito, tentando tocá-los nas palmas das mãos.
Salte o mais alto possível elevando os joelhos e, ao pousar, estenda as pernas e absorva o impacto permitindo que os joelhos dobrem novamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Knee_Tuck_Jump'),
  ('Exercício de Braços Ajoelhado (Corrida)', 'Ombros', ARRAY['Abdômen']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Este exercício aumenta a eficiência dos braços durante a corrida. Comece ajoelhado com o pé esquerdo à frente e o joelho direito no chão. Pressione pelo calcanhar da perna dianteira para manter glúteos e isquiotibiais ativados.
Comece bloqueando os braços em balanços longos, semelhantes a pêndulos. Reduza o ângulo dos braços, simulando o balanço de um trote, progredindo para uma corrida e, finalmente, um sprint.
Assim que as mãos passarem pelo quadril, acelere-as para frente durante o movimento de sprint para movê-las o mais rápido possível.
Troque os joelhos e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Arm_Drill'),
  ('Abdominal na Polia Ajoelhado com Rotação Alternada de Oblíquos', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte um acessório de corda à polia alta e posicione um colchonete no chão à frente.
Segure a corda com as duas mãos e ajoelhe-se a aproximadamente 60 cm da torre.
Posicione a corda atrás da cabeça com as mãos ao lado das orelhas.
Mantendo as mãos no lugar, contraia o abdômen e puxe a corda para baixo em movimento de abdominal até os cotovelos chegarem aos joelhos.
Faça uma breve pausa no final e suba lenta e controladamente até a posição inicial.
Repita o movimento de descida até a metade do caminho e, nesse ponto, comece a rotacionar um dos cotovelos em direção ao joelho oposto.
Faça uma breve pausa no final e suba lenta e controladamente até a posição inicial.
Repita o mesmo movimento, mas alternando o outro cotovelo em direção ao joelho oposto.
Continue essa sequência de movimentos até a falha.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Cable_Crunch_With_Alternating_Oblique_Twists'),
  ('Extensão de Tríceps na Polia Ajoelhado', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Coloque um banco de lado à frente de uma máquina de polia alta.
Segure um acessório de barra reta acima da cabeça com as mãos a cerca de 15 cm de distância e as palmas voltadas para baixo.
Fique de costas para a máquina e ajoelhe-se.
Apoie a cabeça e a parte traseira dos braços no banco. Os cotovelos devem estar dobrados com os antebraços apontados em direção à polia alta. Esta é a posição inicial.
Mantendo os braços próximos à cabeça e os cotovelos para dentro, pressione a barra em movimento semicircular até os cotovelos travarem e os braços ficarem paralelos ao chão. Contraia o tríceps com firmeza e mantenha por um segundo. Expire durante esse movimento.
Retorne lentamente à posição inicial ao inspirar.
Repita pela quantidade de repetições recomendada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Cable_Triceps_Extension'),
  ('Alongamento de Antebraço Ajoelhado', 'Antebraço', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Ajoelhe-se sobre um colchonete com as palmas planas no chão e os dedos apontados em direção aos joelhos.
Incline-se lentamente para trás mantendo as palmas apoiadas no chão até sentir o alongamento nos pulsos e antebraços. Segure por 20 a 30 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Forearm_Stretch'),
  ('Remada na Polia Alta Ajoelhado', 'Costas', ARRAY['Bíceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Selecione o peso adequado em uma polia acima da cabeça. Encaixe uma corda no cabo e ajoelhe-se a alguns passos de distância, segurando a corda à frente com os dois braços estendidos. Esta é a posição inicial.
Inicie o movimento flexionando os cotovelos e retraindo completamente as escápulas, puxando a corda em direção à parte superior do peito com os cotovelos abertos.
Após uma breve pausa, retorne lentamente à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_High_Pulley_Row'),
  ('Alongamento de Flexor do Quadril Ajoelhado', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Ajoelhe-se em um colchonete e traga o joelho direito para cima com a planta do pé no chão; estenda a perna esquerda para trás com o peito do pé apoiado no chão.
Desloque o peso para frente até sentir o alongamento no quadril. Segure por 15 segundos e repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Hip_Flexor'),
  ('Agachamento com Salto Ajoelhado', 'Glúteos', ARRAY['Panturrilha','Posterior','Quadríceps']::text[], 'Barra', 'Força', 'Avançado', 'Comece ajoelhado no chão com uma barra apoiada atrás dos ombros ou apenas com o peso corporal. Este exercício pode ser feito dentro de um rack para facilitar o apoio da barra.
Recue o quadril até os glúteos tocarem os calcanhares, mantendo cabeça e peito erguidos.
Exploda com o quadril gerando força suficiente para pousar com os pés planos no chão.
Continue o agachamento empurrando pelos calcanhares e estendendo os joelhos até chegar à posição em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Jump_Squat'),
  ('Remada na Polia Alta com Um Braço Ajoelhado', 'Costas', ARRAY['Bíceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Encaixe uma alça individual na polia alta e selecione o peso.
Ajoelhe-se à frente da torre e segure o cabo com uma mão com o braço estendido. Esta é a posição inicial.
Com a palma voltada para frente, puxe o peso em direção ao tronco flexionando o cotovelo e retraindo a escápula. Ao fazer isso, rotacione o pulso de modo que, ao concluir o movimento, a palma fique voltada para você.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Single-Arm_High_Pulley_Row'),
  ('Agachamento Ajoelhado', 'Glúteos', ARRAY['Abdômen','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Ajuste a barra na altura correta no rack. Ajoelhe-se atrás da barra; pode ser útil colocar um colchonete para proteger os joelhos. Posicione-se sob a barra, apoiando-a atrás dos ombros. Retraia as escápulas e mantenha a barra firme nas costas. Desencaixe o peso.
Com a cabeça olhando para frente, recue o quadril até os glúteos tocarem os calcanhares.
Reverta o movimento retornando o tronco à posição ereta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Kneeling_Squat'),
  ('Landmine 180°', 'Abdômen', ARRAY['Glúteos','Costas','Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Encaixe a barra no suporte landmine ou fixe-a com segurança em um canto. Carregue a barra com o peso adequado.
Levante a barra do chão até a altura dos ombros, segurando-a com ambas as mãos e os braços estendidos à sua frente. Adote uma postura aberta. Esta é a posição inicial.
Execute o movimento rotacionando o tronco e os quadris enquanto balança o peso até um dos lados. Mantenha os braços estendidos durante todo o exercício.
Reverta o movimento, balançando o peso até o lado oposto.
Continue alternando os lados até completar a série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Landmine_180s'),
  ('Landmine Linear Jammer', 'Ombros', ARRAY['Abdômen','Panturrilha','Peito','Posterior','Quadríceps','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Encaixe a barra no suporte landmine ou fixe-a com segurança em um canto. Carregue a barra com o peso adequado e posicione o acessório de pegada na barra.
Levante a barra do chão trazendo as alças até a altura dos ombros. Esta é a posição inicial.
Em posição atlética, faça um agachamento flexionando os quadris para trás e mantendo os braços flexionados.
Reverta o movimento, estendendo com força quadris, joelhos e tornozelos enquanto estende os cotovelos para esticar os braços. Esse movimento deve ser explosivo, saindo do agachamento para a extensão total com o máximo de potência.
Retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Landmine_Linear_Jammer'),
  ('Salto Lateral', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Assuma uma posição de meio agachamento com o corpo voltado 90 graus em relação à direção do deslocamento. Esta é a posição inicial.
Permita que a perna da frente faça um contramovimento para dentro enquanto transfere o peso para a perna externa.
Imediatamente empurre o chão e se estenda, tentando saltar lateralmente o mais longe possível.
Ao pousar, imediatamente empurre na direção oposta, retornando à posição inicial.
Continue alternando os lados por várias repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lateral_Bound'),
  ('Salto Lateral na Caixote', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique em pé em uma posição confortável com uma caixote baixa posicionada ao seu lado. Esta é a posição inicial.
Faça rapidamente um quarto de agachamento para acionar o reflexo de estiramento e, imediatamente, reverta o movimento para saltar para cima e para o lado.
Eleve os joelhos o suficiente para garantir que os pés passem com folga sobre a caixote.
Pouse no centro da caixote, usando as pernas para absorver o impacto.
Salte com cuidado para o outro lado da caixote e continue alternando os lados por várias repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lateral_Box_Jump'),
  ('Saltos Laterais nos Cones', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Posicione uma sequência de cones em linha com alguns metros de espaço entre eles.
Fique ao lado do primeiro cone, com o corpo voltado 90 graus em relação à direção do percurso. Esta é a posição inicial.
Inicie o salto flexionando os joelhos para acionar o reflexo de estiramento e, imediatamente, reverta o movimento, empurrando o chão e saltando para cima e lateralmente sobre o cone.
Use as pernas para absorver o impacto ao pousar e rebote para o próximo salto, continuando ao longo da fileira de cones.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lateral_Cone_Hops'),
  ('Elevação Lateral com Elástico', 'Ombros', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Fique em pé sobre o elástico de forma que a tensão comece quando os braços estão ao longo do corpo. Segure as alças com a pegada pronada (palmas voltadas para as coxas), com abertura ligeiramente inferior à largura dos ombros. As alças devem estar repousando ao longo das coxas, com os braços estendidos e um leve ângulo nos cotovelos. Mantenha as costas retas. Esta é a posição inicial.
Usando os deltoides laterais, eleve as alças para os lados ao expirar. Continue elevando até os braços ficarem ligeiramente acima da linha paralela ao chão. Dica: ao elevar, incline levemente as mãos como se fosse despejar água, mantenha os braços estendidos, o tronco fixo e faça uma pausa de um segundo no topo.
Abaixe as alças lentamente até a posição inicial, inspirando durante essa fase.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lateral_Raise_-_With_Bands'),
  ('Liberação Miofascial do Latíssimo do Dorso', 'Costas', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Iniciante', 'Deite no chão e posicione o rolo de espuma sob as costas, de um dos lados, logo atrás da axila. Esta é a posição inicial.
Mantenha o braço do lado trabalhado estendido atrás e ao lado do corpo enquanto transfere o peso para o latíssimo, mantendo a parte superior do corpo afastada do chão. Segure por 10 a 30 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Latissimus_Dorsi-SMR'),
  ('Supino no Chão com Perna Cruzada', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Deite no chão com um kettlebell sobre o peito, segurando pelo cabo. Estenda a perna do lado trabalhado sobre a perna oposta. O braço livre pode ficar estendido ao lado do corpo para apoio.
Empurre o kettlebell até travar o cotovelo na extensão completa.
Abaixe o peso até o cotovelo tocar o chão, mantendo o kettlebell alinhado acima do cotovelo. Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leg-Over_Floor_Press'),
  ('Alongamento de Isquiotibiais com Perna Elevada', 'Posterior', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite de costas, dobre um joelho e apoie esse pé no chão para estabilizar a coluna.
Estenda a outra perna para cima. Se você estiver pouco flexível, não conseguirá esticá-la completamente — tudo bem. Estenda o joelho de forma que a planta do pé elevado aponte para o teto (ou o mais próximo possível disso).
Estique a perna ao máximo e puxe-a em direção ao nariz. Repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leg-Up_Hamstring_Stretch'),
  ('Cadeira Extensora', 'Quadríceps', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Use a cadeira extensora. Escolha o peso, sente-se na máquina com as pernas sob o apoio (pés apontados para frente) e segure as barras laterais. Dica: ajuste o apoio para que ele caia sobre a parte inferior da perna (logo acima dos pés). Certifique-se de que as pernas formam um ângulo de 90 graus entre a perna inferior e a superior. Se o ângulo for menor que 90 graus, os joelhos estarão à frente dos pés, gerando sobrecarga na articulação. Se a máquina for assim, procure outra ou interrompa a descida ao atingir os 90 graus. Esta é a posição inicial.
Usando os quadríceps, estenda as pernas ao máximo ao expirar. Mantenha o restante do corpo imóvel no assento. Faça uma pausa de um segundo na posição contraída.
Abaixe o peso lentamente até a posição inicial ao inspirar, sem ultrapassar o limite de 90 graus.
Repita pelo número de vezes indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leg_Extensions'),
  ('Elevação de Perna em Pé', 'Glúteos', ARRAY['Posterior']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique em pé com os pés alinhados na largura dos ombros e segure uma superfície firme, como as laterais do rack de agachamento ou o encosto de uma cadeira, para manter o equilíbrio.
Com ou sem tornozeleira, eleve uma perna para trás como um movimento de mesa flexora em pé, mantendo a outra perna estendida. Expire durante o movimento.
Abaixe a perna lentamente até o chão ao inspirar.
Repita pelo número de repetições indicado.
Repita o movimento com a perna oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leg_Lift'),
  ('Leg Press', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina de leg press e posicione os pés na plataforma à sua frente com uma abertura média (largura dos ombros). (Observação: utilizamos a posição média, que trabalha o desenvolvimento geral; no entanto, você pode escolher outras posições de pé conforme seu objetivo.)
Destrave as barras de segurança que prendem a plataforma e empurre-a até a extensão completa das pernas. Dica: não trave os joelhos. O tronco e as pernas devem formar um ângulo de 90 graus. Esta é a posição inicial.
Ao inspirar, abaixe a plataforma lentamente até que a perna superior e a inferior formem um ângulo de 90 graus.
Empurrando principalmente com os calcanhares, retorne à posição inicial ao expirar.
Repita pelo número de repetições indicado e, ao terminar, trave corretamente os pinos de segurança para que a plataforma não desça com o peso total.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leg_Press'),
  ('Encolhimento de Pernas', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite em uma esteira com as pernas estendidas e as mãos ao lado do corpo com as palmas voltadas para baixo, ou sob os glúteos. Esta é a posição inicial.
Dobre os joelhos e puxe as coxas em direção ao abdômen ao expirar. Continue o movimento até os joelhos chegarem perto da altura do peito. Contraia o abdômen durante o movimento e segure por um segundo no topo. Dica: durante o movimento, as panturrilhas devem permanecer sempre paralelas ao chão.
Retorne à posição inicial ao inspirar.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leg_Pull-In'),
  ('Supino na Máquina Articulada', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque o peso adequado nos pinos e ajuste o assento para a sua altura. As alças devem estar na altura da parte inferior ou central dos peitorais no início do movimento.
Mantenha o peito erguido, a cabeça alinhada e as escápulas retraídas. Esta é a posição inicial.
Empurre as alças para frente, estendendo os cotovelos.
Após uma breve pausa no topo, retorne o peso logo acima da posição inicial, mantendo a tensão nos músculos sem permitir que o peso encoste nos batentes até o fim da série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Chest_Press'),
  ('Levantamento Terra na Máquina', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Iniciante', 'Carregue os pinos com o peso adequado. Posicione-se diretamente entre as alças. Segure as alças inferiores com uma pegada confortável, abaixe os quadris e inspire. Olhe para frente e mantenha o peito erguido. Esta é a posição inicial.
Retorne o peso à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Deadlift'),
  ('Supino Declinado na Máquina Articulada', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque o peso adequado nos pinos e ajuste o assento para a sua altura. As alças devem estar na altura da parte inferior dos peitorais no início do movimento. Mantenha o peito erguido, a cabeça alinhada e as escápulas retraídas. Esta é a posição inicial.
Empurre as alças para frente, estendendo os cotovelos.
Após uma breve pausa no topo, retorne o peso logo acima da posição inicial, mantendo a tensão nos músculos sem permitir que o peso encoste nos batentes até o fim da série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Decline_Chest_Press'),
  ('Remada Alta na Máquina Articulada', 'Costas', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque o peso adequado nos pinos e ajuste a altura do assento para que você consiga alcançar as alças acima de você. Ajuste o apoio para os joelhos para se manter fixo. Segure as alças com a pegada pronada. Esta é a posição inicial.
Puxe as alças em direção ao tronco, retraindo as escápulas enquanto flexiona os cotovelos.
Faça uma pausa na posição contraída e, em seguida, retorne as alças lentamente à posição inicial.
Para múltiplas repetições, evite retornar o peso completamente aos batentes para manter a tensão nos músculos trabalhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_High_Row'),
  ('Supino Inclinado na Máquina Articulada', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque o peso adequado nos pinos e ajuste o assento para a sua altura. As alças devem estar na altura da parte superior dos peitorais no início do movimento. Mantenha o peito erguido, a cabeça alinhada e as escápulas retraídas. Esta é a posição inicial.
Empurre as alças para frente, estendendo os cotovelos.
Após uma breve pausa no topo, retorne o peso logo acima da posição inicial, mantendo a tensão nos músculos sem permitir que o peso encoste nos batentes até o fim da série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Incline_Chest_Press'),
  ('Remada Iso na Máquina Articulada', 'Costas', ARRAY['Bíceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque o peso adequado nos pinos e ajuste a altura do assento para que as alças fiquem na altura do peito. Segure as alças com a pegada neutra ou pronada. Esta é a posição inicial.
Puxe as alças em direção ao tronco, retraindo as escápulas enquanto flexiona os cotovelos.
Faça uma pausa na posição contraída e, em seguida, retorne as alças lentamente à posição inicial. Para múltiplas repetições, evite retornar o peso completamente aos batentes para manter a tensão nos músculos trabalhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Iso_Row'),
  ('Desenvolvimento na Máquina Articulada', 'Ombros', ARRAY['Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque o peso adequado nos pinos e ajuste o assento para a sua altura. As alças devem estar na altura da parte superior dos ombros no início do movimento. Mantenha o peito erguido, a cabeça alinhada e segure as alças com a pegada pronada. Esta é a posição inicial.
Empurre as alças para cima, estendendo os cotovelos.
Após uma breve pausa no topo, retorne o peso logo acima da posição inicial, mantendo a tensão nos músculos sem permitir que o peso encoste nos batentes até o fim da série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Shoulder_Press'),
  ('Encolhimento de Ombros na Máquina', 'Costas', ARRAY['Antebraço']::text[], 'Máquina', 'Força', 'Iniciante', 'Carregue os pinos com o peso adequado. Posicione-se diretamente entre as alças.
Segure as alças superiores com uma pegada confortável, abaixe os quadris e inspire. Olhe para frente e mantenha o peito erguido.
Empurre o chão com os calcanhares, estendendo quadris e joelhos até chegar à posição em pé. Mantenha os braços estendidos durante todo o movimento e finalize com os ombros para trás. Esta é a posição inicial.
Eleve os ombros em direção às orelhas, movendo apenas para cima e para baixo.
Faça uma pausa no topo do movimento e, em seguida, retorne o peso à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Leverage_Shrug'),
  ('Técnica de Partida Linear em 3 Tempos', 'Posterior', ARRAY['Panturrilha','Quadríceps']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Este exercício ajuda você a acelerar o mais rápido possível para uma corrida a partir do repouso. Use uma linha no chão como ponto de partida. Comece com os dois pés na linha. Posicione o pé esquerdo com a ponta ao lado do tornozelo direito. Coloque o pé direito de 10 a 15 cm atrás do esquerdo.
Apoie a mão direita na linha e aproxime o nariz do joelho esquerdo.
Agache-se inclinando o tronco para frente, com a cabeça mais baixa que os quadris e o peso carregado na perna esquerda. Esta é a posição inicial.
Eleve a mão esquerda até ficar paralela ao chão, apontando para trás, e exploda para frente quando estiver pronto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Linear_3-Part_Start_Technique'),
  ('Exercício de Aceleração Linear na Parede', 'Posterior', ARRAY['Panturrilha','Glúteos','Quadríceps']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Incline-se contra uma parede em aproximadamente 45 graus. Os pés devem estar juntos e os glúteos contraídos.
Inicie levantando o joelho direito rapidamente, faça uma pausa e, em seguida, desça-o com força em direção ao chão.
Troque as pernas, levantando o joelho esquerdo e, em seguida, atacando o chão com força.
Repita mais uma vez com a perna direita e, assim que o pé direito tocar o chão, alterne pernas esquerda e direita o mais rápido possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Linear_Acceleration_Wall_Drill'),
  ('Salto em Profundidade Linear', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Cardio', 'Intermediário', 'Você precisará de duas caixotes ou bancos posicionados a alguns metros de distância um do outro. Comece em pé sobre uma das caixotes, de frente para a outra.
Para iniciar o movimento, desça suavemente ao chão entre as plataformas, permitindo que joelhos e quadris se flexionem.
Reverta o movimento, explodindo com extensão de quadris, joelhos e tornozelos para saltar sobre a outra plataforma.
Pouse suavemente, absorvendo o impacto pelas pernas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Linear_Depth_Jump'),
  ('Log Lift (Levantamento do Tronco)', 'Ombros', ARRAY['Abdômen','Peito','Glúteos','Posterior','Costas','Quadríceps','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Comece em pé com o tronco à sua frente. Segure as alças e inicie o clean do tronco. Ao se inclinar para começar o clean, tente erguer o tronco o mais alto possível, puxando-o para o peito. Estenda quadris e joelhos para concluir o clean.
Empurre a cabeça para trás e olhe para cima, criando uma plataforma com o peito para apoiar o tronco. Inicie o desenvolvimento com um leve mergulho, flexionando levemente os joelhos e revertendo o movimento. Esse push press vai gerar impulso para começar a mover o tronco verticalmente. Continue estendendo os cotovelos para pressionar o tronco acima da cabeça. Não há regras rígidas de forma — use a técnica com a qual você for mais eficiente. Ao pressionar, empurre a cabeça para frente em cada repetição, olhando para frente.
Repita o máximo de vezes possível. Tente controlar a descida do tronco ao retorná-lo ao chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Log_Lift'),
  ('London Bridges', 'Costas', ARRAY['Bíceps','Antebraço']::text[], 'Outro', 'Força', 'Intermediário', 'Prenda uma corda de escalada em uma viga alta ou travessa. Logo abaixo, certifique-se de que a barra do Smith está travada com os pinos de segurança e não pode se mover. Como alternativa, uma caixote segura também pode ser usada.
Fique em pé sobre a barra, usando a corda para se equilibrar. Esta é a posição inicial.
Mantendo o corpo reto, incline-se para trás e abaixe o corpo lentamente, passando as mãos alternadamente pela corda. Continue até ficar perpendicular ao chão.
Mantendo o corpo reto, reverta o movimento, voltando à posição inicial passando as mãos alternadamente pela corda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'London_Bridges'),
  ('Extensão de Quadril Ajoelhado (Olhando para o Teto)', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Ajoelhe-se no chão e segure os calcanhares com ambas as mãos.
Eleve os glúteos para cima e para frente enquanto leva a cabeça para trás, olhando para o teto, criando uma curvatura nas costas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Looking_At_Ceiling'),
  ('Crucifixo na Polia Baixa', 'Peito', ARRAY['Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Para chegar à posição inicial, coloque as polias na posição baixa, selecione o peso e segure uma alça em cada mão.
Dê um passo à frente para criar tensão nas polias. As palmas devem estar voltadas para frente, as mãos abaixo da cintura e os braços estendidos. Esta é a posição inicial.
Com um leve ângulo nos cotovelos, traga as mãos para cima e em direção à linha central do corpo. As mãos devem se encontrar na frente do peito com as palmas voltadas para cima.
Retorne os braços à posição inicial após uma breve pausa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Low_Cable_Crossover'),
  ('Extensão de Tríceps na Polia Baixa (Deitado)', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Selecione o peso desejado e deite de costas no banco de uma máquina de remada sentada que tenha uma corda acoplada. Sua cabeça deve estar apontada em direção ao ponto de fixação.
Segure as extremidades externas da corda com as palmas voltadas uma para a outra (pegada neutra).
Posicione os cotovelos a 90 graus, com os braços perpendiculares ao tronco. Dica: mantenha os cotovelos fechados e certifique-se de que os braços apontem para o teto enquanto os antebraços apontam em direção à polia acima da cabeça. Esta é a posição inicial.
Ao expirar, estenda os antebraços até ficarem completamente estendidos e verticais. Os braços e cotovelos permanecem fixos durante todo o movimento — apenas os antebraços se movem. Contraia o tríceps com força por um segundo.
Ao inspirar, retorne lentamente à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Low_Cable_Triceps_Extension'),
  ('Remada na Polia Baixa para o Pescoço', 'Ombros', ARRAY['Bíceps','Costas']::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se na máquina de remada na polia baixa com uma corda acoplada.
Segure as extremidades da corda com a pegada pronada (palmas para baixo), mantenha as costas retas e os joelhos levemente flexionados. Dica: mantenha o tronco quase completamente vertical e os braços totalmente estendidos à sua frente. Esta é a posição inicial.
Mantendo o tronco fixo, eleve os cotovelos e comece a flexioná-los enquanto puxa a corda em direção ao pescoço ao expirar. Durante todo o movimento, os braços devem permanecer paralelos ao chão. Dica: continue até as mãos ficarem próximas às orelhas (os antebraços não estarão paralelos ao chão ao final — ficarão levemente inclinados para cima) e os cotovelos abertos para os lados.
Após segurar por um segundo na posição contraída, retorne lentamente à posição inicial ao inspirar. Dica: o tronco não deve se mover em nenhum momento.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Low_Pulley_Row_To_Neck'),
  ('Liberação Miofascial da Lombar', 'Costas', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Iniciante', 'Na posição sentada, posicione o rolo de espuma sob a lombar. Cruze os braços na frente do corpo e projete os ombros para frente. Esta é a posição inicial.
Eleve os quadris do chão e incline-se para trás, mantendo o peso sobre a lombar. Em seguida, desloque levemente o peso para um dos lados, mantendo-o sobre a musculatura lateral à coluna, não sobre a própria coluna. Role pela lombar, pausando nos pontos de tensão por 10 a 30 segundos. Repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lower_Back-SMR'),
  ('Extensão Lombar no Chão', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Deite de bruços com os braços estendidos ao longo do corpo. Esta é a posição inicial.
Usando os músculos da lombar, estenda a coluna elevando o peito do chão. Não use os braços para se empurrar. Mantenha a cabeça erguida durante o movimento. Repita de 10 a 20 vezes.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lower_Back_Curl'),
  ('Afundo com Passagem do Kettlebell', 'Posterior', ARRAY['Panturrilha','Glúteos','Quadríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Fique em pé com o tronco ereto segurando um kettlebell na mão direita. Esta é a posição inicial.
Dê um passo à frente com o pé esquerdo e desça o tronco flexionando o quadril e o joelho, mantendo-o ereto. Abaixe o joelho traseiro até quase tocar o chão.
Durante o afundo, passe o kettlebell por baixo da perna da frente para a mão oposta.
Empurrando com o calcanhar, retorne à posição inicial.
Repita o movimento pelo número de repetições indicado, alternando as pernas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lunge_Pass_Through'),
  ('Afundo com Sprint no Smith', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Intermediário', 'Ajuste a barra do Smith na altura adequada. Posicione-se sob a barra, apoiando-a na parte traseira dos ombros. Destrave a barra e separe os pés, avançando um à frente e deixando o outro atrás. Esta é a posição inicial.
Abaixe o joelho traseiro até quase tocar o chão, flexionando os joelhos e descendo os quadris.
No ponto mais baixo, reverta imediatamente o movimento. Empurre explosivamente com o calcanhar da perna da frente, com leve pressão da perna traseira. Salte e inverta a posição das pernas.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lunge_Sprint'),
  ('Alongamento de Virilha Deitado com Joelhos Dobrados', 'Quadríceps', ARRAY[]::text[], 'Outro', 'Alongamento', 'Avançado', 'Deite de costas com os joelhos dobrados e as plantas dos pés pressionadas uma contra a outra. Peça a um parceiro para segurar seus joelhos. Esta é a posição inicial.
Tente aproximar os joelhos enquanto o parceiro impede qualquer movimento.
Após 10 a 20 segundos, relaxe os músculos enquanto o parceiro empurra suavemente os joelhos em direção ao chão. Avise seu parceiro quando o alongamento for suficiente para evitar lesões ou alongamento excessivo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Bent_Leg_Groin'),
  ('Rosca Deitado na Polia', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Segure a barra reta ou a Barra W acoplada à polia baixa com ambas as mãos, usando a pegada supinada (palmas para cima) na largura dos ombros.
Deite de costas em uma esteira na frente da pilha de pesos, com os pés apoiados contra a base da máquina e as pernas estendidas.
Estenda os braços com os cotovelos próximos ao corpo e faça uma leve flexão. Esta é a posição inicial.
Mantendo os braços fixos e os cotovelos próximos ao corpo, enrole a barra lentamente em direção ao peito ao expirar, contraindo o bíceps.
Após uma pausa de um segundo no topo, retorne lentamente à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Cable_Curl'),
  ('Remada com Barra Curva Deitado no Banco', 'Costas', ARRAY['Bíceps']::text[], 'Barra', 'Força', 'Iniciante', 'Posicione uma barra curva embaixo de um banco de exercícios.
Deite de bruços no banco e segure a barra com a pegada pronada (palmas para baixo) mais aberta que a largura dos ombros. Esta é a posição inicial.
Ao expirar, puxe a barra mantendo os cotovelos próximos ao corpo: em direção ao peito para trabalhar a parte superior das costas, ou em direção ao abdômen para enfatizar os latíssimos.
Após segurar por um segundo no topo, desça lentamente à posição inicial ao inspirar.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Cambered_Barbell_Row'),
  ('Rosca Deitado na Polia Alta com Pegada Fechada', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione um banco plano na frente da polia alta ou da máquina de puxada.
Segure a barra reta com a pegada supinada (palmas para cima) na largura dos ombros.
Deite de costas com a cabeça sobre a extremidade do banco.
Estenda os braços diretamente acima dos ombros. O tronco e os braços devem formar um ângulo de 90 graus com os cotovelos fechados. Esta é a posição inicial.
Ao expirar, enrole a barra em um movimento semicircular até tocar o queixo. Contraia o bíceps por um segundo na posição contraída. Dica: apenas os antebraços devem se mover — os braços devem permanecer perpendiculares durante todo o movimento.
Retorne lentamente à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Close-Grip_Bar_Curl_On_High_Pulley'),
  ('Extensão de Tríceps com Barra Deitado Atrás da Cabeça (Pegada Fechada)', 'Tríceps', ARRAY[]::text[], 'Barra', 'Força', 'Intermediário', 'Segure uma barra ou Barra W com a pegada pronada (palmas para frente) e deite de costas em um banco plano com a cabeça próxima à extremidade. Dica: se usar barra reta, pegue na largura dos ombros; se usar Barra W, pegue nas pegas internas.
Estenda os braços à sua frente e, lentamente, leve a barra em um movimento semicircular (mantendo os braços estendidos) até uma posição acima da cabeça, paralela ao chão. Esta é a posição inicial. Dica: mantenha os cotovelos fechados o tempo todo.
Ao inspirar, abaixe a barra flexionando os cotovelos e mantendo os braços fixos. Continue abaixando até os antebraços ficarem perpendiculares ao chão.
Ao expirar, retorne a barra à posição inicial em um movimento semicircular até os antebraços ficarem paralelos ao chão. Contraia o tríceps com força por um segundo no topo. Dica: apenas os antebraços devem se mover — os braços permanecem fixos o tempo todo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Close-Grip_Barbell_Triceps_Extension_Behind_The_Head'),
  ('Supino Fechado para o Queixo com Barra Deitado', 'Tríceps', ARRAY[]::text[], 'Barra', 'Força', 'Intermediário', 'Segure uma barra ou Barra W com a pegada pronada (palmas para frente) e deite de costas em um banco plano com a cabeça para fora da extremidade. Dica: se usar barra reta, pegue na largura dos ombros; se usar Barra W, pegue nas pegas internas.
Estenda os braços à sua frente segurando a barra acima do peito. Os braços devem estar perpendiculares ao tronco (90 graus). Esta é a posição inicial.
Ao inspirar, abaixe a barra em um movimento semicircular, flexionando os cotovelos e mantendo os braços fixos e fechados. Continue abaixando até tocar levemente o queixo.
Ao expirar, retorne a barra à posição inicial em um movimento semicircular. Contraia o tríceps com força por um segundo no topo. Dica: apenas os antebraços devem se mover — os braços permanecem fixos o tempo todo.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Close-Grip_Barbell_Triceps_Press_To_Chin'),
  ('Crossover Deitado', 'Glúteos', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Avançado', 'Deite de costas com as pernas estendidas.
Cruze uma perna sobre o corpo com o joelho dobrado, tentando tocar o joelho no chão. Seu parceiro deve ajoelhar ao seu lado, segurando seu ombro no chão com uma mão e controlando a perna cruzada com a outra. Essa será sua posição inicial.
Tente levantar o joelho dobrado do chão enquanto seu parceiro impede qualquer movimento real.
Após 10 a 20 segundos, relaxe a perna enquanto seu parceiro pressiona suavemente o joelho em direção ao chão. Repita com o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Crossover'),
  ('Extensão de Tríceps com Halter Deitado', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Haltere', 'Força', 'Intermediário', 'Deite em um banco plano segurando dois halteres diretamente à sua frente. Os braços devem estar totalmente estendidos a 90 graus em relação ao tronco e ao chão. As palmas devem estar voltadas uma para a outra e os cotovelos devem estar fechados. Essa é a posição inicial.
Ao inspirar, mantendo os braços estacionários com os cotovelos fechados, abaixe lentamente os halteres até que fiquem próximos às suas orelhas.
Nesse ponto, mantendo os cotovelos fechados e os braços estacionários, use o tríceps para trazer os halteres de volta à posição inicial ao expirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Dumbbell_Tricep_Extension'),
  ('Resistência de Pescoço com Anilha Deitado de Bruços', 'Ombros', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Deite de bruços com o corpo totalmente estendido em um banco plano, segurando um anilha atrás da cabeça. Dica: Posicione-se de forma que os ombros fiquem ligeiramente acima da extremidade do banco, para que o peito superior, o pescoço e o rosto fiquem fora do banco. Essa será sua posição inicial.
Mantendo o anilha firme na parte de trás da cabeça, abaixe lentamente a cabeça (como se dissesse ''sim'') ao inspirar.
Levante a cabeça de volta à posição inicial em um movimento semicircular ao expirar. Mantenha a contração por um segundo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Face_Down_Plate_Neck_Resistance'),
  ('Resistência de Pescoço com Anilha Deitado de Costas', 'Ombros', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Deite de costas com o corpo totalmente estendido em um banco plano, segurando um anilha sobre a testa. Dica: Posicione-se de forma que os ombros fiquem ligeiramente acima da extremidade do banco, para que o trapézio, o pescoço e a cabeça fiquem fora do banco. Essa será sua posição inicial.
Mantendo o anilha firme sobre a testa, abaixe lentamente a cabeça para trás em um movimento semicircular ao inspirar.
Levante a cabeça de volta à posição inicial em um movimento semicircular ao expirar. Mantenha a contração por um segundo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Face_Up_Plate_Neck_Resistance'),
  ('Glúteo Deitado', 'Glúteos', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Avançado', 'Deite de costas com seu parceiro ajoelhado ao seu lado.
Flexione o quadril de uma das pernas, levantando-a do chão. Gire a perna de forma que o pé fique sobre o quadril oposto, com a perna inferior perpendicular ao corpo. Seu parceiro deve segurar o joelho e o tornozelo no lugar. Essa será sua posição inicial.
Tente empurrar a perna em direção ao seu parceiro, que deve impedir qualquer movimento real da perna.
Após 10 a 20 segundos, relaxe completamente enquanto seu parceiro empurra suavemente o tornozelo e o joelho em direção ao seu peito. Certifique-se de informar seu parceiro quando o alongamento for suficiente para evitar lesões ou alongamento excessivo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Glute'),
  ('Isquiotibial Deitado', 'Posterior', ARRAY['Panturrilha']::text[], 'Outro', 'Alongamento', 'Avançado', 'Deite de costas com as pernas estendidas. Seu parceiro deve estar ajoelhado ao seu lado. Levante uma perna em direção ao teto e peça ao seu parceiro que segure o tornozelo. Seu parceiro pode usar o ombro para apoiar sua perna, se necessário. Essa será sua posição inicial.
Com seu parceiro segurando sua perna no lugar, tente flexionar o joelho, contraindo os isquiotibiais por 10 a 20 segundos.
Em seguida, relaxe a perna, permitindo que seu parceiro a empurre suavemente em direção à sua cabeça. Certifique-se de informar seu parceiro quando o alongamento for suficiente para evitar lesões ou alongamento excessivo. Troque de lado ao concluir.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Hamstring'),
  ('Rosca com Barra em Banco Alto Deitado', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Intermediário', 'Deite de bruços em um banco plano alto segurando uma barra com pegada supinada (palmas para cima). Dica: Se estiver usando uma barra reta, pegue-a com pegada na largura dos ombros; se estiver usando uma Barra W, pegue pelas empunhaduras internas. O tronco superior deve estar posicionado de forma que o peito superior fique sobre a extremidade do banco e a barra fique pendurada à sua frente com os braços estendidos e perpendiculares ao chão. Essa será sua posição inicial.
Mantendo os cotovelos fechados e os braços superiores estacionários, execute a rosca em um movimento semicircular ao contrair os bíceps e expirar. Mantenha no topo do movimento por um segundo.
Ao inspirar, volte lentamente à posição inicial. Dica: Mantenha o controle total do peso o tempo todo e evite qualquer balanço. Lembre-se: apenas os antebraços devem se mover durante o exercício.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_High_Bench_Barbell_Curl'),
  ('Mesa Flexora Deitada', 'Posterior', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a alavanca da máquina à sua altura e deite de bruços na mesa flexora com o apoio da alavanca sobre a parte posterior das pernas (alguns centímetros abaixo das panturrilhas). Dica: Prefira usar uma mesa flexora angulada em vez de plana, pois a posição angulada é mais favorável para o recrutamento dos isquiotibiais.
Mantendo o tronco plano no banco, garanta que as pernas estejam totalmente estendidas e segure as alças laterais da máquina. Posicione os dedos dos pés retos (ou use qualquer uma das outras duas posições descritas na seção de posicionamento dos pés). Essa será sua posição inicial.
Ao expirar, flexione as pernas o máximo possível sem levantar a parte superior das pernas do apoio. Ao atingir a posição totalmente contraída, mantenha por um segundo.
Ao inspirar, retorne as pernas à posição inicial. Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Leg_Curls'),
  ('Agachamento na Máquina Deitado', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Intermediário', 'Ajuste a máquina de pernas a uma altura que permita entrar nela com os joelhos dobrados e as coxas levemente abaixo do paralelo.
Após selecionar o peso, posicione-se dentro da máquina de costas, com os joelhos dobrados e as coxas levemente abaixo do paralelo com a plataforma. Certifique-se de que os joelhos não ultrapassem os dedos dos pés. O ângulo formado entre os isquiotibiais e as panturrilhas deve ser ligeiramente inferior a 90 graus (pois a posição inicial exige começar levemente abaixo do paralelo). Mantenha as costas e a cabeça apoiadas na máquina enquanto os ombros ficam pressionados sob os apoios de ombros.
Coloque as mãos nas alças e posicione os pés levemente voltados para fora, na largura dos ombros. Essa será sua posição inicial.
Pressionando com a região anterior dos pés ao expirar, erga todo o corpo enquanto contrai os quadríceps. Mantenha a posição contraída por um segundo. Dica: Como você está começando abaixo do paralelo, pode usar as mãos para ajudar no primeiro movimento, pressionando apenas as coxas na primeira repetição.
Agache lentamente ao inspirar, mas em vez de descer até a posição inicial, pare quando as coxas estiverem paralelas à plataforma. O ângulo entre os isquiotibiais e as panturrilhas deve ser de 90 graus.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Machine_Squat'),
  ('Elevação Lateral Unilateral Deitado', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Segurando um halter em uma das mãos, deite de bruços em um banco plano. A outra mão pode ser usada para segurar a perna do banco para maior estabilidade.
Posicione a palma da mão que segura o halter de forma neutra (palma voltada para o tronco), mantendo o braço estendido com o cotovelo levemente dobrado. Essa será sua posição inicial.
Levante o braço com o halter para o lado até que o cotovelo esteja na altura do ombro e o braço esteja aproximadamente paralelo ao chão ao expirar. Dica: Mantenha o braço perpendicular ao tronco durante todo o movimento, com o braço estendido. Mantenha também a contração no topo por um segundo.
Abaixe o halter lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_One-Arm_Lateral_Raise'),
  ('Quadríceps Deitado de Bruços', 'Quadríceps', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Avançado', 'Deite de bruços no chão com seu parceiro ajoelhado ao seu lado. Flexione um joelho e levante essa perna do chão, tentando tocar os glúteos com o pé. Seu parceiro deve segurar o joelho e o tornozelo. Essa será sua posição inicial.
Tente estender o joelho enquanto seu parceiro impede qualquer movimento real.
Após 10 a 20 segundos, relaxe os músculos enquanto seu parceiro empurra suavemente o pé em direção aos glúteos, alongando ainda mais os quadríceps e os flexores do quadril.
Após 10 a 20 segundos, troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Prone_Quadriceps'),
  ('Elevação de Deltóide Posterior Deitado', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Segurando um halter em cada mão, deite de bruços em um banco plano.
Posicione as palmas das mãos de forma neutra (palmas voltadas para o tronco), mantendo os braços estendidos com os cotovelos levemente dobrados. Essa será sua posição inicial.
Levante os braços para os lados até que os cotovelos estejam na altura dos ombros e os braços estejam aproximadamente paralelos ao chão ao expirar. Dica: Mantenha os braços perpendiculares ao tronco durante todo o movimento, com os braços estendidos. Mantenha também a contração no topo por um segundo.
Abaixe os halteres lentamente até a posição inicial ao inspirar.
Repita pelo número de repetições recomendado e depois troque para o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Rear_Delt_Raise'),
  ('Rosca com Halter Deitado de Costas', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite de costas em um banco plano segurando um halter em cada mão sobre as coxas.
Leve os halteres para as laterais com os braços estendidos e as palmas voltadas para as coxas (pegada neutra).
Mantendo os braços próximos ao tronco e os cotovelos fechados, abaixe lentamente os braços (mantendo-os estendidos com leve dobra nos cotovelos) o máximo que conseguir em direção ao chão. Quando não conseguir mais descer, trave os braços superiores nessa posição; essa será sua posição inicial.
Ao expirar, comece a executar a rosca lentamente, girando simultaneamente os pulsos de forma que as palmas fiquem voltadas para cima. Continue a rosca até os bíceps estarem totalmente contraídos e aperte forte no topo por um segundo. Dica: Apenas os antebraços devem se mover. Os braços superiores devem permanecer estacionários e os cotovelos devem ficar fechados durante todo o movimento.
Retorne à posição inicial muito lentamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Supine_Dumbbell_Curl'),
  ('Remada T-Bar Deitado', 'Costas', ARRAY['Bíceps']::text[], 'Máquina', 'Força', 'Intermediário', 'Coloque o peso desejado na máquina de Remada T-Bar e ajuste a altura das pernas para que o peito superior fique no topo do apoio. Dica: Em algumas máquinas, basta subir no degrau adequado que permite que o peito superior fique no topo do apoio.
Deite de bruços no apoio e segure as alças. Você pode usar pegada pronada, supinada ou neutra, dependendo da parte das costas que deseja enfatizar.
Retire a barra do suporte e estenda os braços à sua frente. Essa será sua posição inicial.
Ao expirar, puxe lentamente o peso para cima e contraia as costas no topo do movimento. Dica: Mantenha os braços o mais próximo possível do tronco durante todo o movimento para melhor ativação dos músculos das costas. Além disso, não levante o corpo do apoio em nenhum momento e evite usar os bíceps para puxar o peso.
Após um segundo de contração no topo, ao inspirar, volte lentamente à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_T-Bar_Row'),
  ('Supino de Tríceps Deitado', 'Tríceps', ARRAY[]::text[], 'Barra', 'Força', 'Intermediário', 'Deite em um banco plano com uma Barra W (de preferência) ou uma barra reta posicionada no chão atrás da sua cabeça, com os pés apoiados no chão.
Segure a barra atrás de você com uma pegada pronada (overhand) de largura média e levante-a à sua frente com os braços estendidos. Dica: Os braços devem estar perpendiculares ao tronco e ao chão. Os cotovelos devem estar fechados. Essa é a posição inicial.
Ao inspirar, abaixe lentamente o peso até que a barra toque levemente sua testa, mantendo os braços superiores e cotovelos estacionários.
Nesse ponto, use o tríceps para trazer o peso de volta à posição inicial ao expirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Lying_Triceps_Press'),
  ('Supino na Máquina', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina de supino e selecione o peso.
Pise na alavanca fornecida pela máquina, pois ela ajudará a trazer as alças para frente para que você possa segurá-las e estender totalmente os braços.
Segure as alças com pegada pronada (palmas para baixo) e levante os cotovelos de forma que seus braços superiores fiquem paralelos ao chão nas laterais do tronco. Dica: Seus antebraços estarão apontados para frente ao segurar as alças. Ao trazer as alças para frente e estender os braços, você estará na posição inicial.
Traga as alças de volta em direção a você ao inspirar.
Empurre as alças para longe de você ao contrair o peitoral e expirar. Mantenha a contração por um segundo antes de retornar à posição inicial.
Repita pelo número de repetições recomendado.
Ao terminar, pise na alavanca novamente e retorne as alças lentamente ao lugar original.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Machine_Bench_Press'),
  ('Rosca Bíceps na Máquina', 'Bíceps', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste o assento à altura adequada e selecione o peso. Apoie os braços superiores nos suportes e segure as alças. Essa será sua posição inicial.
Execute o movimento flexionando o cotovelo, puxando o antebraço em direção ao braço superior.
Pause no topo do movimento e, em seguida, retorne lentamente o peso à posição inicial.
Evite retornar o peso até os batentes ao longo da série para manter a tensão nos músculos trabalhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Machine_Bicep_Curl'),
  ('Rosca Scott na Máquina', 'Bíceps', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina de rosca Scott e selecione o peso.
Apoie a parte posterior dos braços superiores (tríceps) no suporte do banco Scott e segure as alças com pegada supinada (palmas para cima). Dica: Ao apoiar os braços no suporte, mantenha os cotovelos fechados. Essa será sua posição inicial.
Levante as alças ao expirar e contrair os bíceps. No topo da posição, mantenha a contração por um segundo. Dica: Apenas os antebraços devem se mover. Os braços superiores devem permanecer estacionários e apoiados no suporte o tempo todo.
Abaixe as alças lentamente de volta à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Machine_Preacher_Curls'),
  ('Desenvolvimento Militar na Máquina', 'Ombros', ARRAY['Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina de desenvolvimento de ombros e selecione o peso.
Segure as alças nas laterais mantendo os cotovelos dobrados e alinhados com o tronco. Essa será sua posição inicial.
Levante as alças ao expirar, estendendo os braços completamente. No topo da posição, mantenha a contração por um segundo.
Abaixe as alças lentamente de volta à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Machine_Shoulder_Military_Press'),
  ('Extensão de Tríceps na Máquina', 'Tríceps', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste o assento à altura adequada e selecione o peso. Apoie os braços superiores nos suportes e segure as alças. Essa será sua posição inicial.
Execute o movimento estendendo o cotovelo, empurrando o antebraço para longe do braço superior.
Pause ao final do movimento e, em seguida, retorne lentamente o peso à posição inicial.
Evite retornar o peso até os batentes ao longo da série para manter a tensão nos músculos trabalhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Machine_Triceps_Extension'),
  ('Passe de Peito com Bola Medicinal', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Você precisará de um parceiro para este exercício. Sem parceiro, o movimento pode ser realizado contra uma parede.
Fique de frente para o parceiro segurando a bola medicinal na altura do tronco com ambas as mãos.
Puxe a bola para o peito e reverta o movimento estendendo os cotovelos. Para aplicações esportivas, você pode dar um passo ao arremessar.
Seu parceiro deve receber a bola e arremessá-la de volta para você.
Receba o arremesso com ambas as mãos na altura do peito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Medicine_Ball_Chest_Pass'),
  ('Rotação Completa com Bola Medicinal', 'Abdômen', ARRAY['Ombros']::text[], 'Bola', 'Cardio', 'Iniciante', 'Para este exercício você precisará de uma bola medicinal e um parceiro. Fique de costas para o parceiro, com 60 a 90 cm de distância entre vocês. Essa será sua posição inicial.
Segure a bola à frente do tronco. Abra o quadril e gire os ombros ao mesmo tempo que seu parceiro.
Para a rotação completa, você e seu parceiro devem girar na mesma direção, ou seja, no sentido anti-horário.
Passe a bola para o parceiro e ambos podem girar na direção oposta para repetir o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Medicine_Ball_Full_Twist'),
  ('Arremesso de Concha com Bola Medicinal', 'Ombros', ARRAY['Abdômen','Posterior','Quadríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Assuma uma postura de meio agachamento segurando a bola medicinal com as mãos. Os braços devem estar pendentes de forma que a bola fique próxima aos pés.
Inicie o movimento impulsionando o quadril para frente ao estender as pernas, saltando.
Ao fazer isso, balance os braços para cima e sobre a cabeça, mantendo-os estendidos e soltando a bola no pico do movimento. O objetivo é arremessar a bola à maior distância possível atrás de você.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Medicine_Ball_Scoop_Throw'),
  ('Encolhimento de Costas', 'Costas', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Deite de bruços em um banco inclinado segurando um halter em cada mão. Os braços devem estar totalmente estendidos pendendo para baixo e apontando para o chão. As palmas das mãos devem estar voltadas uma para a outra. Essa será sua posição inicial.
Ao expirar, junte as escápulas e mantenha a contração por um segundo completo. Dica: Esse movimento é como o inverso de um abraço, ou como tentar fazer elevações laterais posteriores sem os braços.
Ao inspirar, retorne à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Middle_Back_Shrug'),
  ('Alongamento de Costas', 'Costas', ARRAY['Abdômen']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com os pés afastados na largura dos ombros e as mãos nos quadris.
Gire o tronco na cintura até sentir o alongamento. Mantenha por 10 a 15 segundos e, em seguida, gire para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Middle_Back_Stretch'),
  ('Barra Fixa com Pegada Mista', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Avançado', 'Com espaçamento cerca de 2 cm mais aberto que a largura dos ombros, segure a barra de barra fixa com uma mão com a palma voltada para frente e a outra com a palma voltada para você. Essa será sua posição inicial.
Comece a puxar o corpo para cima ao expirar. Dica: Com o braço que tem a palma voltada para cima, concentre-se em usar os músculos das costas para executar o movimento. O cotovelo desse braço deve permanecer próximo ao tronco. Com o outro braço, que tem a palma voltada para frente, os cotovelos ficarão afastados, mas alinhados com o tronco, e você se concentrará em usar os dorsais para puxar o corpo para cima.
Após um segundo de contração no topo, comece a descer lentamente ao inspirar.
Repita pelo número de repetições recomendado.
Na série seguinte, troque as pegadas; ou seja, se a mão direita estava com a palma voltada para você e a esquerda voltada para frente, na próxima série a mão direita ficará voltada para frente e a esquerda voltada para você.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Mixed_Grip_Chin'),
  ('Caminhada Monstruo', 'Glúteos', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Coloque uma faixa elástica ao redor dos dois tornozelos e outra ao redor dos dois joelhos. Deve haver tensão suficiente para que fiquem firmes quando os pés estiverem na largura dos ombros.
Para começar, dê passos curtos para frente alternando o pé esquerdo e o direito.
Após alguns passos, faça o oposto e caminhe para trás até onde começou.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Monster_Walk'),
  ('Escalada de Montanha', 'Quadríceps', ARRAY['Peito','Posterior','Ombros']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Comece na posição de flexão, com o peso apoiado nas mãos e nos pés. Flexione o joelho e o quadril, trazendo uma perna até que o joelho fique aproximadamente sob o quadril. Essa será sua posição inicial.
De forma explosiva, inverta a posição das pernas, estendendo a perna dobrada até ela ficar reta e apoiada na ponta do pé, e trazendo o outro pé para cima com o quadril e o joelho flexionados. Repita de forma alternada por 20 a 30 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Mountain_Climbers'),
  ('Série de Garra em Movimento', 'Posterior', ARRAY['Panturrilha','Quadríceps']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Este movimento ajuda a preparar sua forma de corrida para melhorar o sprint. Ao correr, flexione o joelho buscando chutar os glúteos conforme o quadril se estende.
Recarregue o quadríceps conforme a perna avança novamente, atacando o chão no próximo passo.
Garanta que, ao correr, você bloqueie com os braços, executando socos rápidos em movimento 1-2.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Moving_Claw_Series'),
  ('Arranco Muscular', 'Posterior', ARRAY['Glúteos','Costas','Quadríceps','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra carregada segura na altura da meia coxa com pegada aberta. Os pés devem estar diretamente abaixo dos quadris, com os pés voltados para fora conforme necessário. Abaixe os quadris, com o peito elevado e a cabeça olhando para frente. Os ombros devem estar ligeiramente à frente da barra. Essa será a posição inicial.
Inicie a puxada impulsionando pelos calcanhares, elevando a barra. Transite para a segunda puxada estendendo quadril, joelhos e tornozelos, empurrando a barra para cima o mais rápido possível. A barra deve permanecer próxima ao corpo.
Continue elevando a barra até a posição acima da cabeça sem redobrar os joelhos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Muscle_Snatch'),
  ('Muscle Up', 'Costas', ARRAY['Abdômen','Bíceps','Antebraço','Ombros','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Segure os argolas com pegada falsa, com a base das palmas sobre as argolas. Inicie uma tração puxando os cotovelos para baixo ao seu lado e flexionando os cotovelos.
Ao atingir o topo da tração, puxe as argolas até as axilas enquanto rola os ombros para frente, permitindo que os cotovelos se movam diretamente para trás. Isso coloca você na posição correta para prosseguir para a fase de mergulho do movimento.
Mantendo o controle e a estabilidade, estenda os cotovelos para completar o movimento.
Desça ao chão com cuidado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Muscle_Up'),
  ('Hack Squat com Postura Fechada', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Intermediário', 'Apoie as costas do tronco no encosto da máquina e encaixe os ombros sob os suportes de ombros.
Posicione as pernas na plataforma com postura mais fechada que a largura dos ombros, com os dedos dos pés levemente voltados para fora. Os pés devem estar a no máximo 8 cm de distância. Dica: Mantenha a cabeça levantada e as costas no encosto o tempo todo.
Coloque os braços nas alças laterais da máquina e libere as travas de segurança (na maioria dos modelos, isso é feito movendo as alças laterais da posição frontal para a diagonal).
Estenda as pernas sem travar os joelhos. Essa será sua posição inicial.
Comece a descer lentamente flexionando os joelhos, mantendo postura ereta com a cabeça levantada (costas no encosto o tempo todo). Continue descendo até que o ângulo entre as coxas e as panturrilhas seja ligeiramente inferior a 90 graus (ponto em que as coxas ficam abaixo do paralelo com o chão). Inspire durante essa fase do movimento.
Comece a subir ao expirar, pressionando o chão principalmente com os calcanhares ao estender as pernas e retornar à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Narrow_Stance_Hack_Squats'),
  ('Leg Press com Postura Fechada', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Intermediário', 'Na cadeira de leg press, sente-se e posicione as pernas na plataforma diretamente à sua frente com postura mais fechada que a largura dos ombros, com os dedos dos pés levemente voltados para fora. Os pés devem estar a no máximo 8 cm de distância. Dica: Mantenha a cabeça levantada e as costas no encosto o tempo todo.
Libere as travas de segurança que prendem a plataforma e empurre-a totalmente até estender completamente as pernas à sua frente. Dica: Não trave os joelhos. O tronco e as pernas devem formar um ângulo de 90 graus. Essa será sua posição inicial.
Ao inspirar, abaixe lentamente a plataforma até que as coxas e as pernas inferiores formem um ângulo de 90 graus.
Pressionando principalmente com os calcanhares e usando os quadríceps, retorne à posição inicial ao expirar.
Repita pelo número de repetições recomendado e trave as travas de segurança corretamente ao terminar. Você não quer que essa plataforma caia sobre você com o peso total.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Narrow_Stance_Leg_Press'),
  ('Agachamento com Postura Fechada', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício é melhor executado dentro de um rack de agachamento por segurança. Para começar, ajuste a barra no rack na altura que melhor corresponde à sua altura. Com a altura correta e a barra carregada, passe sob a barra e apoie-a nas costas dos ombros (levemente abaixo do pescoço).
Segure a barra com ambos os braços em cada lado e retire-a do rack, primeiramente empurrando com as pernas e ao mesmo tempo endireitando o tronco.
Afaste-se do rack e posicione as pernas com postura mais fechada que a largura dos ombros, com os dedos dos pés levemente voltados para fora. Os pés devem estar a cerca de 8 a 15 cm de distância. Mantenha a cabeça levantada o tempo todo (olhar para baixo fará você perder o equilíbrio) e mantenha as costas retas. Essa será sua posição inicial.
Comece a descer lentamente flexionando os joelhos, mantendo postura ereta com a cabeça levantada. Continue descendo até que o ângulo entre as coxas e as panturrilhas seja ligeiramente inferior a 90 graus (ponto em que as coxas ficam abaixo do paralelo com o chão). Inspire durante essa fase do movimento. Dica: Se o exercício for executado corretamente, a parte frontal dos joelhos deve formar uma linha imaginária reta com os dedos dos pés, perpendicular à frente. Se os joelhos passarem dessa linha imaginária (ou seja, passarem dos dedos dos pés), você estará sobrecarregando o joelho e o exercício estará sendo executado incorretamente.
Comece a erguer a barra ao expirar, pressionando o chão principalmente com os calcanhares ao estender as pernas e retornar à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Narrow_Stance_Squats'),
  ('Elevação Natural de Glúteo e Isquiotibial', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas']::text[], 'Corpo', 'Força', 'Intermediário', 'Usando o suporte de pernas de uma máquina de puxada ou de um banco Scott, posicione-se de forma que os tornozelos fiquem sob os apoios, os joelhos no assento e você esteja de costas para a máquina. Mantenha postura ereta e boa postura.
Essa será sua posição inicial. Desça de forma controlada até que os joelhos estejam quase completamente estendidos.
Mantendo o controle, levante-se de volta à posição inicial.
Se não conseguir completar uma repetição, use uma faixa elástica, um parceiro ou empurre de uma caixa para ajudar a completar a repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Natural_Glute_Ham_Raise'),
  ('Liberação Miofascial do Pescoço', 'Ombros', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Usando um rolo muscular ou rolo de massa, posicione o rolo atrás da cabeça e contra o pescoço. Certifique-se de não posicionar o rolo diretamente na coluna, mas levemente de lado para que fique pressionado contra os músculos em cada lado da coluna. Essa será sua posição inicial.
Começando no topo do pescoço, role lentamente pelos músculos do pescoço, pausando nos pontos de tensão por 10 a 30 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Neck-SMR'),
  ('Supino no Pescoço', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Deite em um banco plano. Usando pegada de largura média (uma pegada que cria um ângulo de 90 graus entre os antebraços e os braços superiores no meio do movimento), retire a barra do suporte e segure-a diretamente acima do pescoço com os braços travados. Essa será sua posição inicial.
Ao inspirar, desça lentamente até sentir a barra no pescoço.
Após uma pausa de um segundo, traga a barra de volta à posição inicial ao expirar, usando os músculos do peito para empurrar. Trave os braços e contraia o peitoral na posição contraída, mantenha por um segundo e comece a descer lentamente novamente. Dica: A descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Neck_Press'),
  ('Abdominal Oblíquo', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite no chão com a lombar pressionada contra o chão. Para este exercício, coloque uma mão ao lado da cabeça e a outra nas laterais contra o chão.
Certifique-se de que os pés estejam elevados e apoiados em uma superfície plana.
Agora levante o ombro cujo lado a mão está tocando a cabeça.
Eleve o ombro e o tronco para cima até tocar o joelho. Por exemplo, se a mão direita está ao lado da cabeça, eleve o tronco até o cotovelo direito tocar o joelho esquerdo. A mesma variação pode ser aplicada usando o cotovelo esquerdo para tocar o joelho direito.
Após o joelho tocar o cotovelo, abaixe o tronco até retornar à posição inicial.
Lembre-se de inspirar durante a fase excêntrica (descida) e expirar durante a fase concêntrica (subida) do exercício.
Continue alternando dessa forma até completar todas as repetições recomendadas para cada lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Oblique_Crunches'),
  ('Abdominal Oblíquo no Chão', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Comece deitado no lado direito com as pernas sobrepostas. Certifique-se de que os joelhos estejam levemente dobrados.
Coloque a mão esquerda atrás da cabeça.
Nessa posição inicial, comece elevando o cotovelo esquerdo como faria em um abdominal normal, mas com ênfase principal nos oblíquos.
Suba o máximo possível, mantenha a contração por um segundo e, em seguida, desça lentamente até a posição inicial.
Lembre-se de inspirar durante a fase excêntrica (descida) e expirar durante a fase concêntrica (elevação) do exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Oblique_Crunches_-_On_The_Floor'),
  ('Agachamento Olímpico', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra apoiada no topo do trapézio. O peito deve estar erguido e a cabeça olhando para frente. Adote uma postura na largura do quadril com os pés voltados para fora conforme necessário.
Desça flexionando os joelhos, evitando ao máximo recuar os quadris. Isso exige que os joelhos avancem; garanta que fiquem alinhados com os pés. O objetivo é manter o tronco o mais ereto possível. Continue todo o caminho para baixo, mantendo o peso na parte anterior dos calcanhares.
No momento em que as coxas tocarem as pernas inferiores, reverta o movimento, impulsionando o peso para cima.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Olympic_Squat'),
  ('Alongamento de Quadríceps Deitado de Costas', 'Quadríceps', ARRAY[]::text[], 'Outro', 'Alongamento', 'Iniciante', 'Deite-se sobre um banco reto ou step e deixe uma perna e um braço pendurados para o lado.
Dobre o joelho e segure o dorso do pé. Tome cuidado para não arquear a lombar.
Contraia o abdômen em direção à coluna para manter a posição neutra. Pressione o pé para baixo contra a mão. Para adicionar o alongamento do quadril, eleve o quadril da perna que está segurando em direção ao teto.
Troque os lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'On-Your-Back_Quad_Stretch'),
  ('Alongamento de Quadríceps de Lado', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite-se sobre o lado direito, com o joelho direito dobrado a 90 graus apoiado no chão à sua frente (isso estabiliza o tronco).
Dobre o joelho esquerdo para trás e segure o pé esquerdo com a mão esquerda. Para alongar o flexor do quadril, empurre o quadril esquerdo para frente enquanto pressiona o pé esquerdo para trás contra a mão. Troque os lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'On_Your_Side_Quad_Stretch'),
  ('Remada Unilateral com Halter', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Escolha um banco reto e coloque um halter de cada lado.
Apoie a perna direita sobre a extremidade do banco, incline o tronco para frente a partir da cintura até que o tronco fique paralelo ao chão, e coloque a mão direita na outra extremidade do banco como suporte.
Use a mão esquerda para pegar o halter do chão e segure o peso mantendo a lombar reta. A palma da mão deve estar voltada para o tronco. Essa é a posição inicial.
Puxe o halter em linha reta até a lateral do peito, mantendo o cotovelo próximo ao corpo e o tronco imóvel. Expire ao executar esse movimento. Dica: Concentre-se em contrair os músculos das costas ao atingir a posição máxima. Certifique-se de que a força vem das costas, não dos braços. O tronco deve permanecer estático e apenas os braços devem se mover. Os antebraços servem apenas para segurar o halter; não tente puxá-lo usando os antebraços.
Baixe o halter em linha reta até a posição inicial. Inspire ao executar esse movimento.
Repita o movimento pelo número de repetições indicado.
Troque os lados e repita com o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Dumbbell_Row'),
  ('Crucifixo Unilateral com Halter no Banco Reto', 'Peito', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco reto com um halter em uma das mãos apoiado sobre a coxa. A palma da mão com o halter deve estar em pegada neutra.
Com a ajuda da coxa para elevar o halter, posicione-o à frente com o braço totalmente estendido. Mantenha a pegada neutra. A mão que não está levantando deve segurar o banco reto para maior estabilidade. Essa é a posição inicial.
O braço com o peso deve ter uma leve flexão no cotovelo para evitar tensão no tendão do bíceps. Abaixe o braço com o peso em um arco amplo até sentir o alongamento no peitoral. Inspire ao realizar essa fase do movimento. Dica: O braço deve permanecer estático durante todo o movimento; a ação ocorre apenas na articulação do ombro.
Retorne o braço à posição inicial enquanto contrai o peitoral e expira. Dica: Utilize o mesmo arco de movimento usado para baixar o peso.
Segure por um segundo na posição contraída e repita pelo número de repetições indicado.
Troque os braços e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Flat_Bench_Dumbbell_Flye'),
  ('Flexão Lateral Unilateral na Polia Alta', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Encaixe um cabo com pegador padrão na torre. Mova a polia para a posição mais alta.
Fique de lado para a polia. Com uma mão, alcance e segure o pegador com pegada supinada.
Puxe o cabo para baixo até o cotovelo tocar o lado do corpo e o pegador ficar na altura do ombro.
Posicione os pés na largura do quadril. Coloque a mão livre no quadril para ajudar a identificar o ponto de pivô.
Mantenha o braço em posição estática. Contraia o oblíquo para trazer o peso para baixo em um movimento de flexão lateral.
Ao atingir a contração máxima, solte o peso lentamente até a posição inicial. A pilha de pesos nunca deve ser descarregada completamente em repouso. O objetivo é manter tensão constante durante a série.
Repita até a falha.
Em seguida, reposicione-se e repita a mesma sequência de movimentos no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_High-Pulley_Cable_Side_Bends'),
  ('Elevação Lateral Unilateral no Banco Inclinado', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se de lado em um banco inclinado com um halter na mão. Certifique-se de que o ombro esteja pressionado contra o banco inclinado e o braço esteja cruzado sobre o corpo com a palma próxima ao umbigo.
Segure o halter com o braço de cima mantendo-o estendido à frente, paralelo ao chão. Essa é a posição inicial.
Mantendo o halter sempre paralelo ao chão, execute uma elevação lateral. O braço deve subir em linha reta até apontar para o teto. Dica: Expire ao realizar esse movimento. Segure o halter na posição e sinta a contração nos ombros por um segundo.
Inspire e abaixe o peso cruzando o corpo de volta à posição inicial.
Repita pelo número de repetições indicado.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Incline_Lateral_Raise'),
  ('Clean Unilateral com Kettlebell', 'Posterior', ARRAY['Glúteos','Costas','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione um kettlebell entre os pés. Ao abaixar para pegá-lo, empurre o quadril para trás e mantenha o olhar para frente.
Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto sobe o kettlebell em direção ao ombro. Gire o pulso ao fazer isso.
Retorne o peso à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Clean'),
  ('Clean and Jerk Unilateral com Kettlebell', 'Ombros', ARRAY[]::text[], 'Kettlebell', 'Força', 'Intermediário', 'Segure um kettlebell pela alça.
Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso, de modo que a palma fique voltada para frente.
Flexione levemente os joelhos, mantendo o tronco ereto.
Inverta imediatamente a direção, impulsionando pelos calcanhares — como se fosse saltar — para criar momentum. Ao fazer isso, pressione o kettlebell acima da cabeça até o bloqueio, estendendo os braços e usando o momentum do corpo para mover o peso.
Receba o peso acima da cabeça retornando a uma posição de agachamento sob o peso.
Mantendo o peso acima da cabeça, retorne à posição em pé. Abaixe o peso até o chão para a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Clean_and_Jerk'),
  ('Supino Unilateral com Kettlebell no Chão', 'Peito', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Deite-se no chão segurando um kettlebell com uma mão, com a parte superior do braço apoiada no chão. A palma deve estar voltada para dentro.
Empurre o kettlebell em linha reta em direção ao teto, girando o pulso.
Abaixe o kettlebell de volta à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Floor_Press'),
  ('Jerk Unilateral com Kettlebell', 'Ombros', ARRAY['Panturrilha','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Segure um kettlebell pela alça. Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso, de modo que a palma fique voltada para frente. Essa é a posição inicial.
Flexione levemente os joelhos, mantendo o tronco ereto.
Inverta imediatamente a direção, impulsionando pelos calcanhares — como se fosse saltar — para criar momentum. Ao fazer isso, pressione o kettlebell acima da cabeça até o bloqueio, estendendo os braços e usando o momentum do corpo para mover o peso. Receba o peso acima da cabeça retornando a uma posição de agachamento sob o peso. Mantendo o peso acima da cabeça, retorne à posição em pé.
Abaixe o peso para executar a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Jerk'),
  ('Desenvolvimento Militar Unilateral com Kettlebell para o Lado', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso, de modo que a palma fique voltada para dentro. Essa é a posição inicial.
Olhe para o kettlebell e pressione-o para cima e para fora até bloqueá-lo acima da cabeça.
Abaixe o kettlebell de volta ao ombro com controle e repita. Contraia o latíssimo, os glúteos e o abdômen com força para maior estabilidade e potência.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Military_Press_To_The_Side'),
  ('Para Press Unilateral com Kettlebell', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso, de modo que a palma fique voltada para frente. Essa é a posição inicial.
Segure o kettlebell com o cotovelo afastado para o lado e pressione-o para cima e para fora até bloqueá-lo acima da cabeça.
Abaixe o kettlebell de volta ao ombro com controle e repita. Contraia o latíssimo, os glúteos e o abdômen com força para maior estabilidade e potência.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Para_Press'),
  ('Push Press Unilateral com Kettlebell', 'Ombros', ARRAY['Panturrilha','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Segure um kettlebell pela alça. Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso, de modo que a palma fique voltada para frente. Essa é a posição inicial.
Flexione levemente os joelhos, mantendo o tronco ereto.
Inverta imediatamente a direção, impulsionando pelos calcanhares — como se fosse saltar — para criar momentum. Ao fazer isso, pressione o kettlebell acima da cabeça até o bloqueio, estendendo os braços e usando o momentum do corpo para mover o peso. Abaixe o peso para executar a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Push_Press'),
  ('Remada Unilateral com Kettlebell', 'Costas', ARRAY['Bíceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione um kettlebell à sua frente no chão. Flexione levemente os joelhos e empurre o quadril para trás o máximo possível ao inclinar o tronco para pegar o kettlebell. Segure-o e puxe-o até o abdômen, retraindo a escápula e flexionando o cotovelo. Mantenha as costas retas. Abaixe e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Row'),
  ('Arranco Unilateral com Kettlebell', 'Ombros', ARRAY['Panturrilha','Glúteos','Posterior','Costas','Tríceps']::text[], 'Kettlebell', 'Força', 'Avançado', 'Posicione um kettlebell entre os pés. Dobre os joelhos e empurre o quadril para trás para a posição inicial correta.
Olhe para frente e balance o kettlebell para trás entre as pernas.
Inverta imediatamente a direção, impulsionando com os quadris e joelhos, acelerando o kettlebell para cima. Conforme o kettlebell sobe até o ombro, gire a mão e empurre reto para cima, usando o momentum para receber o peso bloqueado acima da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Snatch'),
  ('Split Jerk Unilateral com Kettlebell', 'Ombros', ARRAY['Glúteos','Posterior','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Segure um kettlebell pela alça. Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso, de modo que a palma fique voltada para frente. Essa é a posição inicial.
Flexione levemente os joelhos, mantendo o tronco ereto.
Inverta imediatamente a direção, impulsionando pelos calcanhares — como se fosse saltar — para criar momentum. Ao fazer isso, pressione o kettlebell acima da cabeça até o bloqueio, estendendo os braços e usando o momentum do corpo para mover o peso.
Receba o peso acima da cabeça descendo para um agachamento sob o peso, posicionando uma perna à frente e outra atrás.
Mantendo o peso acima da cabeça, retorne à posição em pé e junte os pés. Abaixe o peso para executar a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Split_Jerk'),
  ('Split Snatch Unilateral com Kettlebell', 'Ombros', ARRAY['Posterior','Quadríceps']::text[], 'Kettlebell', 'Força', 'Avançado', 'Segure um kettlebell com uma mão pela alça.
Desça em agachamento e então inverta o movimento, estendendo os quadris, joelhos e por fim os tornozelos para elevar o kettlebell acima da cabeça.
Após estender completamente o corpo, desça para a posição de afundo para receber o peso acima da cabeça, uma perna à frente e outra atrás. Certifique-se de impulsionar com os quadris e bloquear os kettlebells acima da cabeça em um único movimento contínuo.
Retorne à posição em pé mantendo o peso acima da cabeça e junte os pés. Abaixe o peso para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Split_Snatch'),
  ('Swing Unilateral com Kettlebell', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', '', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Kettlebell_Swings'),
  ('Remada Unilateral na Barra Longa', 'Costas', ARRAY['Bíceps']::text[], 'Barra', 'Força', 'Iniciante', 'Encaixe uma barra em um landmine ou em um canto para fixá-la. Coloque o peso adequado na sua extremidade.
Fique ao lado da barra e pegue-a com uma mão próxima ao colar. Com a força dos quadris e pernas, levante-se até a posição em pé.
Assuma uma postura com joelhos levemente flexionados, quadril para trás e peito erguido. O braço deve estar estendido. Essa é a posição inicial.
Puxe o peso até o lado do corpo retraindo a escápula e flexionando o cotovelo. Não use impulso nem faça trapaça durante o movimento.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Long_Bar_Row'),
  ('Slam Unilateral com Bola de Medicine', 'Abdômen', ARRAY['Costas','Ombros']::text[], 'Bola', 'Força', 'Iniciante', 'Fique em pé com uma postura atlética com os pés desencontrados. Segure uma bola de medicine com uma mão, no mesmo lado que a perna de trás. Essa é a posição inicial.
Comece girando o braço para cima, elevando a bola de medicine acima da cabeça. Ao fazer isso, estenda os quadris, joelhos e tornozelos para carregar o movimento.
Na extensão máxima, flexione os ombros, a coluna e os quadris para arremessar a bola com força contra o chão diretamente à sua frente.
Pegue a bola no quique e continue pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Medicine_Ball_Slam'),
  ('Clean Unilateral com Kettlebell na Palma Aberta', 'Posterior', ARRAY['Antebraço','Glúteos','Costas','Quadríceps','Ombros']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione um kettlebell entre os pés.
Segure a alça com uma mão e erga o kettlebell rapidamente, deixando-o girar para que a bola do kettlebell caia na palma da mão.
Jogue o kettlebell à sua frente e pegue a alça com uma mão.
Abaixe o kettlebell até o chão e repita. Certifique-se de trabalhar os dois braços.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Open_Palm_Kettlebell_Clean'),
  ('Agachamento Unilateral com Kettlebell Acima da Cabeça', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros']::text[], 'Kettlebell', 'Força', 'Avançado', 'Faça o clean e press do kettlebell com um braço. Faça o clean do kettlebell até o ombro, estendendo as pernas e os quadris enquanto puxa o kettlebell em direção ao ombro. Gire o pulso ao fazer isso. Pressione o peso acima da cabeça estendendo o cotovelo. Essa é a posição inicial.
Olhando para frente e com o kettlebell bloqueado acima de você, flexione os joelhos e os quadris e desça o tronco entre as pernas, mantendo a cabeça e o peito erguidos.
Pause por um segundo na posição mais baixa antes de subir, impulsionando pelos calcanhares.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Overhead_Kettlebell_Squats'),
  ('Levantamento Terra Lateral Unilateral', 'Quadríceps', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Fique ao lado de uma barra, próximo ao seu centro. Flexione os joelhos e abaixe o corpo até conseguir alcançar a barra.
Segure a barra como se estivesse pegando uma maleta (palmas voltadas para você, já que a barra está de lado). Você pode precisar de straps se estiver usando um peso significativo. Essa é a posição inicial.
Use as pernas para ajudar a levantar a barra expirando. Os braços devem estender completamente ao trazer a barra para cima até a posição em pé.
Abaixe a barra lentamente enquanto inspira. Dica: Dobre os joelhos ao abaixar o peso para evitar lesões.
Repita pelo número de repetições recomendado.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Side_Deadlift'),
  ('Elevação Lateral Unilateral com Halter', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue um halter e segure-o com uma das mãos. Use a outra mão para se apoiar em algo estável, como um banco inclinado. Incline-se em direção ao braço que está levantando e para longe da mão que segura o banco, para manter o equilíbrio.
Fique com o tronco ereto e o halter ao lado do corpo na extensão do braço, com a palma voltada para você. Essa é a posição inicial.
Mantendo o tronco estático (sem balançar), eleve o halter para o lado com leve flexão no cotovelo e a mão levemente inclinada para frente, como se fosse despejar água em um copo. Continue subindo até o braço ficar paralelo ao chão. Expire ao executar esse movimento e faça uma pausa de um segundo no topo.
Abaixe o halter lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.
Troque os braços e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Arm_Side_Laterals'),
  ('Kickback Unilateral na Polia', 'Glúteos', ARRAY['Posterior']::text[], 'Cabo', 'Força', 'Intermediário', 'Prenda uma tornozeleira de couro em uma polia baixa e fixe-a no tornozelo.
Fique de frente para a pilha de pesos a cerca de 60 cm de distância, segurando a estrutura metálica para suporte.
Com os joelhos e quadris levemente flexionados e o abdômen contraído, contraia os glúteos para "chutar" a perna de trabalho lentamente para trás em um arco semicircular até onde for confortável, expirando. Dica: Na extensão máxima, contraia os glúteos por um segundo para atingir a contração máxima.
Traga lentamente a perna de trabalho de volta para frente, resistindo à tração da polia até a posição inicial.
Repita pelo número de repetições recomendado.
Troque as pernas e repita o movimento para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One-Legged_Cable_Kickback'),
  ('Alongamento Unilateral na Parede', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Em pé, apoie o braço dobrado contra uma parede ou batente de porta.
Incline-se lentamente em direção ao braço até sentir o alongamento no latíssimo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Against_Wall'),
  ('Barra Fixa Supinada Unilateral', 'Costas', ARRAY['Bíceps','Antebraço']::text[], 'Outro', 'Força', 'Avançado', 'Para este exercício, comece enrolando uma toalha em torno da barra de barra fixa.
Segure a barra com a palma voltada para você. Uma mão segurará a barra e a outra segurará a toalha.
Incline o tronco para trás cerca de 30 graus criando uma curvatura na lombar e projetando o peito para frente. Essa é a posição inicial.
Puxe o tronco para cima até que a barra toque a parte superior do peito, retraindo os ombros e puxando os braços para baixo e para trás. Expire ao executar essa parte do movimento. Dica: Concentre-se em contrair os músculos das costas ao atingir a posição máxima. O tronco deve permanecer estático ao se mover pelo espaço e apenas os braços devem se mover. Os antebraços servem apenas para segurar a barra.
Após um segundo na posição contraída, inspire e abaixe lentamente o tronco de volta à posição inicial, com os braços totalmente estendidos e o latíssimo completamente alongado.
Repita esse movimento pelo número de repetições indicado.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Chin-Up'),
  ('Supino Unilateral com Halter', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco reto com um halter em uma das mãos apoiado sobre a coxa.
Com a ajuda da coxa para elevar o halter, posicione-o à frente na largura do ombro. Use a mão que não está levantando para ajudar a posicionar o halter corretamente acima de você.
Ao atingir a largura do ombro, gire o pulso para frente de modo que a palma da mão fique voltada para longe de você. Essa é a posição inicial.
Abaixe o peso lentamente para o lado enquanto inspira. Mantenha o controle total do halter em todos os momentos. Dica: Use a mão que não está levantando para ajudar a equilibrar o halter se necessário. Use-a apenas quando necessário; caso contrário, mantenha-a descansando ao lado.
Ao expirar, empurre o halter para cima com o peitoral. Bloqueie os braços na posição contraída, contraia o peito, segure por um segundo e comece a descer lentamente. Dica: A descida deve levar pelo menos o dobro do tempo da subida.
Repita pelo número de repetições indicado no seu programa de treino.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Dumbbell_Bench_Press'),
  ('Rosca Scott Unilateral com Halter', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter com o braço direito e apoie a parte superior do braço sobre o banco Scott ou banco inclinado. O halter deve ser mantido na altura do ombro. Essa é a posição inicial.
Inspire e abaixe lentamente o halter até o braço estar estendido e o bíceps completamente alongado.
Expire e use o bíceps para rosquear o peso até a contração máxima, com o halter na altura do ombro. Lembre-se de que para garantir a contração completa, o dedo mínimo deve subir mais alto que o polegar.
Contraia o bíceps firmemente por um segundo na posição contraída e repita pelo número de repetições recomendado.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Dumbbell_Preacher_Curl'),
  ('Supino Unilateral no Chão', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Deite-se de costas no chão ou em um colchonete. Mantenha os joelhos dobrados.
Peça a um parceiro para lhe entregar a barra em uma das mãos. Na posição inicial, o braço deve estar quase totalmente estendido, semelhante à posição inicial do supino com barra. No entanto, desta vez a pegada será neutra (palmas voltadas para o tronco).
Mantenha a mão que não está levantando o peso ao lado do corpo.
Inicie o exercício abaixando a barra até o cotovelo tocar o chão. Inspire ao realizar essa fase excêntrica (descida) do exercício.
Em seguida, suba a barra de volta à posição inicial. Expire durante a fase concêntrica (subida) do exercício.
Repita até completar o número de repetições recomendado.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Floor_Press'),
  ('Puxada Unilateral', 'Costas', ARRAY['Bíceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Selecione um peso adequado e ajuste o apoio para joelhos para mantê-lo fixo. Segure o pegador com pegada pronada. Essa é a posição inicial.
Puxe o pegador para baixo, aproximando o cotovelo do lado do corpo enquanto flexiona o cotovelo.
Faça uma pausa na parte inferior do movimento e retorne lentamente o pegador à posição inicial.
Para múltiplas repetições, evite retornar o peso completamente para manter a tensão nos músculos trabalhados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Lat_Pulldown'),
  ('Extensão de Tríceps Unilateral com Halter Pronado', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco segurando um halter com o braço estendido. O braço deve estar perpendicular ao corpo. A palma da mão deve estar voltada para os pés, pois é necessária a pegada pronada para executar este exercício.
Apoie a mão que não está levantando sobre o bíceps para suporte.
Comece a abaixar o halter lentamente enquanto inspira.
Em seguida, suba o halter contraindo o tríceps. Expire durante a fase concêntrica (subida) do exercício.
Repita até completar o número de repetições da série.
Troque os braços e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Pronated_Dumbbell_Triceps_Extension'),
  ('Extensão de Tríceps Unilateral com Halter Supinado', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Deite-se em um banco segurando um halter com o braço estendido. O braço deve estar perpendicular ao corpo. A palma da mão deve estar voltada para o rosto, pois é necessária a pegada supinada para executar este exercício.
Apoie a mão que não está levantando sobre o bíceps para suporte.
Comece a abaixar o halter lentamente enquanto inspira.
Em seguida, suba o halter contraindo o tríceps. Expire durante a fase concêntrica (subida) do exercício.
Repita até completar o número de repetições da série.
Troque os braços e repita o movimento.
Troque os braços novamente e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Arm_Supinated_Dumbbell_Triceps_Extension'),
  ('Meio Gafanhoto', 'Quadríceps', ARRAY['Abdômen','Bíceps','Peito']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite-se de bruços no chão.
Coloque a mão esquerda sob o osso do quadril esquerdo para amortecer o quadril e o púbis.
Dobre o joelho direito para poder segurar o pé com a mão direita.
Eleve o pé no ar e, ao mesmo tempo, levante os ombros do chão. Isso também alonga o flexor do quadril direito, o peito e os ombros. Troque os lados. Se não incomodar as costas, você pode tentar com os dois braços e pernas ao mesmo tempo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Half_Locust'),
  ('Suspensão Unilateral na Barra', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Alongamento', 'Iniciante', 'Segure a barra de barra fixa com uma mão em pegada pronada. Mantenha os pés no chão ou em um step. Deixe a maior parte do peso suspenso por essa mão, mantendo os pés no chão. Segure por 10 a 20 segundos e troque os lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Handed_Hang'),
  ('Joelho ao Peito Unilateral', 'Glúteos', ARRAY['Posterior','Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Comece deitado no chão.
Estenda uma perna reta e puxe o joelho da outra em direção ao peito. Segure abaixo da articulação do joelho para proteger a rótula.
Puxe suavemente esse joelho em direção ao nariz.
Troque os lados. Este alongamento trabalha os glúteos e a lombar da perna dobrada e o flexor do quadril da perna estendida.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Knee_To_Chest'),
  ('Agachamento Unilateral com Barra', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Avançado', 'Comece de pé a cerca de 60 a 90 cm à frente de um banco reto, com as costas voltadas para o banco. Dica: Os pés devem estar na largura dos ombros.
Dobre os joelhos e use uma pegada pronada com as mãos mais abertas que a largura dos ombros para levantar a barra até apoiá-la no peito.
Em seguida, eleve a barra acima da cabeça e apoie-a na base do pescoço. Mova um pé para trás de modo que a ponta do pé fique apoiada no banco. O outro pé deve permanecer fixo à sua frente. Mantenha a cabeça erguida em todos os momentos, pois olhar para baixo pode desequilibrar. Mantenha as costas retas. Dica: Certifique-se de que as costas estejam retas e o peito projetado durante o exercício.
Ao inspirar, abaixe a perna lentamente até a coxa ficar paralela ao chão. Nesse ponto, o joelho deve estar alinhado com os pés. O peito deve estar diretamente acima do meio da coxa.
Empurrando pelo peito e pelo quadril e contraindo os quadríceps, eleve a perna de volta à posição inicial ao expirar.
Repita pelo número de repetições recomendado.
Troque as pernas e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'One_Leg_Barbell_Squat'),
  ('Clean com Kettlebell na Palma Aberta', 'Posterior', ARRAY['Glúteos','Costas','Quadríceps','Ombros']::text[], 'Kettlebell', 'Força', 'Avançado', 'Posicione um kettlebell entre os pés. Faça o clean do kettlebell estendendo as pernas e os quadris enquanto sobe o kettlebell em direção aos ombros.
Solte o kettlebell conforme ele sobe e deixe-o girar para que a bola caia nas palmas das mãos.
Solte o kettlebell à sua frente e agarre a alça com as duas mãos. Abaixe o kettlebell à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Open_Palm_Kettlebell_Clean'),
  ('Otis-Up', 'Abdômen', ARRAY['Peito','Ombros','Tríceps']::text[], 'Outro', 'Força', 'Iniciante', 'Prenda os pés e deite-se no chão. Os joelhos devem estar dobrados. Segure um peso com as duas mãos no peito. Essa é a posição inicial.
Inicie o movimento flexionando os quadris e a coluna para elevar o tronco do chão.
Enquanto sobe, pressione o peso acima da cabeça de modo que fique estendido no topo do movimento.
Retorne o peso ao peito ao reverter o movimento de abdominal, sem ir totalmente ao chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Otis-Up'),
  ('Rosca na Polia Alta Bilateral', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Para começar, ajuste o mesmo peso em cada lado da máquina de polias. Observação: certifique-se de que a quantidade de peso seja igual nos dois lados.
Ajuste a altura das polias em cada lado e verifique se estão posicionadas acima da altura dos ombros.
Fique no meio dos dois lados e use uma pegada supinada (palmas voltadas para o teto) para pegar cada pegador. Os braços devem estar totalmente estendidos e paralelos ao chão, com os pés na largura dos ombros. O corpo deve estar alinhado com os pegadores. Essa é a posição inicial.
Expirando, contraia lentamente o bíceps de cada lado até que os antebraços toquem os bíceps.
Inspirando, retorne os antebraços à posição inicial. Observação: todo o corpo permanece estático durante este exercício, exceto os antebraços.
Repita pelo número de repetições indicado no seu programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Overhead_Cable_Curl'),
  ('Alongamento de Latíssimo com Parceiro', 'Costas', ARRAY['Tríceps']::text[], 'Outro', 'Alongamento', 'Avançado', 'Sente-se ereto no chão com seu parceiro atrás de você. Levante um braço reto para cima e flexione o cotovelo, tentando tocar a mão nas costas. Seu parceiro deve segurar seu tríceps e pulso. Esta é a posição inicial.
Tente puxar o braço para o lado do corpo enquanto seu parceiro impede o movimento.
Após 10–20 segundos, relaxe o braço e permita que o parceiro aumente o alongamento do latíssimo aplicando uma pressão suave no tríceps. Mantenha por 10–20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Overhead_Lat'),
  ('Arremesso Overhead com Bola de Peso', 'Costas', ARRAY[]::text[], 'Bola', 'Cardio', 'Iniciante', 'Segure uma bola medicinal com as duas mãos e fique em pé com os pés na largura dos ombros. Esta é a posição inicial.
Inicie o contra-movimento elevando a bola acima da cabeça e estendendo o corpo completamente.
Reverta o movimento, arremessando a bola contra o chão diretamente à sua frente com o máximo de força possível.
Receba a bola com as duas mãos no quique e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Overhead_Slam'),
  ('Agachamento com Barra Acima da Cabeça', 'Quadríceps', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior','Costas','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Posicione uma barra no chão à sua frente. Os pés devem estar afastados numa distância maior que a largura dos ombros.
Flexione os joelhos e use uma pegada pronada (palmas voltadas para você) para segurar a barra. As mãos devem estar mais abertas que a largura dos ombros antes de levantar. Ao se posicionar, levante a barra até apoiá-la no peito.
Leve a barra por cima e levemente atrás da cabeça, certificando-se de que os braços estejam totalmente estendidos. Mantenha a cabeça erguida o tempo todo e as costas retas. Retraia as escápulas. Esta é a posição inicial.
Lentamente abaixe o peso flexionando os joelhos até as coxas ficarem paralelas ao chão, inspirando. Dica: mantenha as costas retas durante todo o exercício para evitar lesões; os braços devem permanecer estendidos e acima da cabeça o tempo todo.
Empurre o chão com os pés e as pernas para retornar à posição inicial, expirando.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Overhead_Squat'),
  ('Alongamento com Braços Acima da Cabeça', 'Abdômen', ARRAY['Peito','Antebraço','Costas','Tríceps']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Em pé, entrelaça os dedos e abra as palmas em direção ao teto. Mantenha os ombros abaixados enquanto estende os braços para cima.
Para um alongamento completo do tronco, empurre o cóccix para baixo e estabilize o tronco. Alongue os músculos tanto da parte frontal quanto da parte posterior do torso.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Overhead_Stretch'),
  ('Alongamento de Tríceps com Parceiro', 'Tríceps', ARRAY['Costas']::text[], 'Corpo', 'Alongamento', 'Avançado', 'Sente-se ereto no chão com seu parceiro atrás de você. Levante um braço reto para cima e flexione o cotovelo, tentando tocar a mão nas costas. Seu parceiro deve segurar seu cotovelo e pulso. Esta é a posição inicial.
Tente estender o braço para cima enquanto seu parceiro impede o movimento.
Após 10–20 segundos, relaxe o braço e permita que o parceiro aumente o alongamento do tríceps aplicando uma pressão suave no pulso. Mantenha por 10–20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Overhead_Triceps'),
  ('Pallof Press na Polia', 'Abdômen', ARRAY['Peito','Ombros','Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte um handle padrão à torre e, se possível, posicione o cabo na altura dos ombros. Caso contrário, uma polia baixa também funciona.
Fique de lado para o cabo, segure o handle com as duas mãos e afaste-se da torre. Você deve estar aproximadamente à distância de um braço da polia, com tensão no cabo.
Com os pés afastados na largura do quadril e os joelhos levemente flexionados, mantenha o cabo no centro do peito. Esta é a posição inicial.
Empurre o cabo para frente, estendendo os braços completamente. O core deve estar contraído e ativado.
Segure a posição por alguns segundos antes de retornar à posição inicial.
Ao final da série, repita de frente para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pallof_Press'),
  ('Pallof Press com Rotação', 'Abdômen', ARRAY['Peito','Ombros','Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte um handle padrão à torre e posicione o cabo na altura dos ombros.
Fique de lado para o cabo, segure o handle com uma mão e afaste-se da torre. Você deve estar aproximadamente à distância de um braço da polia, com tensão no cabo. Alinhe o braço estendido com o cabo.
Com os pés na largura do quadril, puxe o cabo para o peito e segure o handle com a outra mão. As duas mãos devem estar no handle ao mesmo tempo.
De frente, empurre o cabo para longe do peito. O core deve estar contraído e ativado.
Mantendo o quadril fixo, gire o tronco para longe da polia até completar um quarto de rotação.
Mantenha a postura firme e os braços estendidos. Retorne à posição neutra de forma lenta e controlada, com os braços estendidos à sua frente.
Com a tensão lateral ainda ativando o core, traga as mãos ao peito e imediatamente empurre para a posição totalmente estendida. Isso constitui uma repetição.
Repita até a falha.
Em seguida, reposicione-se e repita a mesma sequência de movimentos pelo lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pallof_Press_With_Rotation'),
  ('Rosca de Punho com Halter — Pegada Pronada sobre o Banco', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione dois halteres em um dos lados de um banco plano.
Ajoelhe-se com os dois joelhos no chão de frente para o banco.
Segure os dois halteres com uma pegada pronada (palmas voltadas para baixo) e apoie os antebraços sobre o banco, deixando os pulsos pendurados na borda.
Enrole o pulso para cima, expirando.
Abaixe lentamente os pulsos de volta à posição inicial, inspirando.
Os antebraços devem permanecer estáticos; apenas os pulsos se movem neste exercício.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench'),
  ('Rosca de Punho com Barra — Pegada Pronada sobre o Banco', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Posicione uma barra em um dos lados de um banco plano.
Ajoelhe-se com os dois joelhos no chão de frente para o banco.
Segure a barra com uma pegada pronada (palmas voltadas para baixo) e apoie os antebraços sobre o banco, deixando os pulsos pendurados na borda.
Enrole o pulso para cima, expirando.
Abaixe lentamente os pulsos de volta à posição inicial, inspirando.
Os antebraços devem permanecer estáticos; apenas os pulsos se movem neste exercício.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Palms-Down_Wrist_Curl_Over_A_Bench'),
  ('Rosca de Punho com Barra — Pegada Supinada sobre o Banco', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Posicione uma barra em um dos lados de um banco plano.
Ajoelhe-se com os dois joelhos no chão de frente para o banco.
Segure a barra com uma pegada supinada (palmas voltadas para cima) e apoie os antebraços sobre o banco, deixando os pulsos pendurados na borda.
Enrole o pulso para cima, expirando.
Abaixe lentamente os pulsos de volta à posição inicial, inspirando.
Os antebraços devem permanecer estáticos; apenas os pulsos se movem neste exercício.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench'),
  ('Rosca de Punho com Halter — Pegada Supinada sobre o Banco', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione dois halteres em um dos lados de um banco plano.
Ajoelhe-se com os dois joelhos no chão de frente para o banco.
Segure os dois halteres com uma pegada supinada (palmas voltadas para cima) e apoie os antebraços sobre o banco, deixando os pulsos pendurados na borda.
Enrole o pulso para cima, expirando.
Abaixe lentamente os pulsos de volta à posição inicial, inspirando. Lembre-se de inspirar nesta fase do exercício.
Os antebraços devem permanecer estáticos; apenas os pulsos se movem neste exercício.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench'),
  ('Mergulho nas Paralelas', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Outro', 'Força', 'Iniciante', 'Fique entre as barras paralelas. Apoie uma mão em cada barra e dê um pequeno impulso para chegar à posição inicial com os braços estendidos.
Flexione os cotovelos, abaixando o corpo até que os braços formem 90 graus. Evite balançar e mantenha boa postura durante a descida.
Reverta o movimento estendendo os cotovelos, empurrando o corpo de volta à posição inicial.
Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Parallel_Bar_Dip'),
  ('Retroversão Pélvica com Ponte', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Deite de costas com os pés no chão e os calcanhares diretamente abaixo dos joelhos.
Eleve apenas o cóccix em direção ao teto para alongar a lombar. (Ainda não levante toda a coluna.) Contraia o abdômen.
Para executar a ponte, eleve toda a coluna exceto o pescoço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pelvic_Tilt_Into_Bridge'),
  ('Auto-Massagem dos Fibulares com Rolo de Espuma', 'Panturrilha', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Deite de lado, apoiando o peso no antebraço e em um rolo de espuma posicionado na parte lateral da perna inferior. A perna de cima pode ficar sobre a de baixo ou cruzada à frente. Esta é a posição inicial.
Eleve o quadril do chão e comece a rolar da parte abaixo do joelho até acima do tornozelo, no lateral da perna, pausando nos pontos de tensão por 10–30 segundos. Repita na outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Peroneals-SMR'),
  ('Alongamento dos Fibulares', 'Panturrilha', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Em posição sentada, envolva um cinto, corda ou faixa em um dos pés. Esta é a posição inicial.
Com a perna estendida e o calcanhar fora do chão, puxe o cinto de modo a inverter o pé, trazendo a parte interna do pé em sua direção. Mantenha por 10–20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Peroneals_Stretch'),
  ('Ponte de Quadril na Bola de Pilates', 'Glúteos', ARRAY['Posterior']::text[], 'Bola', 'Força', 'Iniciante', 'Apoie a parte superior das costas sobre a bola, com o quadril sem suporte. Os dois pés devem estar planos no chão, afastados na largura do quadril ou um pouco mais. Esta é a posição inicial.
Estenda o quadril usando glúteos e isquiotibiais, elevando-o para cima em uma ponte.
Pause no topo do movimento e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Physioball_Hip_Bridge'),
  ('Supino nos Pinos (Pin Press)', 'Tríceps', ARRAY['Peito','Antebraço','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'O Pin Press elimina a fase excêntrica do supino, desenvolvendo a força de saída. Também permite treinar a amplitude de movimento desejada.
Monte o banco no rack. Ajuste os pinos no ponto desejado dentro da sua amplitude de movimento, seja apenas na extensão ou a um centímetro do peito. Posicione a barra sobre os pinos e prepare para o levantamento.
Deite no banco com a barra diretamente acima do ponto de contato do seu supino normal. Posicione os pés abaixo de você e arquee as costas. Use a barra para apoiar o peso, levante os ombros do banco e retraia-os, comprimindo as escápulas. Use os pés para empurrar as trapézios contra o banco. Mantenha essa posição tensa durante todo o movimento.
Use uma pegada padrão de supino ou na largura dos ombros para focar no tríceps. A barra, o pulso e o cotovelo devem permanecer alinhados o tempo todo. Concentre-se em comprimir a barra e tentar puxá-la para os lados.
Empurre a barra para cima com o máximo de força possível. Os cotovelos devem permanecer fechados até a extensão completa.
Retorne a barra aos pinos, pausando antes de iniciar a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pin_Presses'),
  ('Auto-Massagem do Piriforme com Rolo de Espuma', 'Glúteos', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Sente-se com os glúteos sobre o rolo de espuma. Flexione os joelhos e cruze uma perna de forma que o tornozelo fique sobre o joelho oposto. Esta é a posição inicial.
Transfira o peso para o lado da perna cruzada, rolando sobre os glúteos até sentir tensão no glúteo superior. Você pode auxiliar o alongamento puxando o joelho dobrado em direção ao peito com uma das mãos. Mantenha essa posição por 10–30 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Piriformis-SMR'),
  ('Prancha', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite de bruços no chão, apoiando o peso sobre as pontas dos pés e os antebraços. Os braços devem estar flexionados diretamente abaixo dos ombros.
Mantenha o corpo reto o tempo todo e segure a posição pelo maior tempo possível. Para aumentar a dificuldade, eleve um braço ou uma perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Plank'),
  ('Pinça com Anilha', 'Antebraço', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Pegue duas anilhas de borda larga e coloque-as juntas com as faces lisas voltadas para fora.
Use os dedos para segurar a parte externa da anilha e o polegar para segurar o lado oposto, mantendo as duas anilhas presas. Esta é a posição inicial.
Aperte as anilhas com os dedos e o polegar. Segure essa posição pelo máximo de tempo possível.
Repita pelo número de séries recomendado no seu programa.
Troque de braço e repita os movimentos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Plate_Pinch'),
  ('Rotação com Anilha', 'Abdômen', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Deite no chão ou em um tapete de exercício com as pernas totalmente estendidas e o tronco ereto. Segure a anilha pelas laterais com as duas mãos à frente do abdômen, com os braços levemente flexionados.
Cruze as pernas próximo aos tornozelos e eleve-as do chão. Os joelhos também devem estar levemente flexionados. Dica: incline levemente o tronco para trás para manter o equilíbrio durante o exercício. Esta é a posição inicial.
Leve a anilha para o lado esquerdo e toque o chão com ela, expirando durante o movimento.
Retorne à posição inicial, inspirando, e repita o movimento para o lado direito. Dica: use um movimento lento e controlado o tempo todo. Movimentos bruscos podem lesionar a lombar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Plate_Twist'),
  ('Deslizamento de Isquiotibiais no Chão', 'Posterior', ARRAY['Glúteos']::text[], 'Outro', 'Força', 'Iniciante', 'Este exercício requer piso de madeira ou superfície similar. Deite de costas com as pernas estendidas. Coloque uma toalha de academia ou um peso leve sob o calcanhar. Esta é a posição inicial.
Inicie o movimento flexionando o joelho, mantendo a outra perna estendida.
Continue trazendo o calcanhar em sua direção, deslizando-o pelo chão.
Com a flexão máxima do joelho, reverta o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Platform_Hamstring_Slides'),
  ('Agachamento Plié com Halter', 'Quadríceps', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter pela extremidade inferior com as duas mãos e fique em pé. Afaste as pernas além da largura dos ombros com os joelhos levemente flexionados.
As pontas dos pés devem estar voltadas para fora. Dica: os braços devem permanecer estáticos durante o exercício. Esta é a posição inicial.
Flexione lentamente os joelhos e desça até as coxas ficarem paralelas ao chão, inspirando durante a fase excêntrica.
Empurre o chão principalmente com os calcanhares para retornar à posição inicial, expirando.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Plie_Dumbbell_Squat'),
  ('Flexão Pliométrica com Kettlebell', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Kettlebell', 'Força', 'Avançado', 'Posicione um kettlebell no chão. Coloque-se na posição de flexão, apoiado nas pontas dos pés, com uma mão no chão e a outra segurando o kettlebell, com os cotovelos estendidos. Esta é a posição inicial.
Abaixe-se o máximo possível, mantendo as costas retas.
Reverta o movimento de forma rápida e explosiva, empurrando o corpo para o outro lado do kettlebell e trocando as mãos ao mesmo tempo. Continue o movimento descendo e repetindo de um lado para o outro.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Plyo_Kettlebell_Pushups'),
  ('Flexão Pliométrica', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Posicione-se de bruços no chão, apoiando o peso nas mãos e nas pontas dos pés.
Os braços devem estar totalmente estendidos com as mãos na largura aproximada dos ombros. Mantenha o corpo reto durante todo o movimento. Esta é a posição inicial.
Desça flexionando os cotovelos, baixando o peito em direção ao chão.
No ponto mais baixo, reverta o movimento empurrando o corpo para cima pela extensão dos cotovelos o mais rápido possível. Tente impulsionar o tronco até as mãos saírem do chão.
Retorne à posição inicial e repita o exercício.
Para aumentar a dificuldade, adicione uma palma no movimento enquanto estiver no ar.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Plyo_Push-up'),
  ('Alongamento do Tibial Posterior', 'Panturrilha', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Em posição sentada, envolva um cinto, corda ou faixa em um dos pés. Esta é a posição inicial.
Com a perna estendida e o calcanhar fora do chão, puxe o cinto de modo a everter o pé, trazendo a parte externa do pé em sua direção. Mantenha por 10–20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Posterior_Tibialis_Stretch'),
  ('Power Clean', 'Posterior', ARRAY['Panturrilha','Antebraço','Glúteos','Costas','Quadríceps','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Fique em pé com os pés levemente mais afastados que a largura dos ombros e as pontas dos pés levemente viradas para fora.
Agache e segure a barra com uma pegada fechada e pronada. As mãos devem estar levemente mais abertas que a largura dos ombros, por fora dos joelhos, com os cotovelos totalmente estendidos.
Posicione a barra a cerca de 2,5 cm da frente das canelas, sobre a base dos pés.
As costas devem estar retas ou levemente arqueadas, o peito erguido e as escápulas retraídas.
Mantenha a cabeça em posição neutra (alinhada com a coluna, sem inclinação ou rotação) com os olhos voltados para a frente. Inspire nesta fase.
Levante a barra do chão estendendo forçosamente o quadril e os joelhos, expirando. Dica: o tronco superior deve manter o mesmo ângulo. Não se curve na cintura ainda e não deixe o quadril subir antes dos ombros (isso empurraria os glúteos para cima e sobrecarregaria os isquiotibiais).
Mantenha os cotovelos totalmente estendidos, a cabeça em posição neutra e os ombros sobre a barra.
À medida que a barra sobe, mantenha-a o mais próximo possível das canelas.
Quando a barra passar os joelhos, projete o quadril para frente e flexione levemente os joelhos para não travá-los. Dica: neste ponto, as coxas devem estar encostadas na barra.
Mantenha as costas retas ou levemente arqueadas, os cotovelos totalmente estendidos e a cabeça neutra. Dica: segure a respiração até a próxima fase.
Inspire e então estenda forçosa e rapidamente o quadril, os joelhos e os tornozelos, ficando na ponta dos pés.
Mantenha a barra o mais próximo possível do corpo. Dica: as costas devem estar retas, os cotovelos apontados para os lados e a cabeça em posição neutra. Mantenha os ombros sobre a barra e os braços estendidos o máximo possível.
Quando os membros inferiores estiverem totalmente estendidos, encolha os ombros para cima rapidamente sem flexionar os cotovelos ainda. Expire durante esta parte do movimento.
Quando os ombros atingirem a máxima elevação, flexione os cotovelos para começar a puxar o corpo sob a barra.
Continue puxando os braços o mais alto e por mais tempo possível. Dica: devido à natureza explosiva desta fase, o tronco estará ereto ou com as costas arqueadas, a cabeça levemente inclinada para trás e os pés podem perder contato com o chão.
Após a extensão total do corpo inferior e a barra atingir o pico, puxe o corpo sob a barra e gire os braços ao redor e por baixo dela.
Simultaneamente, flexione o quadril e os joelhos em um quarto de agachamento.
Com os braços sob a barra, inspire e eleve os cotovelos para posicionar os braços paralelos ao chão. Encaixe a barra nos ombros frontais e na musculatura anterior dos ombros.
Receba a barra com o tronco ereto e firme, cabeça neutra e pés planos no chão. Expire durante este movimento.
Levante-se estendendo o quadril e os joelhos até a posição totalmente ereta.
Abaixe a barra reduzindo gradualmente a tensão muscular dos braços para uma descida controlada até as coxas. Inspire durante este movimento.
Simultaneamente, flexione o quadril e os joelhos para amortecer o impacto da barra nas coxas.
Agache com os cotovelos totalmente estendidos até a barra tocar o chão.
Reinicie na fase 1 e repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Clean'),
  ('Power Clean do Bloco', 'Posterior', ARRAY['Quadríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Com a barra sobre blocos na altura desejada, adote uma pegada levemente fora das pernas. Abaixe o quadril com o peso sobre os calcanhares, costas retas, cabeça voltada para frente, peito erguido e ombros levemente à frente da barra. Esta é a posição inicial.
Inicie o primeiro puxe empurrando com os calcanhares e estendendo os joelhos. O ângulo das costas deve permanecer o mesmo e os braços devem ficar estendidos. Quando a barra se aproximar da metade da coxa, comece a estender o quadril.
Em um movimento de impulso, acelere estendendo o quadril, os joelhos e os tornozelos, usando a velocidade para mover a barra para cima. Não é necessário puxar ativamente com os braços para acelerar o peso. Ao final do segundo puxe, o corpo deve estar totalmente estendido, levemente inclinado para trás, com os braços ainda estendidos.
Ao atingir a extensão total, transite para o terceiro puxe encolhendo os ombros agressivamente e flexionando os braços com os cotovelos para cima e para fora. No pico da extensão, puxe o corpo sob a barra o suficiente para encaixá-la nos ombros, girando os cotovelos por baixo da barra. A barra deve ficar apoiada nos ombros protraídos, tocando levemente a garganta com as mãos relaxadas.
Recupere imediatamente empurrando com os calcanhares, mantendo o tronco ereto e os cotovelos elevados. Continue até chegar à posição ereta e finalize a repetição devolvendo o peso aos blocos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Clean_from_Blocks'),
  ('Power Jerk', 'Quadríceps', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Em pé com a barra encaixada na frente dos ombros, inicie com o mergulho. Com os pés diretamente abaixo do quadril, flexione os joelhos sem mover o quadril para trás. Desça apenas levemente e reverta a direção com o máximo de força possível.
Empurre com os calcanhares gerando o máximo de velocidade e força possível. Certifique-se de mover a cabeça para o lado conforme a barra sai dos ombros.
No momento em que os pés saem do chão, eles devem ser posicionados na posição de recepção o mais rápido possível. No breve instante em que os pés não estão ativamente empurrando a plataforma, o esforço do atleta em empurrar a barra para cima irá puxá-lo para baixo. Os pés devem se mover para uma posição levemente mais afastada, com os joelhos parcialmente flexionados.
Receba a barra com os braços estendidos acima da cabeça.
Retorne à posição ereta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Jerk'),
  ('Elevação Lateral Parcial com Halter', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto e um halter em cada mão ao longo do corpo. Os cotovelos devem estar próximos ao tronco.
As palmas devem estar voltadas para o tronco. Os pés devem estar afastados na largura dos ombros. Esta é a posição inicial.
Mantendo os braços estendidos e o tronco estático, eleve os pesos para os lados até a altura dos ombros, expirando.
Contraia por um segundo e comece a baixar os pesos à posição inicial, inspirando. Dica: mantenha as palmas voltadas para baixo com o dedo mínimo levemente mais alto durante a elevação e abaixamento, pois isso concentra o esforço nos ombros.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Partials'),
  ('Power Snatch', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas','Quadríceps','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Comece com a barra carregada no chão. A barra deve estar próxima ou encostada nas canelas, com uma pegada ampla. Os pés devem estar diretamente abaixo do quadril, com as pontas voltadas para fora conforme necessário. Abaixe o quadril, com o peito erguido e a cabeça voltada para frente. Os ombros devem estar levemente à frente da barra. Esta será a posição inicial.
Inicie o primeiro puxe empurrando com a parte frontal dos calcanhares, elevando a barra do chão. O ângulo das costas deve permanecer o mesmo até a barra passar os joelhos.
Transite para o segundo puxe estendendo o quadril, os joelhos e os tornozelos, impulsionando a barra para cima o mais rápido possível. A barra deve estar próxima ao corpo. No pico da extensão, encolha os ombros e permita que os cotovelos se flexionem para os lados.
Ao mover os pés para a posição de recepção, levemente mais afastada, puxe o corpo sob a barra enquanto a eleva acima da cabeça. A barra deve ser recebida em um agachamento parcial. Continue elevando a barra até a posição acima da cabeça com os braços totalmente estendidos.
Retorne à posição ereta com o peso acima da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Snatch'),
  ('Power Snatch do Bloco', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Costas','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra carregada sobre blocos ou suportes na altura desejada. Use uma pegada ampla. Os pés devem estar diretamente abaixo do quadril, com as pontas voltadas para fora conforme necessário. Abaixe o quadril, com o peito erguido e a cabeça voltada para frente. Os ombros devem estar levemente à frente da barra, com os cotovelos apontados para fora. Esta será a posição inicial.
Inicie o primeiro puxe empurrando com a parte frontal dos calcanhares, elevando a barra dos blocos.
Transite para o segundo puxe estendendo o quadril, os joelhos e os tornozelos, impulsionando a barra para cima o mais rápido possível. A barra deve estar próxima ao corpo. No pico da extensão, encolha os ombros e permita que os cotovelos se flexionem para os lados.
Ao mover os pés para a posição de recepção, puxe-se com força para baixo da barra enquanto a eleva acima da cabeça. Os pés devem se mover para levemente fora do quadril, virados para fora conforme necessário. Receba a barra acima de um agachamento completo com os braços totalmente estendidos acima da cabeça.
Mantendo a barra alinhada sobre a parte frontal dos calcanhares, com a cabeça e o peito erguidos, empurre com os calcanhares até chegar à posição ereta. Devolva cuidadosamente o peso aos blocos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Snatch_from_Blocks'),
  ('Escada de Potência (Power Stairs)', 'Posterior', ARRAY['Quadríceps','Panturrilha','Glúteos','Costas','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Nas power stairs, os implementos são movidos escada acima. Para fins de treino, este exercício pode ser feito com um pneu ou caixa.
Segure o implemento com as duas mãos. Abra bem os pés, com a cabeça e o peito erguidos. Empurre o chão com os calcanhares, estendendo os joelhos e o quadril para elevar o peso do chão.
Ao inclinar o tronco para trás, tente balançar o peso para os degraus, que geralmente têm cerca de 40–45 cm de altura. Você pode usar as pernas para ajudar a empurrar o peso para o degrau.
Repita por 3–5 repetições e continue com um peso mais pesado, movendo-se o mais rápido possível.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Power_Stairs'),
  ('Rosca Scott com Barra W', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Para este exercício, você precisará de um banco Scott e uma Barra W. Segure a Barra W na pegada interna mais fechada (de preferência peça a alguém para passar a barra ou retire-a do suporte frontal do banco Scott). As palmas devem estar voltadas para frente e levemente inclinadas para dentro devido ao formato da barra.
Com a parte superior dos braços apoiada no suporte do banco Scott e o peito encostado nele, segure a Barra W na altura dos ombros. Esta é a posição inicial.
Inspirando, abaixe lentamente a barra até o braço estar estendido e o bíceps totalmente alongado.
Expirando, use os bíceps para realizar a rosca até os bíceps estarem totalmente contraídos e a barra na altura dos ombros. Contraia os bíceps com força e segure por um segundo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Preacher_Curl'),
  ('Rosca Martelo no Banco Scott com Halter', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Apoie a parte superior dos dois braços no banco Scott segurando um halter em cada mão com as palmas voltadas uma para a outra (pegada neutra).
Inspirando, abaixe lentamente os halteres até o braço estar estendido e o bíceps totalmente alongado.
Expirando, use os bíceps para realizar a rosca até os bíceps estarem totalmente contraídos e os halteres na altura dos ombros.
Contraia os bíceps com força por um segundo na posição contraída e repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Preacher_Hammer_Dumbbell_Curl'),
  ('Abdominal com Desenvolvimento', 'Abdômen', ARRAY['Peito','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Deite em um banco com uma barra apoiada no peito. Posicione as pernas presas na extensão do banco abdominal. Esta é a posição inicial.
Inspirando, contraia o abdômen e os glúteos. Simultaneamente, enrole o tronco como em um abdominal e empurre a barra para a posição acima da cabeça, expirando. Dica: use os braços para empurrar a barra enquanto mantém o foco nos músculos abdominais.
Abaixe o tronco de volta à posição inicial trazendo a barra de volta ao peito. Inspire durante a descida do corpo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Press_Sit-Up'),
  ('Flexão de Isquiotibiais Manual (Decúbito Ventral)', 'Posterior', ARRAY[]::text[], 'Nenhum', 'Força', 'Iniciante', 'Este exercício requer um parceiro. Deite de bruços com as pernas estendidas. Seu assistente deve apoiar a mão no seu calcanhar.
Flexione o joelho para enrolar a perna para cima. Seu parceiro deve oferecer resistência, começando leve e aumentando a pressão conforme o movimento é concluído. Comunique-se com o parceiro para monitorar o nível de resistência adequado.
Pause no topo, retornando a perna à posição inicial enquanto seu parceiro oferece resistência na direção contrária.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Prone_Manual_Hamstring'),
  ('Sprint com Trenó (Prowler)', 'Posterior', ARRAY['Panturrilha','Peito','Glúteos','Quadríceps','Ombros']::text[], 'Outro', 'Cardio', 'Iniciante', 'Posicione o trenó em uma superfície adequada, carregado com um peso compatível. O trenó deve oferecer resistência suficiente para exigir esforço, mas não tão pesado que o deixe significativamente mais lento.
Você pode usar as alças verticais ou as alças baixas neste exercício. Coloque as mãos nas alças com os braços estendidos, inclinando o corpo contra o implemento.
Com boa postura, empurre o chão com passos alternados e curtos. Mova-se o mais rápido possível por uma distância curta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Prowler_Sprint'),
  ('Pull Through na Polia Baixa', 'Glúteos', ARRAY['Posterior','Costas']::text[], 'Cabo', 'Força', 'Iniciante', 'Fique em pé alguns passos à frente de uma polia baixa com uma corda ou handle acoplado. Fique de costas para a máquina, com as pernas afastadas e o cabo passando entre elas.
Inicie o movimento alcançando entre as pernas o máximo possível, com a dobradiça no quadril. Mantenha os joelhos levemente flexionados. Com os braços estendidos, estenda o quadril para ficar completamente ereto. Evite puxar com os ombros; todo o movimento deve originar-se no quadril.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pull_Through'),
  ('Barra Fixa', 'Costas', ARRAY['Bíceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Segure a barra fixa com as palmas voltadas para frente na pegada indicada. Sobre as pegadas: para pegada aberta, as mãos devem estar mais afastadas que a largura dos ombros; para pegada média, na largura dos ombros; para pegada fechada, mais próximas que a largura dos ombros.
Com os dois braços estendidos à frente segurando a barra na pegada escolhida, incline o tronco para trás cerca de 30 graus, criando uma curvatura na lombar e projetando o peito para fora. Esta é a posição inicial.
Puxe o tronco para cima até a barra tocar a parte superior do peito, retraindo os ombros e puxando os braços para baixo e para trás. Expire durante esta fase do movimento. Dica: concentre-se em comprimir os músculos das costas ao atingir a posição de contração máxima. O tronco superior deve permanecer estático no espaço; apenas os braços devem se mover. Os antebraços não devem fazer outro trabalho além de segurar a barra.
Após um segundo na posição contraída, inspire e abaixe lentamente o tronco à posição inicial com os braços totalmente estendidos e o latíssimo completamente alongado.
Repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pullups'),
  ('Flexão Aberta', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Com as mãos bem afastadas, apoie o corpo nas pontas dos pés e nas mãos na posição de prancha. Os cotovelos devem estar estendidos e o corpo alinhado. Não deixe o quadril cair. Essa é a posição inicial.
Para começar, flexione os cotovelos, descendo o peito em direção ao chão enquanto inspira.
Usando os músculos peitorais, empurre o tronco de volta à posição inicial estendendo os cotovelos. Expire ao realizar este movimento.
Após uma pausa na posição contraída, repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push-Up_Wide'),
  ('Flexão Fechada (Posição de Tríceps)', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Corpo', 'Força', 'Intermediário', 'Deite-se de bruços no chão e posicione as mãos mais próximas do que a largura dos ombros. Mantenha o tronco elevado à extensão dos braços.
Desça até que o peito quase toque o chão enquanto inspira.
Usando o tríceps e parte dos peitorais, empurre o tronco de volta à posição inicial e contraia o peitoral. Expire ao realizar este movimento.
Após uma breve pausa na posição contraída, repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push-Ups_-_Close_Triceps_Position'),
  ('Flexão com Pés Elevados', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de bruços no chão e posicione as mãos a aproximadamente 90 cm de distância uma da outra, mantendo o tronco elevado à extensão dos braços.
Apoie os dedos dos pés sobre um banco plano. Isso elevará seu corpo. Observação: quanto maior a altura do banco, maior a resistência do exercício.
Desça até que o peito quase toque o chão enquanto inspira.
Usando os músculos peitorais, empurre o tronco de volta à posição inicial e contraia o peitoral. Expire ao realizar este movimento.
Após uma breve pausa na posição contraída, repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push-Ups_With_Feet_Elevated'),
  ('Flexão com Pés na Bola de Exercício', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Bola', 'Força', 'Intermediário', 'Deite-se de bruços no chão e posicione as mãos a aproximadamente 90 cm de distância uma da outra, mantendo o tronco elevado à extensão dos braços.
Apoie os dedos dos pés sobre uma bola de exercício. Isso elevará seu corpo.
Desça até que o peito quase toque o chão enquanto inspira.
Usando os músculos peitorais, empurre o tronco de volta à posição inicial e contraia o peitoral. Expire ao realizar este movimento.
Após uma breve pausa na posição contraída, repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push-Ups_With_Feet_On_An_Exercise_Ball'),
  ('Push Press', 'Ombros', ARRAY['Quadríceps','Tríceps']::text[], 'Barra', 'Força', 'Avançado', '', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push_Press'),
  ('Push Press por Trás da Nuca', 'Ombros', ARRAY['Panturrilha','Quadríceps','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Em pé com a barra apoiada na parte de trás dos ombros, inicie com o agachamento de impulso. Com os pés diretamente sob os quadris, flexione os joelhos sem mover os quadris para trás. Desça apenas levemente e reverta o movimento com a maior força possível. Empurre pelos calcanhares, gerando o máximo de velocidade e força para mover a barra em trajetória vertical.
Usando o impulso gerado, finalize o movimento pressionando a barra acima da cabeça até a extensão total dos braços.
Retorne à posição inicial usando as pernas para absorver o impacto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push_Press_-_Behind_the_Neck'),
  ('Flexão com Prancha Lateral', 'Peito', ARRAY['Abdômen','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Assuma a posição de flexão nas pontas dos pés com as mãos levemente afastadas da largura dos ombros.
Execute uma flexão permitindo que os cotovelos se dobrem. Ao descer, mantenha o corpo alinhado.
Faça uma flexão e, ao subir, transfira o peso para o lado esquerdo do corpo, gire para o lado e eleve o braço direito em direção ao teto na posição de prancha lateral.
Baixe o braço de volta ao chão para outra flexão e, em seguida, gire para o outro lado.
Repita a sequência alternando os lados por 10 repetições ou mais.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Push_Up_to_Side_Plank'),
  ('Flexão de Braço', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de bruços no chão e posicione as mãos a aproximadamente 90 cm de distância uma da outra, mantendo o tronco elevado à extensão dos braços.
Em seguida, desça até que o peito quase toque o chão enquanto inspira.
Expire e empurre o tronco de volta à posição inicial contraindo o peitoral.
Após uma breve pausa no topo, repita o movimento pelo número de repetições necessário.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pushups'),
  ('Flexão de Braço (Pegada Fechada e Aberta)', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se de bruços no chão com o corpo alinhado, dedos dos pés apoiados e mãos mais afastadas do que a largura dos ombros para a pegada aberta, ou mais próximas para a pegada fechada. Mantenha o tronco elevado à extensão dos braços.
Desça até que o peito quase toque o chão enquanto inspira.
Usando os músculos peitorais, empurre o tronco de volta à posição inicial e contraia o peitoral. Expire ao realizar este movimento.
Após uma breve pausa na posição contraída, repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pushups_Close_and_Wide_Hand_Positions'),
  ('Pirâmide na Bola', 'Costas', ARRAY['Ombros']::text[], 'Bola', 'Alongamento', 'Iniciante', 'Comece rolando o tronco para frente sobre a bola de modo que os quadris fiquem apoiados no topo da bola e sejam o ponto mais alto do corpo.
Apoie mãos e pés no chão. Os braços e as pernas podem ficar levemente flexionados ou esticados, dependendo do tamanho da bola, da sua flexibilidade e do comprimento dos seus membros. Isso também ajuda a desenvolver a força de estabilização no tronco e nos ombros.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Pyramid'),
  ('Alongamento de Quadríceps', 'Quadríceps', ARRAY[]::text[], 'Outro', 'Alongamento', 'Intermediário', 'Deite de lado. Passe uma faixa, corda ou elástico em torno do pé de cima. Flexione o joelho e estenda o quadril, tentando encostar o pé no glúteo, segurando a faixa com as mãos. Essa é a posição inicial.
Com a faixa passada sobre o ombro ou acima da cabeça, puxe suavemente para aumentar o alongamento do quadríceps. Segure por 10 a 20 segundos e, em seguida, troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Quad_Stretch'),
  ('Liberação Miofascial de Quadríceps (Rolo)', 'Quadríceps', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Deite de bruços no chão com o peso apoiado nas mãos ou antebraços. Posicione o rolo de espuma sob uma das pernas, na região do quadríceps, mantendo o pé fora do chão. Relaxe ao máximo a musculatura da perna. Essa é a posição inicial.
Transfira o maior peso possível para a perna a ser trabalhada e deslize o rolo da parte acima do joelho até abaixo do quadril, mantendo os pontos de tensão por 10 a 30 segundos. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Quadriceps-SMR'),
  ('Salto Rápido na Caixa', 'Quadríceps', ARRAY['Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Você precisará de uma caixa para este exercício.
Comece de frente para a caixa, a 30–60 cm de distância da borda.
Usando o impulso do quadril, salte sobre a caixa pousando com as duas pernas. Certifique-se de pousar com os joelhos semiflexionados e os pés planos.
Imediatamente após pousar, estenda todo o corpo e balance os braços acima da cabeça para explodir da caixa. Use as pernas para absorver o impacto do pouso.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Quick_Leap'),
  ('Entrega da Barra ao Rack (Exercício Técnico)', 'Ombros', ARRAY['Antebraço','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício treina a entrega da barra à posição de rack nos ombros. Comece segurando a barra na posição de espantalho, com os braços paralelos ao chão e os antebraços pendurados para baixo. Use a pegada em gancho, com os dedos envoltos sobre os polegares.
Comece rotacionando os cotovelos em torno da barra, entregando-a aos ombros. À medida que os cotovelos avançam, relaxe a pegada. Os ombros devem ser protraídos, formando uma prateleira para a barra, que deve tocar levemente a garganta.
É fundamental que a barra permaneça próxima ao corpo o tempo todo, pois com carga maior qualquer distância resultará em uma colisão indesejada. À medida que o movimento se torna mais fluido, a velocidade e a carga podem ser aumentadas antes de progredir.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rack_Delivery'),
  ('Levantamento Terra Parcial com Elásticos', 'Costas', ARRAY['Antebraço','Glúteos','Posterior','Quadríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione-se no power rack com a barra nos pinos na altura desejada: logo abaixo dos joelhos, logo acima ou na meia coxa. Prenda os elásticos na base do rack ou fixe-os com halteres. Prenda a outra extremidade na barra. Pode ser necessário dobrar os elásticos para gerar tensão adequada.
Posicione-se junto à barra na posição correta de levantamento terra. Os pés devem estar sob os quadris, a pegada na largura dos ombros, a lombar arqueada e os quadris para trás para ativar os isquiotibiais. Como a carga costuma ser pesada, você pode usar pegada mista, pegada em gancho ou straps para auxiliar na sustentação.
Com a cabeça olhando para frente, estenda quadris e joelhos, puxando a barra para cima e para trás até o lockout. Certifique-se de retrair os ombros ao concluir o movimento. Retorne a barra aos pinos e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rack_Pull_with_Bands'),
  ('Levantamento Terra Parcial (Rack Pull)', 'Costas', ARRAY['Antebraço','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione-se no power rack com a barra nos pinos na altura desejada: logo abaixo dos joelhos, logo acima ou na meia coxa. Posicione-se junto à barra na posição correta de levantamento terra. Os pés devem estar sob os quadris, a pegada na largura dos ombros, a lombar arqueada e os quadris para trás para ativar os isquiotibiais. Como a carga costuma ser pesada, você pode usar pegada mista, pegada em gancho ou straps para auxiliar na sustentação.
Com a cabeça olhando para frente, estenda quadris e joelhos, puxando a barra para cima e para trás até o lockout. Certifique-se de retrair os ombros ao concluir o movimento.
Retorne a barra aos pinos e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rack_Pulls'),
  ('Elevação de Perna Posterior', 'Quadríceps', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Posicione-se de quatro apoios sobre um colchonete. A cabeça deve estar olhando para frente e a flexão dos joelhos deve criar um ângulo de 90 graus entre os isquiotibiais e as panturrilhas. Essa é a posição inicial.
Estenda uma perna para cima e para trás, estendendo tanto o joelho quanto o quadril. Repita 5 a 10 vezes e, em seguida, troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rear_Leg_Raises'),
  ('Bicicleta Reclinada', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Iniciante', 'Para começar, sente-se na bicicleta e ajuste o banco à sua altura.
Selecione a opção desejada no painel. Pode ser necessário começar a pedalar para ligá-la. Você pode usar o modo manual ou selecionar um programa. Normalmente, é possível inserir idade e peso para estimar as calorias gastas durante o exercício. O nível de resistência pode ser alterado ao longo do treino. Os apoios das mãos podem ser usados para monitorar a frequência cardíaca e ajudá-lo a manter uma intensidade adequada.
As bicicletas reclinadas oferecem praticidade, benefícios cardiovasculares e menor impacto do que outras atividades. Uma pessoa de 68 kg queima aproximadamente 230 calorias pedalando em ritmo moderado por 30 minutos, em comparação com 450 calorias ou mais correndo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Recumbent_Bike'),
  ('Passe de Retorno com Medicine Ball', 'Ombros', ARRAY['Peito','Tríceps']::text[], 'Bola', 'Cardio', 'Iniciante', 'Você precisará de um parceiro para este exercício.
Comece na postura atlética de 2 ou 3 pontos de apoio.
Ao sinal, mova-se para receber o passe do seu parceiro.
Pegue a medicine ball com as duas mãos e devolva imediatamente ao parceiro.
Você pode modificar este exercício correndo diferentes rotas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Return_Push_from_Stance'),
  ('Supino com Elástico Invertido', 'Tríceps', ARRAY['Peito','Antebraço','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione um banco dentro de um power rack com a barra na altura correta. Prenda os elásticos nos pinos de elástico ou no topo do rack. Certifique-se de que você ficará posicionado corretamente sob os elásticos. Prenda a outra extremidade na barra.
Deite no banco, recolha os pés sob você e arqueie as costas. Usando a barra como apoio para o peso do corpo, eleve os ombros do banco e retraia-os, apertando as escápulas. Use os pés para empurrar os trapézios contra o banco. Mantenha essa posição tensa durante todo o movimento. A pegada deve cobrir o anel da barra, independentemente da largura escolhida.
Retire a barra do rack sem protrair os ombros. Foque em apertar a barra e tentar puxá-la para os lados. Desça a barra até a parte inferior do peitoral ou a região superior do abdômen. Barra, punho e cotovelo devem permanecer alinhados o tempo todo.
Faça uma pausa quando a barra tocar o tronco e, em seguida, empurre a barra com a máxima força possível. Os cotovelos devem permanecer recolhidos até o lockout.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Band_Bench_Press'),
  ('Agachamento na Caixa com Elástico Invertido', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Antebraço','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Comece no power rack com uma caixa na altura adequada posicionada atrás de você. Prenda os elásticos nos pinos de elástico ou no topo do rack, certificando-se de que ficarão diretamente acima da barra durante o agachamento. Prenda a outra extremidade na barra.
Passe sob a barra e apoie-a na parte de trás dos ombros. Retraia as escápulas e gire os cotovelos para frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando um arco firme na lombar e recue até a posição. Posicione os pés mais afastados para maior ênfase nas costas, glúteos, adutores e isquiotibiais, ou mais próximos para maior desenvolvimento de quadríceps. Mantenha a cabeça olhando para frente.
Com costas, ombros e core tensos, empurre os joelhos para fora e abra o quadril ao iniciar a descida. Sente-se para trás com os quadris até assentar na caixa. Idealmente, as canelas devem estar perpendiculares ao chão. Faça uma pausa ao atingir a caixa e relaxe os flexores do quadril. Nunca salte sobre a caixa.
Mantendo o peso nos calcanhares e empurrando pés e joelhos para fora, impulsione-se para cima saindo da caixa liderando o movimento com a cabeça. Continue subindo, mantendo a tensão de cabeça a pé. Tenha cuidado ao devolver a barra ao rack.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Band_Box_Squat'),
  ('Levantamento Terra com Elástico Invertido', 'Costas', ARRAY['Glúteos','Quadríceps','Panturrilha','Posterior']::text[], 'Barra', 'Força', 'Avançado', 'Posicione a barra no power rack. Prenda os elásticos no topo do rack usando pinos de elástico ou a própria estrutura. Prenda a outra extremidade na barra.
Aproxime-se da barra de forma que ela fique centralizada sobre os pés. Os pés devem estar afastados na largura do quadril. Incline-se pelo quadril para segurar a barra na largura dos ombros, permitindo que as escápulas se protraiam. Normalmente, use pegada pronada ou pegada mista em séries mais pesadas.
Com os pés e a pegada posicionados, inspire profundamente, abaixe os quadris e flexione os joelhos até que as canelas toquem a barra. Olhe para frente, mantenha o peito erguido e a lombar arqueada, e comece a empurrar pelos calcanhares para mover a carga para cima.
Após a barra passar os joelhos, puxe-a com força para trás, retraindo as escápulas enquanto impulsiona os quadris em direção à barra.
Abaixe a barra flexionando os quadris e guiando-a até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Band_Deadlift'),
  ('Agachamento de Força com Elástico Invertido', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Comece no power rack com os pinos e a barra na altura adequada. Após carregar a barra, prenda os elásticos no topo do rack usando pinos de elástico ou a estrutura. Prenda a outra extremidade na barra.
Passe sob a barra e apoie-a na parte de trás dos ombros. Retraia as escápulas e gire os cotovelos para frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando um arco firme na lombar e recue até a posição. Posicione os pés bem afastados para maior ênfase nas costas, glúteos, adutores e isquiotibiais.
Mantenha a cabeça olhando para frente. Com costas, ombros e core tensos, empurre os joelhos para fora e abra o quadril ao iniciar a descida. Sente-se para trás com os quadris o máximo possível. Idealmente, as canelas devem estar perpendiculares ao chão. Uma posição mais baixa da barra exige maior inclinação do tronco para mantê-la sobre os calcanhares. Continue até quebrar o paralelo, definido como a dobra do quadril ficando na linha do topo do joelho.
Mantendo o peso nos calcanhares e empurrando pés e joelhos para fora, suba liderando o movimento com a cabeça. Continue subindo, mantendo a tensão de cabeça a pé, até retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Band_Power_Squat'),
  ('Levantamento Terra Sumô com Elástico Invertido', 'Posterior', ARRAY['Glúteos','Quadríceps','Panturrilha','Antebraço','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Comece com a barra carregada no chão dentro do power rack. Prenda os elásticos no topo do rack usando pinos de elástico ou a estrutura. Prenda a outra extremidade na barra.
Aproxime-se da barra de forma que ela intersecte a metade dos pés. Os pés devem estar bem afastados, próximos às arruelas. Incline-se pelo quadril para segurar a barra. Os braços devem estar diretamente abaixo dos ombros, entre as pernas. Você pode usar pegada pronada, mista ou em gancho. Relaxe os ombros para alongar os braços.
Inspire profundamente, depois abaixe os quadris olhando para frente com a cabeça e o peito erguido. Empurre o chão afastando os pés, com o peso na metade traseira dos pés. Estenda quadris e joelhos.
À medida que a barra passa pelos joelhos, incline o tronco para trás e impulsione os quadris em direção à barra, retraindo as escápulas.
Retorne a carga ao chão flexionando os quadris e controlando o peso na descida.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Band_Sumo_Deadlift'),
  ('Rosca Reversa com Barra', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando a barra na largura dos ombros com os cotovelos próximos ao tronco. As palmas das mãos devem estar voltadas para baixo (pegada pronada). Essa é a posição inicial.
Mantendo os braços estacionários, execute a rosca contraindo os bíceps enquanto expira. Apenas os antebraços devem se mover. Continue até que os bíceps estejam totalmente contraídos e a barra esteja na altura dos ombros. Segure a posição contraída por um segundo enquanto aperta o músculo.
Desça a barra lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Barbell_Curl'),
  ('Rosca Reversa no Scott com Barra W', 'Bíceps', ARRAY['Antebraço']::text[], 'Barra', 'Força', 'Intermediário', 'Segure a Barra W na largura dos ombros com pegada pronada (palmas voltadas para baixo).
Apoie a parte superior dos dois braços no suporte do banco Scott com os braços estendidos. Essa é a posição inicial.
Ao expirar, use os bíceps para curvar o peso até que estejam totalmente contraídos e a barra esteja na altura dos ombros. Aperte os bíceps com firmeza por um segundo na posição contraída.
Ao inspirar, desça lentamente a barra até que os braços estejam estendidos e os bíceps totalmente alongados.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Barbell_Preacher_Curls'),
  ('Rosca Reversa na Polia', 'Bíceps', ARRAY['Antebraço']::text[], 'Cabo', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando a barra reta acoplada à polia baixa com pegada pronada (palmas para baixo) na largura dos ombros. Mantenha os cotovelos próximos ao tronco. Essa é a posição inicial.
Mantendo os braços estacionários, execute a rosca contraindo os bíceps enquanto expira. Apenas os antebraços devem se mover. Continue até que os bíceps estejam totalmente contraídos e a barra esteja na altura dos ombros. Segure a posição contraída por um segundo enquanto aperta o músculo.
Desça a barra lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Cable_Curl'),
  ('Abdominal Invertido', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se no chão com as pernas totalmente estendidas e os braços ao lado do tronco com as palmas apoiadas no chão. Os braços devem permanecer estáticos durante todo o exercício.
Eleve as pernas de modo que as coxas fiquem perpendiculares ao chão e os pés juntos e paralelos ao chão. Essa é a posição inicial.
Ao inspirar, traga as pernas em direção ao tronco enquanto rola a pelve para trás e eleva os quadris do chão. Ao final do movimento, os joelhos estarão tocando o peito.
Segure a contração por um segundo e retorne as pernas à posição inicial enquanto expira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Crunch'),
  ('Crucifixo Invertido com Halteres', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Para começar, deite de bruços em um banco inclinado com o peito e o abdômen pressionados contra o encosto. Segure um halter em cada mão com as palmas voltadas uma para a outra (pegada neutra).
Estenda os braços à frente de forma que fiquem perpendiculares ao ângulo do banco. As pernas devem estar estáticas com pressão na ponta dos pés. Essa é a posição inicial.
Mantendo uma leve flexão nos cotovelos, abra os braços para os lados em movimento de arco enquanto expira. Dica: tente apertar as escápulas para obter os melhores resultados neste exercício.
Eleve os braços até que fiquem paralelos ao chão.
Sinta a contração e desça lentamente os halteres até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Flyes'),
  ('Crucifixo Invertido com Rotação Externa', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Para começar, deite de bruços em um banco inclinado a 30 graus com o peito e o abdômen pressionados contra o encosto.
Segure um halter em cada mão com as palmas voltadas para o chão. Os braços devem estar à frente perpendiculares ao ângulo do banco. Dica: os cotovelos devem ter uma leve flexão. As pernas devem estar estáticas com pressão na ponta dos pés (os calcanhares não devem tocar o chão). Essa é a posição inicial.
Mantendo a leve flexão dos cotovelos, abra os braços para os lados em movimento de arco enquanto expira.
Ao elevar os halteres, os punhos devem girar externamente 90 graus, passando de uma pegada pronada (palmas para baixo) para uma pegada neutra (palmas voltadas uma para a outra). Dica: tente apertar as escápulas para obter os melhores resultados.
Eleve os braços até que fiquem nivelados com a cabeça.
Sinta a contração e desça lentamente os halteres até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Flyes_With_External_Rotation'),
  ('Remada Curvada com Pegada Supinada', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Fique em pé segurando a barra com pegada supinada (palmas voltadas para cima).
Flexione levemente os joelhos e incline o tronco para frente a partir do quadril, mantendo as costas retas até que fiquem quase paralelas ao chão. Dica: mantenha a cabeça erguida. A barra deve pender diretamente à frente com os braços perpendiculares ao chão e ao tronco. Essa é a posição inicial.
Mantendo o tronco estático, puxe a barra para cima enquanto expira, mantendo os cotovelos próximos ao corpo e sem usar a força dos antebraços além de segurar a carga. Na posição contraída, aperte a musculatura das costas e segure por um segundo.
Desça lentamente a barra até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Grip_Bent-Over_Rows'),
  ('Tríceps na Polia com Pegada Supinada', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Comece acoplando a barra reta ou Barra W à polia alta.
De frente para o acessório, segure-o com as palmas voltadas para cima (pegada supinada) na largura dos ombros. Desça a barra usando o grande dorsal até que os braços estejam totalmente estendidos ao lado do corpo. Dica: cotovelos junto ao corpo e pés afastados na largura dos ombros. Essa é a posição inicial.
Suba lentamente a barra enquanto inspira até o nível do peito. Apenas os antebraços devem se mover; cotovelos e braços permanecem fixos ao lado do tronco o tempo todo.
Em seguida, desça a barra de volta à posição inicial enquanto expira e contrai o tríceps com força.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Grip_Triceps_Pushdown'),
  ('Hiperextensão Invertida', 'Posterior', ARRAY['Panturrilha','Glúteos']::text[], 'Máquina', 'Força', 'Intermediário', 'Após carregar o peso adequado, posicione os pés entre as almofadas. Deite sobre o apoio superior permitindo que os quadris fiquem para fora da borda traseira, segurando as alças para estabilizar a posição.
Para iniciar o movimento, flexione os quadris puxando as pernas para frente.
Inverta o movimento estendendo os quadris e chutando as pernas para trás. É muito importante não hiper-estender o quadril neste exercício; pare antes de atingir a amplitude total.
Retorne flexionando novamente o quadril, puxando o suporte para frente o máximo que conseguir.
Repita pelo número desejado de repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Hyperextension'),
  ('Crucifixo Invertido na Máquina', 'Ombros', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste os pegadores totalmente para trás. Selecione o peso adequado e ajuste a altura do banco para que os pegadores fiquem na altura dos ombros. Segure os pegadores com as palmas voltadas para dentro. Essa é a posição inicial.
Em movimento semicircular, puxe os braços para os lados e para trás, contraindo o deltoide posterior.
Mantenha os cotovelos levemente flexionados durante todo o movimento, com toda a ação ocorrendo na articulação do ombro.
Faça uma pausa ao final do movimento e retorne lentamente o peso à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Machine_Flyes'),
  ('Rosca Reversa com Disco', 'Bíceps', ARRAY['Antebraço']::text[], 'Outro', 'Força', 'Iniciante', 'Comece em pé segurando um disco com as duas mãos e os braços totalmente estendidos. Use pegada pronada (palmas voltadas para baixo) e certifique-se de que os dedos seguram o lado rugoso do disco enquanto os polegares seguram o lado liso. Observação: para melhores resultados, segure o disco nas posições 11h e 1h.
Os pés devem estar afastados na largura dos ombros e o disco deve estar próximo à região da virilha. Essa é a posição inicial.
Eleve o disco lentamente mantendo os cotovelos recolhidos e os braços estáticos até que bíceps e antebraços se toquem enquanto expira. O disco deve estar alinhado com o tronco neste ponto.
Sinta a contração por um segundo e comece a descer o peso até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Plate_Curls'),
  ('Supino para Tríceps com Pegada Supinada', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Deite em um banco plano. Com uma pegada fechada e supinada (aproximadamente na largura dos ombros), retire a barra do suporte e segure-a diretamente acima de você com os braços estendidos e perpendiculares ao chão. Essa é a posição inicial.
Ao inspirar, desça lentamente até sentir a barra no centro do peito. Dica: ao contrário do supino tradicional, mantenha os cotovelos próximos ao tronco o tempo todo para maximizar o trabalho do tríceps.
Após uma breve pausa, retorne a barra à posição inicial ao expirar, empurrando com os músculos do tríceps. Trave os braços na posição contraída, segure por um segundo e comece a descer novamente lentamente. Dica: a descida deve durar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições indicado.
Ao terminar, recoloque a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Reverse_Triceps_Bench_Press'),
  ('Liberação Miofascial de Romboides (Rolo)', 'Costas', ARRAY[]::text[], 'Rolo', 'Alongamento', 'Intermediário', 'Deite de costas no chão. Posicione o rolo de espuma sob a parte superior das costas e cruze os braços à frente do corpo, protraindo os ombros. Essa é a posição inicial.
Eleve os quadris do chão, colocando o peso sobre o rolo. Desloque o peso para um lado de cada vez, rolando sobre a região medial e superior das costas. Mantenha os pontos de tensão por 10 a 30 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rhomboids-SMR'),
  ('Carregamento com Rickshaw', 'Antebraço', ARRAY['Abdômen','Panturrilha','Glúteos','Posterior','Costas','Quadríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Posicione o equipamento no ponto de partida e carregue o peso adequado. Em pé no centro do equipamento, segure as alças e empurre pelos calcanhares para erguê-lo. Mantenha o peito erguido, a cabeça levantada e as costas retas.
Comece imediatamente a caminhar em ritmo acelerado com passos rápidos e controlados. Mantenha o peito erguido e a cabeça para frente, e continue respirando. Deposite o equipamento no chão ao atingir o ponto final.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rickshaw_Carry'),
  ('Levantamento Terra com Rickshaw', 'Quadríceps', ARRAY['Antebraço','Glúteos','Posterior','Costas']::text[], 'Outro', 'Força', 'Intermediário', 'Carregue o equipamento com o peso desejado. Posicione-se centralizado entre as alças. Os pés devem estar afastados na largura do quadril. Incline-se pelo quadril para segurar as alças, permitindo que as escápulas se protraiam.
Com os pés e a pegada posicionados, inspire profundamente, abaixe os quadris e flexione os joelhos. Olhe para frente, mantenha o peito erguido e a lombar arqueada, e comece a empurrar pelos calcanhares para mover a carga para cima. À medida que o peso sobe, retraia as escápulas e impulsione os quadris para frente.
Abaixe o peso flexionando os quadris e guiando-o até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rickshaw_Deadlift'),
  ('Mergulho nos Anéis', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Segure um anel em cada mão e dê um pequeno impulso para assumir a posição inicial com os braços estendidos.
Comece flexionando os cotovelos, descendo o corpo até os braços quebrarem 90 graus. Evite balançar e mantenha boa postura durante a descida.
Inverta o movimento estendendo os cotovelos, empurrando-se de volta à posição inicial.
Repita pelo número desejado de repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Ring_Dips'),
  ('Salto Explosivo', 'Quadríceps', ARRAY['Panturrilha','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Fique em posição relaxada com os pés na largura dos ombros e os braços próximos ao corpo.
Para iniciar o movimento, desça até a metade de um agachamento e exploda para cima o mais alto possível.
Estenda todo o corpo ao máximo, alcançando os braços acima da cabeça. Ao aterrissar, absorva o impacto pelas pernas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rocket_Jump'),
  ('Elevação de Panturrilha em Pé com Balanço', 'Panturrilha', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Este exercício é mais seguro quando realizado dentro de um rack de agachamento. Ajuste a barra na altura correta, passe por baixo dela e apoie-a na parte de trás dos ombros (levemente abaixo do pescoço).
Segure a barra com ambos os braços nas laterais e retire-a do rack empurrando com as pernas enquanto endireita o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros, com as pontas ligeiramente para fora. Mantenha a cabeça erguida o tempo todo; olhar para baixo pode tirá-lo do equilíbrio. Mantenha as costas retas e os joelhos levemente flexionados, nunca travados. Esta é a posição inicial.
Suba na ponta dos pés expirando, elevando os calcanhares o máximo possível e contraindo a panturrilha. O joelho deve permanecer estático durante todo o movimento. Segure a contração por um segundo antes de descer.
Retorne lentamente à posição inicial inspirando, abaixando os calcanhares e flexionando os tornozelos até a panturrilha estar completamente alongada.
Agora levante as pontas dos pés, contraindo os tibiais anteriores, enquanto expira.
Segure por um segundo e retorne à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rocking_Standing_Calf_Raise'),
  ('Barra Fixa/Puxada Estilo Rocky', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Pegue a barra com as palmas voltadas para frente usando uma pegada aberta.
Com ambos os braços estendidos segurando a barra, incline o tronco cerca de 30 graus para trás, criando uma curvatura natural na lombar e projetando o peito para frente. Esta é a posição inicial.
Puxe o tronco para cima até a barra tocar a parte superior do peito, levando os ombros e a parte superior dos braços para baixo e para trás. Expire durante esta fase. Dica: concentre-se em contrair os músculos das costas ao atingir a posição de contração máxima. O tronco deve permanecer estático no espaço; somente os braços devem se mover. Os antebraços servem apenas para segurar a barra.
Após um segundo na posição contraída, inspire e abaixe o tronco lentamente até os braços estarem totalmente estendidos e o latíssimo completamente alongado.
Agora repita o mesmo movimento, mas desta vez mantenha o tronco reto enquanto sobe e faça a barra tocar a nuca em vez do peito. Dica: incline a cabeça levemente para frente para executar esta fase corretamente.
Ao retornar à posição inicial, repita pelo número de repetições prescrito no seu programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rocky_Pull-Ups_Pulldowns'),
  ('Levantamento Terra Romeno', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione uma barra à sua frente no chão e segure-a com pegada pronada (palmas para baixo), um pouco mais aberta que a largura dos ombros. Dica: dependendo do peso utilizado, pode ser necessário usar straps de pulso e uma plataforma elevada para aumentar a amplitude do movimento.
Flexione levemente os joelhos, mantenha as canelas verticais, os quadris recuados e as costas retas. Esta é a posição inicial.
Mantendo as costas e os braços completamente retos o tempo todo, use os quadris para elevar a barra enquanto expira. Dica: o movimento deve ser constante e controlado, não rápido.
Ao estar completamente em pé, abaixe a barra recuando os quadris, flexionando os joelhos apenas levemente — diferente de um agachamento. Dica: respire fundo no início do movimento, mantenha o peito aberto. Segure a respiração ao descer e expire ao concluir o movimento.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Romanian_Deadlift'),
  ('Levantamento Terra Romeno com Déficit', 'Posterior', ARRAY['Antebraço','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Fique em pé segurando uma barra com os braços estendidos à sua frente. Você pode se posicionar sobre uma plataforma elevada para aumentar a amplitude do movimento.
Flexione levemente os joelhos e incline o quadril para trás, empurrando o glúteo o máximo possível e baixando o tronco até onde a flexibilidade permitir. As costas devem permanecer completamente estendidas o tempo todo e a barra deve manter contato com as pernas. Se executado corretamente, você sentirá uma forte tensão nos isquiotibiais.
Inverta o movimento para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Romanian_Deadlift_from_Deficit'),
  ('Subida na Corda', 'Costas', ARRAY['Bíceps','Antebraço','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Segure a corda com ambas as mãos acima da cabeça. Puxe a corda para baixo enquanto dá um pequeno salto.
Enrole a corda em uma das pernas, usando os pés para prendê-la. Alcance o mais alto possível com os braços, segurando a corda firmemente.
Solte a corda dos pés enquanto se puxa para cima com os braços, trazendo os joelhos em direção ao peito.
Reposicione os pés na corda e suba para alcançar uma posição mais alta. Continue até chegar ao topo da corda.
Para descer, afrouxe o aperto dos pés na corda e deslize para baixo com um movimento alternado de mãos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rope_Climb'),
  ('Abdominal na Polia com Corda', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Ajoelhe-se de 30 a 60 cm à frente de uma polia com a corda acoplada.
Após selecionar o peso adequado, segure a corda com ambas as mãos acima da cabeça. O tronco deve estar ereto na posição inicial.
Flex sua coluna, tentando aproximar as costelas das pernas enquanto puxa a corda para baixo.
Faça uma pausa no ponto mais baixo e retorne lentamente à posição inicial.
Este exercício pode ser feito com rotação do tronco ou lateralmente para trabalhar os oblíquos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rope_Crunch'),
  ('Pular Corda', 'Quadríceps', ARRAY['Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Intermediário', 'Segure uma ponta da corda em cada mão. Posicione a corda atrás de você no chão. Eleve os braços e gire a corda por cima da cabeça, trazendo-a para frente. Quando ela tocar o chão, pule por cima. Encontre um ritmo confortável de giro. Velocidades e técnicas variadas podem ser usadas para diversificar o treino.
Pular corda é estimulante, desafia a coordenação e exige muito gasto energético. Uma pessoa de 68 kg queima cerca de 350 calorias pulando corda por 30 minutos, comparado a mais de 450 calorias correndo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rope_Jumping'),
  ('Puxada com Corda Braços Estendidos', 'Costas', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Acople uma corda em uma polia alta e selecione o peso. Fique de 60 a 90 cm de distância da polia com os pés alternados e segure a corda com ambas as mãos. Incline o tronco para frente a partir do quadril, mantendo as costas retas e os braços estendidos à sua frente. Esta é a posição inicial.
Mantendo os braços estendidos, faça a extensão do ombro para puxar a corda até a altura das coxas.
Faça uma pausa no ponto mais baixo, contraindo o latíssimo.
Retorne à posição inicial sem deixar o peso repousar completamente na pilha.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rope_Straight-Arm_Pulldown'),
  ('Alongamento de Ombro ao Redor do Mundo', 'Ombros', ARRAY['Bíceps','Peito']::text[], 'Outro', 'Alongamento', 'Iniciante', 'Fique em pé com as pernas juntas segurando um bastão ou cabo de vassoura.
Segure o bastão atrás dos quadris com uma pegada mais aberta que a largura dos ombros. As palmas devem estar voltadas para baixo e os polegares para fora.
Eleve lentamente os braços por trás da cabeça. Não force o movimento caso sinta dificuldade de continuar subindo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Round_The_World_Shoulder_Stretch'),
  ('Remo Ergométrico', 'Quadríceps', ARRAY['Bíceps','Panturrilha','Glúteos','Posterior','Costas']::text[], 'Máquina', 'Cardio', 'Intermediário', 'Sente-se no remo ergométrico. Certifique-se de que os calcanhares estão apoiados confortavelmente contra a base dos pedais e que as tiras estão fixadas. Selecione o programa desejado, se aplicável. Sente-se ereto e incline levemente o tronco para frente.
O movimento no remo tem três fases. Na primeira, você avança no banco com os joelhos dobrados contra o peito e o tronco levemente inclinado para frente com boa postura. Em seguida, empurre os pedais e estenda as pernas enquanto traz as mãos até o abdômen superior, retraindo os ombros para trás. Para evitar lesões na lombar, priorize o uso das pernas e do quadril.
A fase de recuperação consiste em estender os braços, dobrar os joelhos e trazer o corpo para frente novamente, retornando à primeira fase.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Rowing_Stationary'),
  ('Alongamento do Corredor', 'Posterior', ARRAY['Panturrilha']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'É mais fácil entrar nesse alongamento partindo de pé: coloque uma perna atrás de você e abaixe lentamente o tronco até o chão.
Mantenha o calcanhar da perna da frente no chão (se ele levantar, deslize a outra perna mais para trás).
Apoie as mãos em cada lado da perna da frente. Para intensificar o alongamento, empurre o glúteo em direção ao teto e depois abaixe-o novamente em direção ao chão. Você sentirá o alongamento no flexor do quadril da perna de trás e nos isquiotibiais e glúteo da perna da frente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Runners_Stretch'),
  ('Corrida na Esteira', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Iniciante', 'Suba na esteira e selecione a opção desejada no painel. A maioria das esteiras tem um modo manual ou programas pré-definidos. Geralmente, é possível inserir sua idade e peso para estimar as calorias queimadas. A inclinação pode ser ajustada para aumentar a intensidade do treino.
A esteira oferece praticidade, benefícios cardiovasculares e geralmente menos impacto do que correr ao ar livre. Uma pessoa de 68 kg queima mais de 450 calorias correndo a 13 km/h por 30 minutos. Mantenha a postura correta durante a corrida e segure nas alças apenas quando necessário, como ao desmontar ou verificar a frequência cardíaca.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Running_Treadmill'),
  ('Rotação Russa', 'Abdômen', ARRAY['Costas']::text[], 'Corpo', 'Força', 'Intermediário', 'Deite no chão com os pés fixos sob algo estável ou com a ajuda de um parceiro. As pernas devem estar dobradas nos joelhos.
Eleve o tronco de forma a criar um V imaginário com as coxas. Os braços devem estar totalmente estendidos à frente, perpendiculares ao tronco, com as mãos entrelaçadas. Esta é a posição inicial.
Gire o tronco para o lado direito até os braços ficarem paralelos ao chão, expirando.
Segure a contração por um segundo e retorne à posição inicial expirando. Agora gire para o lado oposto com a mesma técnica.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Russian_Twist'),
  ('Carregamento de Saco de Areia', 'Quadríceps', ARRAY['Abdômen','Bíceps','Panturrilha','Antebraço','Glúteos','Posterior','Costas','Ombros']::text[], 'Outro', 'Força', 'Iniciante', 'Para carregar sacos de areia ou outros implementos, posicione-os a uma distância da plataforma de carga, normalmente 15 metros.
Comece levantando o saco de areia. Os sacos são extremamente irregulares e a forma de levantá-los pode variar conforme o modelo. Envolva-o o máximo possível, estendendo quadril e joelhos para erguê-lo alto. Geralmente não é permitido jogá-lo no ombro.
Mova-se o mais rápido possível até a plataforma e carregue-a, estendendo quadril, joelhos e tornozelos para chegar o mais alto possível. Posicione o implemento na plataforma garantindo que não caia.
Retorne à posição inicial para pegar o próximo saco e repita até concluir a prova.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sandbag_Load'),
  ('Barra Fixa Escapular', 'Costas', ARRAY[]::text[], 'Nenhum', 'Força', 'Iniciante', 'Pegue a barra com pegada pronada.
Na posição pendurada, eleve-se alguns centímetros sem usar os braços. Faça isso deprimindo a cintura escapular em um movimento oposto ao encolhimento de ombros.
Faça uma pausa ao final do movimento e retorne lentamente à posição inicial antes de realizar mais repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Scapular_Pull-Up'),
  ('Tesoura', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Deite de costas no chão ou em um colchonete. Os braços devem estar totalmente estendidos para os lados com as palmas voltadas para baixo. Atenção: os braços devem permanecer estáticos durante todo o exercício.
Com uma leve flexão nos joelhos, eleve as pernas até os calcanhares ficarem a cerca de 15 cm do chão. Esta é a posição inicial.
Eleve a perna esquerda até aproximadamente 45 graus enquanto abaixa a direita até o calcanhar ficar a cerca de 5 a 7 cm do chão.
Alterne o movimento levantando a perna direita e abaixando a esquerda. Lembre-se de respirar durante o exercício.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Scissor_Kick'),
  ('Afundo com Salto (Tesoura)', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Assuma a posição de afundo com uma perna à frente com o joelho dobrado e o joelho de trás quase tocando o chão.
Certifique-se de que o joelho da frente está alinhado sobre o meio do pé. Estenda ambas as pernas e salte o mais alto possível, balançando os braços para ganhar impulso.
No ponto mais alto do salto, troque a posição das pernas, levando a perna da frente para trás e a de trás para frente.
Ao aterrissar, absorva o impacto pelas pernas adotando a posição de afundo e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Scissors_Jump'),
  ('Mesa Flexora com Elástico Sentado', 'Posterior', ARRAY[]::text[], 'Outro', 'Força', 'Iniciante', 'Fixe um elástico próximo ao chão e posicione um banco a cerca de 60 cm de distância.
Sente-se no banco e prenda o elástico atrás dos tornozelos, começando com as pernas estendidas. Esta é a posição inicial.
Flex os joelhos, trazendo os pés em direção ao banco. Pode ser necessário reclinarse levemente para evitar que os pés toquem o chão.
Faça uma pausa ao final do movimento e retorne lentamente à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Band_Hamstring_Curl'),
  ('Desenvolvimento Militar com Barra Sentado', 'Ombros', ARRAY['Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Sente-se no banco de desenvolvimento com a barra atrás da cabeça e peça a um spotter para entregá-la (mais seguro para o manguito rotador) ou levante-a você mesmo com cuidado usando pegada pronada (palmas para frente). Dica: a pegada deve ser mais aberta que a largura dos ombros e criar um ângulo de 90 graus entre antebraço e braço quando a barra desce.
Com a pegada correta, estenda os braços e eleve a barra acima da cabeça. Segure-a na altura dos ombros, levemente à frente da cabeça. Esta é a posição inicial.
Abaixe a barra lentamente até a clavícula enquanto inspira.
Empurre a barra de volta à posição inicial enquanto expira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Barbell_Military_Press'),
  ('Rotação com Barra Sentado', 'Abdômen', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Sente-se na extremidade de um banco plano com a barra apoiada sobre as coxas. Os pés devem estar na largura dos ombros.
Segure a barra com as palmas voltadas para baixo e as mãos mais afastadas que a largura dos ombros. Eleve a barra acima da cabeça até os braços estarem completamente estendidos.
Abaixe a barra atrás da cabeça até ela repousar na base da nuca. Esta é a posição inicial.
Mantendo os pés e a cabeça estáticos, gire o tronco de um lado para o outro de forma que os oblíquos sintam a contração. Gire apenas até onde o tronco permitir sem forçar — forçar demais pode causar lesão. Dica: use um movimento lento e controlado.
Expire ao girar o corpo para o lado e inspire ao retornar à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Barbell_Twist'),
  ('Extensão de Tríceps com Halter Um Braço Inclinado Sentado', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se na extremidade de um banco plano com um halter em uma das mãos usando pegada neutra (palma voltada para você).
Flexione levemente os joelhos e incline o tronco para frente a partir do quadril, mantendo as costas retas até ficarem quase paralelas ao chão. Mantenha a cabeça erguida.
O braço com o halter deve estar próximo ao tronco e alinhado com ele (levantado até ficar paralelo ao chão enquanto o antebraço aponta para baixo com o peso nas mãos). Dica: deve haver um ângulo de 90 graus entre o antebraço e o braço. Esta é a posição inicial.
Mantendo o braço estático, use o tríceps para elevar o peso enquanto expira, até o antebraço ficar paralelo ao chão e o braço totalmente estendido. Como na maioria dos exercícios de braço, somente o antebraço deve se mover.
Após um segundo de contração no topo, abaixe lentamente o halter à posição inicial enquanto inspira.
Repita pelo número de repetições prescrito.
Troque o braço e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Bent-Over_One-Arm_Dumbbell_Triceps_Extension'),
  ('Elevação de Deltóide Posterior Inclinado Sentado', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Posicione dois halteres à sua frente, em frente a um banco plano.
Sente-se na extremidade do banco com as pernas juntas e os halteres atrás das panturrilhas.
Incline o tronco para frente, mantendo as costas retas, para pegar os halteres. As palmas devem estar voltadas uma para a outra ao pegá-los. Esta é a posição inicial.
Mantendo o tronco inclinado e estático, e os braços levemente dobrados nos cotovelos, eleve os halteres lateralmente até ambos os braços ficarem paralelos ao chão. Expire ao elevar os pesos. Atenção: evite balançar o tronco ou levar os braços para trás em vez de para o lado.
Após uma contração de um segundo no topo, abaixe lentamente os halteres à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Bent-Over_Rear_Delt_Raise'),
  ('Extensão de Tríceps com Halteres Dois Braços Inclinado Sentado', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Sente-se na extremidade de um banco plano com um halter em cada mão usando pegada neutra (palmas voltadas para você).
Flexione levemente os joelhos e incline o tronco para frente a partir do quadril, mantendo as costas retas até ficarem quase paralelas ao chão. Mantenha a cabeça erguida.
Os braços com os halteres devem estar próximos ao tronco e alinhados com ele (levantados até ficarem paralelos ao chão enquanto os antebraços apontam para baixo). Dica: deve haver um ângulo de 90 graus entre os antebraços e os braços. Esta é a posição inicial.
Mantendo os braços estáticos, use o tríceps para elevar os pesos enquanto expira, até os antebraços ficarem paralelos ao chão e os braços totalmente estendidos. Somente os antebraços devem se mover.
Após um segundo de contração no topo, abaixe lentamente os halteres à posição inicial enquanto inspira.
Repita pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension'),
  ('Rosca Bíceps Sentado (Isométrico com Parceiro)', 'Bíceps', ARRAY['Peito','Ombros']::text[], 'Corpo', 'Alongamento', 'Avançado', 'Sente-se no chão com os joelhos dobrados e seu parceiro em pé atrás de você. Estenda os braços para trás com as palmas voltadas uma para a outra. Seu parceiro segurará seus pulsos. Esta é a posição inicial.
Tente flexionar os cotovelos enquanto seu parceiro impede qualquer movimento real.
Após 10 a 20 segundos, relaxe os braços enquanto seu parceiro puxa suavemente seus pulsos para cima, alongando o bíceps. Avise seu parceiro quando o alongamento estiver no limite para evitar lesões ou excessos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Biceps'),
  ('Remada Sentada na Polia', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Para este exercício, você precisará de uma máquina de remada com polia baixa e uma barra V. Atenção: a barra V permite uma pegada neutra com as palmas voltadas uma para a outra. Para assumir a posição inicial, sente-se na máquina e posicione os pés na plataforma frontal ou na barra de apoio, garantindo que os joelhos estejam levemente dobrados e não travados.
Incline-se levemente para frente mantendo o alinhamento natural da coluna e pegue as alças da barra V.
Com os braços estendidos, recline até o tronco formar um ângulo de 90 graus com as pernas. As costas devem estar levemente arqueadas e o peito projetado para frente. Você deve sentir um bom alongamento no latíssimo enquanto segura a barra à sua frente. Esta é a posição inicial.
Mantendo o tronco estático, puxe as alças em direção ao abdômen, mantendo os braços próximos ao corpo até tocar o abdômen. Expire durante o movimento. Neste ponto, contraia firmemente os músculos das costas. Segure a contração por um segundo e retorne lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Cable_Rows'),
  ('Desenvolvimento na Polia Sentado', 'Ombros', ARRAY['Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Ajuste o peso adequado e sente-se segurando as alças. Os braços devem estar a cerca de 90 graus em relação ao corpo, com cabeça e peito erguidos. Os cotovelos também devem estar dobrados em aproximadamente 90 graus. Esta é a posição inicial.
Estenda os cotovelos, pressionando as alças juntas acima da cabeça.
Após uma pausa no topo, retorne as alças à posição inicial. Mantenha tensão nos cabos durante todo o movimento.
Você também pode executar este movimento com o tronco afastado do encosto e alternando as mãos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Cable_Shoulder_Press'),
  ('Elevação de Panturrilha Sentado', 'Panturrilha', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina e posicione as pontas dos pés na parte inferior da plataforma com os calcanhares livres. Escolha o posicionamento dos pés de sua preferência (paralelos, voltados para dentro ou para fora).
Posicione as coxas sob o apoio da alavanca, ajustando-o conforme a altura das suas coxas. Coloque as mãos sobre o apoio para evitar que ele deslize para frente.
Eleve levemente os calcanhares para retirar o peso e solte a trava de segurança. Esta é a posição inicial.
Abaixe lentamente os calcanhares, flexionando os tornozelos até a panturrilha estar completamente alongada. Inspire durante este movimento.
Eleve os calcanhares estendendo os tornozelos o máximo possível, contraindo as panturrilhas e expirando. Segure a contração no topo por um segundo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Calf_Raise'),
  ('Alongamento de Panturrilha Sentado', 'Panturrilha', ARRAY['Posterior','Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se ereto em um colchonete de exercícios.
Dobre um joelho e apoie aquele pé no chão para estabilizar o tronco.
Estenda a outra perna e flexione o tornozelo.
Usando uma faixa, toalha ou a mão (se alcançar), puxe os dedos do pé em sua direção. Segure por 10 a 20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Calf_Stretch'),
  ('Rosca Concentrada com Barra Pegada Fechada Sentado', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Intermediário', 'Sente-se em um banco plano com uma barra ou Barra W à sua frente, entre as pernas. As pernas devem estar abertas com os joelhos dobrados e os pés no chão.
Use os braços para pegar a barra e apoie a parte de trás dos braços sobre a face interna das coxas (cerca de 9 cm à frente do joelho). É necessária uma pegada supinada mais fechada que a largura dos ombros. Dica: o braço deve estar estendido e a barra acima do chão. Esta é a posição inicial.
Mantendo os braços estáticos, faça a rosca levantando os pesos e contraindo o bíceps enquanto expira. Somente os antebraços devem se mover. Continue até os bíceps estarem totalmente contraídos e a barra na altura dos ombros. Segure a contração por um segundo.
Abaixe lentamente a barra à posição inicial enquanto inspira. Dica: evite movimentos de balanço.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Close-Grip_Concentration_Barbell_Curl'),
  ('Rosca com Halter Sentado', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco plano com um halter em cada mão ao longo do corpo. Os cotovelos devem estar próximos ao tronco.
Gire as palmas das mãos de forma que fiquem voltadas para o tronco. Esta é a posição inicial.
Mantendo os braços estáticos, faça a rosca e comece a girar os pulsos ao passar pelas coxas, de modo que as palmas fiquem voltadas para frente ao final do movimento. Contraia o bíceps enquanto expira; somente os antebraços devem se mover. Continue até os bíceps estarem totalmente contraídos e os halteres na altura dos ombros. Segure a contração por um segundo.
Abaixe lentamente os halteres à posição inicial enquanto inspira e rotaciona os pulsos de volta à pegada neutra.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Dumbbell_Curl'),
  ('Rosca com Halter para Bíceps Interno Sentado', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se na extremidade de um banco plano com um halter em cada mão ao longo do corpo. Os cotovelos devem estar próximos ao tronco.
Gire as palmas das mãos de forma que fiquem voltadas uma para a outra na posição neutra. Esta é a posição inicial.
Mantendo os braços estáticos, faça a rosca levando os halteres para fora e para cima, girando as palmas para fora enquanto sobe e mantendo os antebraços alinhados com os deltóides anteriores externos. Dicas:
Somente os antebraços devem se mover. Continue até os bíceps estarem totalmente contraídos e os halteres na altura dos ombros. Segure a contração por um segundo.
Abaixe lentamente os halteres à posição inicial enquanto inspira. Lembre-se de rotacionar os braços ao descer para retornar à pegada neutra.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Dumbbell_Inner_Biceps_Curl'),
  ('Rosca de Punho com Halteres Palmas para Baixo Sentado', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione dois halteres no chão à frente de um banco plano.
Sente-se na borda do banco com as pernas aproximadamente na largura dos ombros. Mantenha os pés no chão.
Pegue os halteres e posicione os antebraços sobre as coxas com as palmas voltadas para baixo. Os pulsos devem ficar além da borda das coxas.
Curve os pulsos para cima enquanto expira.
Abaixe lentamente os pulsos de volta à posição inicial enquanto inspira. Dica: os antebraços devem permanecer estáticos; somente o movimento dos pulsos é necessário para executar este exercício.
Repita pelo número de repetições recomendado.
Ao terminar, simplesmente baixe os halteres até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Dumbbell_Palms-Down_Wrist_Curl'),
  ('Rosca de Punho com Halteres Palmas para Cima Sentado', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione dois halteres no chão à frente de um banco plano.
Sente-se na borda do banco com as pernas aproximadamente na largura dos ombros. Mantenha os pés no chão.
Pegue os halteres e posicione os antebraços sobre as coxas com as palmas voltadas para cima. Os pulsos devem ficar além da borda das coxas.
Curve os pulsos para cima enquanto expira.
Abaixe lentamente os pulsos de volta à posição inicial enquanto inspira. Dica: os antebraços devem permanecer estáticos; somente o movimento dos pulsos é necessário para executar este exercício.
Repita pelo número de repetições recomendado.
Ao terminar, simplesmente baixe os halteres até o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Dumbbell_Palms-Up_Wrist_Curl'),
  ('Desenvolvimento com Halteres Sentado', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue dois halteres e sente-se em um banco de desenvolvimento ou banco com encosto, posicionando os halteres em pé sobre as coxas.
Um de cada vez, use as coxas para impulsionar os halteres até a altura dos ombros.
Gire os pulsos de modo que as palmas fiquem voltadas para frente. Esta é a posição inicial.
Expirando, empurre os halteres para cima até eles se tocarem no topo.
Após uma pausa de um segundo, desça lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Dumbbell_Press'),
  ('Abdominal Sentado no Banco com Puxada de Pernas', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Sente-se em um banco com as pernas estendidas levemente abaixo do paralelo à sua frente e os braços segurando as laterais do banco. O tronco deve estar reclinado em aproximadamente 45 graus em relação ao banco. Esta é a posição inicial.
Traga os joelhos em direção ao peito enquanto move o tronco em sua direção ao mesmo tempo. Expire durante este movimento.
Após uma pausa de um segundo, retorne à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Flat_Bench_Leg_Pull-In'),
  ('Alongamento de Isquiotibiais Sentado no Chão', 'Posterior', ARRAY['Panturrilha']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se em um colchonete com a perna direita estendida à sua frente e a perna esquerda dobrada com o pé apoiado na face interna da coxa direita.
Incline o tronco para frente a partir do quadril e alcance o tornozelo até sentir o alongamento nos isquiotibiais. Segure por 15 segundos e repita para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Floor_Hamstring_Stretch'),
  ('Alongamento de Deltóide Anterior Sentado', 'Ombros', ARRAY['Peito']::text[], 'Corpo', 'Alongamento', 'Avançado', 'Sente-se ereto no chão com as pernas dobradas e seu parceiro em pé atrás de você. Estenda os braços para os lados com as palmas voltadas para baixo, levando-os o máximo possível para trás, enquanto seu assistente segura seus pulsos. Esta é a posição inicial.
Mantendo os cotovelos estendidos, tente mover os braços para frente enquanto seu parceiro resiste gentilmente, impedindo qualquer movimento real por 10 a 20 segundos.
Agora relaxe os músculos e permita que seu parceiro aumente gradualmente o alongamento nos ombros e no peito. Segure por 10 a 20 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Front_Deltoid'),
  ('Alongamento de Glúteo Sentado', 'Glúteos', ARRAY['Quadríceps']::text[], 'Corpo', 'Alongamento', 'Avançado', 'Na posição sentada com os joelhos dobrados, cruce um tornozelo sobre o joelho oposto. Seu parceiro ficará atrás de você. Incline o tronco para frente enquanto seu parceiro apoia os ombros com as mãos. Esta é a posição inicial.
Tente empurrar o tronco para trás por 10 a 20 segundos enquanto seu parceiro impede qualquer movimento real.
Agora relaxe os músculos enquanto seu parceiro intensifica o alongamento, empurrando suavemente o tronco para frente por 10 a 20 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Glute'),
  ('Good Morning Sentado', 'Costas', ARRAY['Glúteos']::text[], 'Barra', 'Força', 'Intermediário', 'Monte uma caixa dentro de um rack de potência. Ajuste os pinos na altura adequada. Passe por baixo da barra e apoie-a na parte de trás dos ombros, não sobre os trapézios. Retraia as escápulas e gire os cotovelos para frente, tentando dobrar a barra sobre os ombros.
Retire a barra do rack criando uma curvatura firme na lombar. Mantenha a cabeça erguida. Com as costas, ombros e core contraídos, abra os joelhos e empurre os glúteos para trás enquanto inicia a descida. Recue os quadris até sentar na caixa. Esta é a posição inicial.
Mantendo a barra firme, incline o tronco para frente a partir do quadril o máximo possível. Se você posicionou os pinos na altura paralela, terá uma trava de segurança caso falhe e saberá quando parar.
Faça uma pausa logo acima dos pinos e inverta o movimento até o tronco estar ereto novamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Good_Mornings'),
  ('Alongamento de Isquiotibiais Sentado (com parceiro)', 'Posterior', ARRAY['Panturrilha']::text[], 'Nenhum', 'Alongamento', 'Avançado', 'Sente-se com as pernas estendidas e peça ao seu parceiro para ficar atrás de você. Incline o tronco para frente enquanto o parceiro apoia seus ombros com as mãos. Essa é a posição inicial.
Tente empurrar o tronco para trás por 10 a 20 segundos, enquanto o parceiro impede qualquer movimento real.
Relaxe a musculatura enquanto o parceiro aumenta o alongamento, empurrando suavemente o tronco para frente por 10 a 20 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Hamstring'),
  ('Alongamento de Isquiotibiais e Panturrilha Sentado', 'Posterior', ARRAY['Panturrilha']::text[], 'Outro', 'Alongamento', 'Intermediário', 'Prenda um cinto, corda ou elástico em um dos pés. Sente-se com ambas as pernas estendidas. Essa é a posição inicial.
Inclinando levemente o tronco para frente, puxe o cinto para trazer os dedos do pé em sua direção. Mantenha essa posição por 10 a 20 segundos e repita com a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Hamstring_and_Calf_Stretch'),
  ('Resistência de Pescoço com Arreio de Cabeça Sentado', 'Ombros', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Coloque o arreio de pescoço no chão na extremidade de um banco reto. Após selecionar os pesos, sente-se na ponta do banco com os pés afastados além da largura dos ombros e os dedos apontados para fora.
Incline lentamente o tronco para frente até que fique quase paralelo ao chão. Com as duas mãos, posicione o arreio de pescoço com segurança ao redor da cabeça. Dica: certifique-se de que os pesos ainda estejam no chão para evitar tensão no pescoço. Segure o peso com as duas mãos e erga o tronco até que fique quase perpendicular ao chão. Observação: a cabeça e o tronco devem ficar levemente inclinados para frente.
Apoie ambas as mãos no topo dos joelhos. Essa é a posição inicial.
Baixe o pescoço lentamente até que o queixo toque a parte superior do peito, inspirando.
Expirando, retorne o pescoço à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Head_Harness_Neck_Resistance'),
  ('Mesa Flexora Sentado', 'Posterior', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a alavanca da máquina à sua altura e sente-se com as costas apoiadas no encosto.
Posicione a parte de trás da perna sobre o apoio acolchoado (alguns centímetros abaixo das panturrilhas) e prenda o apoio de coxa logo acima dos joelhos. Segure as alças laterais da máquina, aponte os pés para frente (ou use outra posição de pés) e certifique-se de que as pernas estejam totalmente estendidas. Essa é a posição inicial.
Ao expirar, puxe a alavanca o máximo possível em direção à parte de trás das coxas, flexionando os joelhos. Mantenha o tronco estático o tempo todo. Segure a contração por um segundo.
Retorne lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Leg_Curl'),
  ('Encolhimento de Pernas Sentado', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Sente-se em um banco com as pernas estendidas levemente abaixo da paralela e os braços segurando as laterais do banco. O tronco deve estar inclinado para trás cerca de 45 graus. Essa é a posição inicial.
Aproxime os joelhos do tronco enquanto move o tronco em direção a eles ao mesmo tempo. Expire durante o movimento.
Após uma pausa de um segundo, retorne à posição inicial inspirando.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Leg_Tucks'),
  ('Rosca de Punho com Halter Unilateral Pronado Sentado', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Sente-se em um banco reto com um halter na mão direita.
Apoie os pés no chão, levemente mais afastados do que a largura dos ombros.
Incline o tronco para frente e apoie o antebraço direito sobre a coxa direita com a palma voltada para baixo. Dica: o dorso do pulso deve estar sobre o joelho. Essa é a posição inicial.
Baixe o halter o máximo possível, mantendo uma pegada firme. Inspire durante o movimento.
Rosque o halter o mais alto possível, contraindo o antebraço, e expire. Mantenha a contração por um segundo antes de baixar novamente. Dica: apenas o pulso deve se mover.
Execute o número recomendado de repetições, troque de braço e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl'),
  ('Rosca de Punho com Halter Unilateral Supinado Sentado', 'Antebraço', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco reto com um halter na mão direita.
Apoie os pés no chão, levemente mais afastados do que a largura dos ombros.
Incline o tronco para frente e apoie o antebraço direito sobre a coxa direita com a palma voltada para cima. Dica: a parte frontal do pulso deve estar sobre o joelho. Essa é a posição inicial.
Baixe o halter o máximo possível, mantendo uma pegada firme. Inspire durante o movimento.
Rosque o halter o mais alto possível, contraindo o antebraço, e expire. Mantenha a contração por um segundo antes de baixar novamente. Dica: apenas o pulso deve se mover.
Execute o número recomendado de repetições, troque de braço e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl'),
  ('Remada na Polia Unilateral Sentado', 'Costas', ARRAY['Bíceps']::text[], 'Cabo', 'Força', 'Intermediário', 'Para assumir a posição inicial, sente-se na máquina e posicione os pés na plataforma frontal, certificando-se de que os joelhos estejam levemente flexionados e não travados.
Incline-se para frente mantendo o alinhamento natural das costas e segure o pegador simples com a mão esquerda em pegada pronada.
Com o braço estendido, recue o tronco até que esteja a 90 graus das pernas. As costas devem estar levemente arqueadas e o peito projetado para frente. Sinta o alongamento no latíssimo ao segurar o cabo à sua frente. O braço direito pode ficar ao lado do quadril. Essa é a posição inicial.
Mantendo o tronco estático, puxe o cabo em direção ao tronco, mantendo o braço próximo ao corpo e girando o pulso de modo que, ao atingir o abdômen, a palma esteja voltada para o tronco (pegada neutra). Expire durante o movimento. Contraia bem os músculos das costas no ponto final.
Segure a contração por um segundo e retorne lentamente à posição inicial inspirando. Dica: lembre-se de girar o pulso ao retornar, voltando a pegada pronada.
Repita pelo número recomendado de repetições e execute o mesmo movimento com a mão direita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_One-arm_Cable_Pulley_Rows'),
  ('Alongamento Lateral com Braço Elevado Sentado', 'Abdômen', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se ereto sobre um colchonete.
Una as solas dos pés, deixando-os de 15 a 20 cm à frente dos quadris.
Apoie uma mão no chão ao seu lado e a outra mão atrás da cabeça.
Eleve o cotovelo em direção ao teto enquanto inclina o tronco para o lado oposto. Segure de 10 a 20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Overhead_Stretch'),
  ('Rosca de Punho com Barra Supinado Sentado', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Segure uma barra com as duas mãos, palmas voltadas para cima e mãos na largura dos ombros.
Apoie os pés no chão, levemente mais afastados do que a largura dos ombros.
Incline o tronco para frente e apoie os antebraços sobre as coxas com as palmas para cima. Dica: a parte frontal dos pulsos deve estar sobre os joelhos. Essa é a posição inicial.
Baixe a barra o máximo possível, inspirando e mantendo a pegada firme.
Rosque a barra o mais alto possível, contraindo os antebraços e expirando. Segure a contração no topo por um segundo. Dica: apenas o pulso deve se mover.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Palm-Up_Barbell_Wrist_Curl'),
  ('Rosca de Punho com Barra Pronado Sentado', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Segure uma barra com as duas mãos, palmas voltadas para baixo e mãos na largura dos ombros.
Apoie os pés no chão, levemente mais afastados do que a largura dos ombros.
Incline o tronco para frente e apoie os antebraços sobre as coxas com as palmas para baixo. Dica: o dorso dos pulsos deve estar sobre os joelhos. Essa é a posição inicial.
Baixe a barra o máximo possível, inspirando e mantendo a pegada firme.
Rosque a barra o mais alto possível, contraindo os antebraços e expirando. Segure a contração no topo por um segundo. Dica: apenas o pulso deve se mover.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Palms-Down_Barbell_Wrist_Curl'),
  ('Elevação Lateral com Halteres Sentado', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue dois halteres e sente-se na ponta de um banco reto com os pés apoiados no chão. Segure os halteres com as palmas voltadas para dentro e os braços estendidos ao longo do corpo. Essa é a posição inicial.
Mantendo o tronco estático (sem balançar), eleve os halteres lateralmente com leve flexão dos cotovelos e as mãos levemente inclinadas para frente como se estivesse despejando água em um copo. Suba até os braços ficarem paralelos ao chão. Expire durante o movimento e faça uma pausa de um segundo no topo.
Baixe os halteres lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Side_Lateral_Raise'),
  ('Extensão de Tríceps com Halter Sentado', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Sente-se em um banco com encosto e segure um halter com as duas mãos, elevando-o acima da cabeça com os braços estendidos. Dica: é melhor pedir que alguém entregue o halter, especialmente se for pesado. O peso deve descansar nas palmas das mãos com os polegares ao redor dele, palmas voltadas para dentro. Essa é a posição inicial.
Mantendo os braços próximos à cabeça (cotovelos para dentro) e perpendiculares ao chão, abaixe o halter em movimento semicircular atrás da cabeça até os antebraços tocarem os bíceps. Dica: os braços devem permanecer estáticos; apenas os antebraços se movem. Inspire durante essa fase.
Retorne à posição inicial usando o tríceps para elevar o halter. Expire durante essa fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Triceps_Press'),
  ('Rosca de Punho com Polia Baixa Supinado Sentado', 'Antebraço', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione um banco na frente de uma polia baixa com barra ou Barra W.
Afaste o banco o suficiente para que, ao trazer a barra até as coxas, haja tensão no cabo.
Segure a barra com as duas mãos em pegada supinada (palmas para cima) na largura dos ombros.
Recue e sente-se no banco com os pés na largura dos ombros, firmemente apoiados no chão.
Incline-se para frente e apoie os antebraços sobre as coxas com o dorso dos pulsos sobre os joelhos. Essa é a posição inicial.
Baixe a barra o máximo possível, inspirando e mantendo a pegada firme.
Rosque a barra o mais alto possível, contraindo os antebraços. Dica: apenas o pulso deve se mover; não os antebraços.
Após a contração de um segundo no topo, retorne à posição inicial inspirando.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Seated_Two-Arm_Palms-Up_Low-Pulley_Wrist_Curl'),
  ('Desenvolvimento Gangorra (Desenvolvimento Lateral Alternado)', 'Ombros', ARRAY['Abdômen','Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Pegue um halter em cada mão e fique em pé.
Limpe (eleve) os halteres até a altura dos ombros e gire os pulsos de modo que as palmas fiquem voltadas para você, como na posição inicial do Desenvolvimento Arnold. Essa é a posição inicial.
Comece estendendo o braço esquerdo acima da cabeça, girando o pulso para que a palma fique voltada para frente ao subir. Os cotovelos devem abrir durante a elevação. Simultaneamente, incline o tronco para o lado oposto (direito). Dica: o movimento deve parecer que você está tentando alcançar algo acima e à direita, mas com o braço esquerdo. Expire durante o movimento.
Ao atingir o topo com o braço estendido e o tronco inclinado para a direita, inspire. Em seguida, inicie o movimento para o lado esquerdo.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'See-Saw_Press_Alternating_Side_Press'),
  ('Remada Shotgun na Polia', 'Costas', ARRAY['Bíceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Encaixe um pegador simples na polia baixa.
Após selecionar a carga, afaste-se alguns passos com uma postura dividida e ampla. O braço deve estar estendido e o ombro projetado para frente. Essa é a posição inicial.
Execute o movimento retraindo o ombro e flexionando o cotovelo. Ao puxar, supine o pulso, girando a palma para cima.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Shotgun_Row'),
  ('Círculos de Ombro', 'Ombros', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Com os ombros relaxados e os braços soltos ao lado do corpo (ou no colo se estiver sentado), faça círculos suaves com os ombros: para frente, para cima, para trás e para baixo.
Inverta a direção. Você pode fazer o exercício alternando os ombros ou com os dois ao mesmo tempo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Shoulder_Circles'),
  ('Desenvolvimento com Elástico', 'Ombros', ARRAY['Tríceps']::text[], 'Elástico', 'Força', 'Iniciante', 'Fique em pé sobre um elástico de modo que a tensão comece com os braços estendidos. Segure as alças e eleve-as até a altura dos ombros, uma de cada lado.
Gire os pulsos para que as palmas fiquem voltadas para frente. Os cotovelos devem estar flexionados, com os braços alinhados ao tronco. Essa é a posição inicial.
Ao expirar, empurre as alças para cima até que os braços estejam totalmente estendidos acima da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Shoulder_Press_-_With_Bands'),
  ('Elevação de Ombros', 'Ombros', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Relaxe os braços ao lado do corpo e eleve os ombros em direção às orelhas, depois baixe-os.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Shoulder_Raise'),
  ('Alongamento de Ombro', 'Ombros', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Estenda o braço esquerdo através do corpo, mantendo-o reto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Shoulder_Stretch'),
  ('Alongamento Lateral no Chão', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite-se sobre o lado esquerdo, flexionando o joelho esquerdo à frente para estabilizar o tronco (use também os músculos abdominais para se manter firme).
Estenda a perna direita e apoie o pé direito no chão atrás da perna esquerda. Estenda o braço direito acima da cabeça e puxe suavemente o pulso direito para alongar todo o lado direito do corpo. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side-Lying_Floor_Stretch'),
  ('Prancha Lateral', 'Abdômen', ARRAY['Ombros']::text[], 'Corpo', 'Força', 'Iniciante', '', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Bridge'),
  ('Salto Lateral com Sprint', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique ao lado de um cone ou obstáculo.
Inicie o exercício saltando lateralmente sobre o obstáculo e, ao pousar, ressalte imediatamente para voltar à posição inicial.
Execute os saltos pelo número de repetições prescrito o mais rápido possível e, ao pousar o último salto, faça um sprint curto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Hop-Sprint'),
  ('Canivete Lateral', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', '', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Jackknife'),
  ('Elevação Lateral com Halteres', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue dois halteres e fique em pé com o tronco ereto e os halteres ao lado do corpo, com as palmas voltadas para você. Essa é a posição inicial.
Mantendo o tronco estático (sem balançar), eleve os halteres lateralmente com leve flexão dos cotovelos e as mãos levemente inclinadas para frente como se estivesse despejando água em um copo. Suba até os braços ficarem paralelos ao chão. Expire durante o movimento e faça uma pausa de um segundo no topo.
Baixe os halteres lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Lateral_Raise'),
  ('Elevação Lateral para Elevação Frontal com Halteres', 'Ombros', ARRAY['Costas']::text[], 'Haltere', 'Força', 'Iniciante', 'Em pé, segure um par de halteres ao lado do corpo. Essa é a posição inicial.
Mantendo os cotovelos levemente flexionados, eleve os pesos diretamente à frente até a altura dos ombros, evitando qualquer balanço ou compensação.
No topo do movimento, afaste os pesos para os lados, mantendo os braços estendidos.
Baixe os pesos com controle.
Na próxima repetição, eleve os pesos à frente até a altura dos ombros e então mova-os lateralmente para os lados.
Baixe os pesos até a posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Laterals_to_Front_Raise'),
  ('Elevação Lateral de Perna', 'Quadríceps', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique ao lado de uma cadeira que pode servir de apoio. Equilibre-se em uma perna. Essa é a posição inicial.
Mantendo a perna estendida, eleve-a o máximo possível para o lado e balance-a de volta, deixando-a cruzar à frente da perna de apoio.
Repita esse movimento de balanço 5 a 10 vezes, aumentando a amplitude progressivamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Leg_Raises'),
  ('Alongamento de Virilha Deitado de Lado', 'Quadríceps', ARRAY['Posterior']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Deite-se sobre o lado direito e flexione o joelho direito à frente para estabilizar o tronco.
Apoie a cabeça na mão ou no ombro direito. Eleve a perna esquerda e segure-a pelo joelho (mais fácil) ou pelo pé (mais difícil).
Puxe o joelho esquerdo em direção ao ombro esquerdo e, ao mesmo tempo, pressione o pé ou o joelho em direção ao chão. Para intensificar o alongamento, estenda a perna esquerda. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Lying_Groin_Stretch'),
  ('Alongamento Lateral de Pescoço', 'Ombros', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Com os ombros relaxados, incline suavemente a cabeça em direção ao ombro.
Aprofunde o alongamento com uma leve tração na lateral da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Neck_Stretch'),
  ('Salto Longo Lateral em Pé', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Fique em pé com os pés na largura dos quadris em postura atlética. Cabeça e peito elevados, joelhos e quadris levemente flexionados. Essa é a posição inicial.
Inclinando para a direita, estenda quadris, joelhos e tornozelos para saltar. Use os braços para impulsionar o movimento e salte o mais longe possível para a direita.
Pouse voltado para a mesma direção com os pés na largura dos quadris, absorvendo o impacto pela parte inferior do corpo.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Standing_Long_Jump'),
  ('Barra Fixa Lateral Alternada', 'Costas', ARRAY['Bíceps','Antebraço','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Segure a barra de pull-up com as palmas voltadas para frente em pegada aberta.
Com os braços estendidos segurando a barra em pegada aberta, incline o tronco para trás cerca de 30 graus, criando uma curvatura na lombar e projetando o peito para frente. Essa é a posição inicial.
Puxe o tronco para cima inclinando para o lado esquerdo até a barra quase tocar a parte superior do peito, puxando os ombros e os braços para baixo e para trás. Expire durante essa fase. Dica: concentre-se em contrair os músculos das costas ao atingir a posição final. O tronco deve se mover no espaço sem balançar; apenas os braços se movem. Os antebraços servem somente para segurar a barra.
Após um segundo de contração, inspire ao retornar à posição inicial.
Agora puxe o tronco para cima inclinando para o lado direito até a barra quase tocar a parte superior do peito, puxando os ombros e os braços para baixo e para trás. Expire durante essa fase. Dica: concentre-se em contrair os músculos das costas ao atingir a posição final. O tronco deve se mover no espaço sem balançar; apenas os braços se movem. Os antebraços servem somente para segurar a barra.
Após um segundo de contração, inspire ao retornar à posição inicial.
Repita os passos 3 a 6 até completar o número prescrito de repetições para cada lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_To_Side_Chins'),
  ('Tração Lateral de Punho', 'Ombros', ARRAY['Antebraço','Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Este alongamento funciona melhor em pé. Cruze o braço esquerdo pela frente do corpo e segure o pulso esquerdo com a mão direita na altura dos quadris. Comece com o braço esquerdo levemente flexionado.
Lentamente, estenda, puxe e eleve o braço até a altura dos ombros. Sinta o alongamento originar-se nas costas, não nos ombros, e não force demais a articulação do ombro. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_Wrist_Pull'),
  ('Shuffle Lateral no Step', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique ao lado do step com o pé esquerdo apoiado no centro dele.
Para começar, salte para o outro lado do step, pousando com o pé direito em cima e o esquerdo no chão. Use os braços para auxiliar o movimento.
Continue se deslocando de um lado para o outro sobre o step.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Side_to_Side_Box_Shuffle'),
  ('Crucifixo Unilateral na Polia', 'Peito', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Ajuste as polias para a posição alta, selecione a carga e segure um pegador em cada mão.
Dê um passo à frente entre as polias com os braços estendidos à frente e as mãos unidas. Cabeça e peito elevados, tronco levemente inclinado para frente e pés alternados. Essa é a posição inicial.
Mantendo o braço esquerdo fixo, permita que o braço direito se abra para o lado, mantendo leve flexão no cotovelo. O braço direito deve ficar perpendicular ao corpo, aproximadamente na altura dos ombros.
Retorne o braço à posição inicial, puxando a mão de volta à linha central do corpo.
Segure um segundo na posição inicial e repita o movimento no lado oposto. Continue alternando pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Arm_Cable_Crossover'),
  ('Jammer Linear Unilateral', 'Ombros', ARRAY['Peito','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione uma barra no landmine ou ancore-a com segurança em um canto. Carregue a barra com a carga adequada.
Levante a barra do chão até a altura do ombro com uma ou as duas mãos. Adote uma postura ampla. Essa é a posição inicial.
Execute o movimento estendendo o cotovelo e empurrando o peso para cima. Mova-se com explosividade, estendendo completamente quadris e joelhos para gerar força máxima.
Retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Arm_Linear_Jammer'),
  ('Flexão Unilateral', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Intermediário', 'Deite-se no chão e posicione-se apoiando o peso nos dedos dos pés e em um braço. O braço de trabalho deve estar diretamente abaixo do ombro, totalmente estendido. As pernas ficam estendidas e, neste exercício, pode ser necessária uma base mais larga, com os pés afastados além do normal.
Mantenha boa postura e coloque a mão livre atrás das costas. Essa é a posição inicial.
Desça flexionando o cotovelo até tocar o chão.
Desça de forma controlada e inverta o movimento, estendendo o braço para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Arm_Push-Up'),
  ('Exercício de Sprint com Cone Único', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Este exercício desenvolve rapidez dos pés. Você precisa de apenas um cone. Comece ao lado do cone com um braço para frente e outro para trás.
Pique os pés o mais rápido possível, balançando os braços. Circule o cone mantendo os joelhos elevados e os pés com ação vigorosa.
Descanse após três voltas ao redor do cone.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Cone_Sprint_Drill'),
  ('Agachamento Unilateral no Step Alto', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Outro', 'Força', 'Iniciante', 'Posicione um step no rack e fixe uma faixa ou corda acima do step.
Em pé na frente do step, suba nele com uma perna até ficar totalmente em pé, deixando a outra perna suspensa. Segure a faixa para equilíbrio.
Continue subindo e descendo com a mesma perna antes de trocar para o lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Leg_High_Box_Squat'),
  ('Progressão de Saltos Unilaterais', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Organize uma fileira de cones à sua frente. Assuma uma postura relaxada equilibrando-se em uma perna e eleve o joelho da outra perna. Essa é a posição inicial.
Salte para frente, impulsionando e pousando com a mesma perna sobre o cone.
Use um salto com contramovimento para ir de cone a cone.
Ao final, volte pelo caminho usando a outra perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Leg_Hop_Progression'),
  ('Salto Lateral Unilateral', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique ao lado de um cone ou obstáculo. Para assumir a posição inicial, equilibre-se em uma perna com o joelho levemente flexionado.
Execute um salto com contramovimento para pular lateralmente sobre o cone.
Pouse na mesma perna e imediatamente ressalte, pulando de volta à posição inicial.
Continue saltando de um lado para o outro.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Leg_Lateral_Hop'),
  ('Cadeira Extensora Unilateral', 'Quadríceps', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina e ajuste-a para a posição correta. O apoio deve estar contra a parte inferior da canela, sem tocar o tornozelo. Ajuste o assento de modo que o ponto de pivô fique alinhado com o joelho. Selecione um peso adequado para o seu nível.
Mantendo uma boa postura, estenda completamente uma perna, fazendo uma pausa no topo do movimento.
Retorne à posição inicial sem deixar o peso parar, mantendo a tensão no músculo.
Repita pelo número desejado de repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Leg_Leg_Extension'),
  ('Salto com Passada Unilateral', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique de lado a um step com o pé interno apoiado sobre ele, próximo à borda.
Inicie balançando os braços para cima enquanto empurra com a perna que está no step, saltando o mais alto possível. Tente elevar o joelho oposto.
Aterrisse na mesma posição inicial, usando a perna interna para absorver o impacto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single-Leg_Stride_Jump'),
  ('Elevação com Halter Único', 'Ombros', ARRAY['Antebraço','Costas']::text[], 'Haltere', 'Força', 'Iniciante', 'Com uma postura aberta, segure um halter com ambas as mãos pela cabeça do halter, e não pelo cabo. Os braços devem estar estendidos e pendendo na altura da cintura. Esta é a posição inicial.
Eleve o peso até acima da altura dos ombros, mantendo os braços estendidos. O tronco e o quadril devem permanecer estáticos durante todo o movimento.
Retorne à posição inicial e repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single_Dumbbell_Raise'),
  ('Chute no Glúteo Unilateral', 'Quadríceps', ARRAY['Panturrilha','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Comece em pé sobre uma perna, com o joelho dobrado elevado. Esta é a posição inicial.
Usando um salto de contramovimento, impulse-se para cima estendendo o quadril, o joelho e o tornozelo da perna apoiada.
Imediatamente flexione o joelho e tente tocar o glúteo com o calcanhar da perna que saltou.
Retorne a perna para uma posição parcialmente dobrada abaixo do quadril e aterrisse. A perna oposta deve permanecer relativamente na mesma posição durante o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single_Leg_Butt_Kick'),
  ('Elevação de Quadril Unilateral', 'Glúteos', ARRAY['Posterior']::text[], 'Corpo', 'Força', 'Iniciante', 'Deite no chão com os pés apoiados e os joelhos dobrados.
Levante uma perna do chão, puxando o joelho em direção ao peito. Esta é a posição inicial.
Execute o movimento empurrando com o calcanhar, estendendo o quadril para cima e elevando o glúteo do chão.
Estenda o máximo possível, faça uma pausa e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single_Leg_Glute_Bridge'),
  ('Impulso Unilateral no Step', 'Quadríceps', ARRAY['Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Fique em pé no chão com um pé apoiado sobre o step, com o calcanhar próximo à borda.
Empurre com o pé que está no step, tentando ganhar o máximo de altura possível estendendo o quadril e o joelho.
Aterrisse com o mesmo pé sobre o step, retornando o outro pé à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Single_Leg_Push-off'),
  ('Abdominal Completo', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite no chão posicionando os pés sob algo fixo ou pedindo a um parceiro que os segure. As pernas devem estar dobradas nos joelhos.
Coloque as mãos atrás da cabeça e entrelace os dedos. Esta é a posição inicial.
Eleve o tronco até formar um V imaginário com as coxas. Expire ao executar essa parte do exercício.
Ao sentir a contração por um segundo, abaixe o tronco de volta à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sit-Up'),
  ('Agachamento Sentado', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com os pés na largura dos ombros. Esta é a posição inicial.
Inicie o movimento flexionando os joelhos e o quadril, recuando o quadril para trás.
Continue até agachar parcialmente, mantendo-se acima do paralelo, e reverta rapidamente o movimento até retornar à posição inicial. Repita por 5 a 10 repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sit_Squats'),
  ('Patinação', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Intermediário', 'A patinação no gelo ou em linha é uma atividade divertida que pode ser eficaz para melhorar o condicionamento cardiorrespiratório e a resistência muscular. Exige equilíbrio e coordenação razoáveis. É necessário aprender o básico da patinação, incluindo como fazer curvas e parar, e usar equipamentos de proteção para evitar lesões.
Você pode patinar em um ritmo confortável por 30 minutos seguidos. Para um desafio cardiovascular, faça intervalos: patine em alta velocidade por 2 minutos a cada 5 minutos, usando os 3 minutos restantes para se recuperar. Uma pessoa de 68 kg normalmente queima cerca de 175 calorias em 30 minutos patinando em ritmo confortável, semelhante a uma caminhada acelerada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Skating'),
  ('Arrasto de Trenó com Colete', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Força', 'Iniciante', 'Carregue o trenó com o peso desejado e prenda a correia de tração. Você pode puxar por alças, usar um colete ou prender a correia a um cinto de levantamento.
Independentemente de puxar para frente ou para trás, incline o corpo na direção do deslocamento e avance estendendo o quadril e os joelhos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sled_Drag_-_Harness'),
  ('Caminhada Retrógrada com Trenó Acima da Cabeça', 'Ombros', ARRAY['Panturrilha','Costas','Quadríceps']::text[], 'Outro', 'Força', 'Iniciante', 'Prenda duas alças ao trenó conectadas por uma corda ou corrente. Carregue o trenó com um peso leve.
Fique de frente para o trenó e recue até que haja alguma tensão na linha. Segure as mãos diretamente acima da cabeça com os cotovelos estendidos. Esta é a posição inicial.
Caminhe de costas mantendo os braços elevados acima da cabeça. Evite movimentos bruscos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sled_Overhead_Backward_Walk'),
  ('Extensão de Tríceps Acima da Cabeça com Trenó', 'Tríceps', ARRAY[]::text[], 'Outro', 'Força', 'Iniciante', 'Prenda duas alças ao trenó usando uma corrente ou corda. Carregue o trenó com um peso adequado.
De costas para o trenó, afaste-se até haver tensão na linha. Eleve as mãos acima da cabeça mantendo-as juntas com as palmas voltadas uma para a outra. Os cotovelos devem estar apontados para cima e flexionados. Esta é a posição inicial.
Estenda os cotovelos para retificar os braços. Certifique-se de que a parte superior do braço permaneça fixa para isolar o tríceps.
Na extensão completa, dê um passo à frente para eliminar a folga da linha. Você pode manter os pés alternados para mais estabilidade.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sled_Overhead_Triceps_Extension'),
  ('Empurro de Trenó', 'Quadríceps', ARRAY['Panturrilha','Peito','Glúteos','Posterior','Tríceps']::text[], 'Outro', 'Força', 'Iniciante', 'Carregue o trenó com o peso desejado.
Adote uma postura atlética, inclinando-se sobre o trenó com os braços totalmente estendidos e segurando as alças. Empurre o trenó o mais rápido possível, focando em estender o quadril e os joelhos para fortalecer a cadeia posterior.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sled_Push'),
  ('Crucifixo Invertido com Trenó', 'Ombros', ARRAY[]::text[], 'Outro', 'Força', 'Iniciante', 'Prenda duas alças ao trenó conectadas por uma corda ou corrente. Carregue o trenó com um peso leve.
Fique de frente para o trenó e recue até que haja tensão na linha. Segure ambas as alças na extensão dos braços na altura da cintura. Dobre levemente os joelhos e mantenha o peito e a cabeça eretos. Esta é a posição inicial.
Sem flexionar os cotovelos, puxe as alças para cima e para fora, executando um crucifixo invertido com alguma rotação externa. As palmas das mãos devem estar voltadas para a frente durante o movimento.
Retorne à posição inicial, dando alguns passos para trás para eliminar a folga da linha.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sled_Reverse_Flye'),
  ('Remada com Trenó', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Iniciante', 'Prenda duas alças ao trenó conectadas por uma corda ou corrente. Carregue o trenó com um peso adequado. Fique de frente para o trenó e recue até que haja tensão na linha.
Com uma alça em cada mão, dobre levemente os joelhos, mantenha a cabeça e o peito eretos e comece com os braços estendidos.
Para iniciar o movimento, flexione os cotovelos enquanto retrai as escápulas, puxando o trenó em sua direção.
Dê um ou dois passos para trás para criar tensão na linha e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sled_Row'),
  ('Golpes com Marreta', 'Abdômen', ARRAY['Panturrilha','Antebraço','Costas','Ombros']::text[], 'Outro', 'Cardio', 'Iniciante', 'Você vai precisar de um pneu e de uma marreta para este exercício. Posicione-se de frente para o pneu, a cerca de 60 cm de distância, com os pés alternados. Segure a marreta.
Se você for destro, a mão esquerda deve estar na base do cabo e a mão direita mais próxima da cabeça da marreta.
Ao levantar a marreta, a mão direita desliza em direção à cabeça; ao descer, a mão direita desce para encontrar a esquerda. Bata com força máxima contra o pneu. Controle o rebote da marreta no pneu.
Repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sledgehammer_Swings'),
  ('Elevação de Ombros Inclinada no Smith', 'Ombros', ARRAY['Peito']::text[], 'Barra', 'Força', 'Iniciante', 'Posicione um banco inclinado sob a máquina Smith. Ajuste a barra em uma altura que você consiga alcançar deitado com os braços quase totalmente estendidos. Com o peso selecionado, deite no banco inclinado e certifique-se de que os ombros estejam alinhados diretamente sob a barra.
Com uma pegada pronada (palmas para frente) na largura dos ombros, retire a barra do suporte e segure-a diretamente acima de você com uma leve flexão nos cotovelos. Esta é a posição inicial.
Ao expirar, eleve a barra até os braços ficarem totalmente estendidos. A contração deve ser sentida na região dos ombros.
Após uma pausa de um segundo, abaixe a barra à posição inicial enquanto inspira.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, coloque a barra de volta no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Incline_Shoulder_Raise'),
  ('Encolhimento de Ombros atrás das Costas no Smith', 'Costas', ARRAY['Ombros']::text[], 'Máquina', 'Força', 'Iniciante', 'Com a barra na altura das coxas, carregue um peso adequado.
Posicione-se de costas para a barra, adotando uma pegada pronada na largura dos ombros, e destrave o peso. Fique em pé com a cabeça e o peito eretos e os braços estendidos. Esta é a posição inicial.
Inicie o movimento encolhendo os ombros em linha reta para cima. Não flexione os braços nem os punhos durante o movimento.
Após uma breve pausa, retorne o peso à posição inicial.
Repita pelo número de repetições desejado antes de travar a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Behind_the_Back_Shrug'),
  ('Supino no Smith', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco plano sob a máquina Smith. Ajuste a barra em uma altura que você consiga alcançar deitado com os braços quase totalmente estendidos. Com o peso selecionado, deite no banco plano. Com uma pegada pronada mais larga que a largura dos ombros, destrave a barra e segure-a diretamente acima de você com os braços travados. Esta é a posição inicial.
Ao inspirar, desça lentamente até sentir a barra no meio do peito.
Após uma pausa de um segundo, empurre a barra de volta à posição inicial ao expirar, usando os músculos do peito. Trave os braços na posição contraída, segure por um segundo e volte a descer lentamente. Dica: a descida deve demorar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, trave a barra de volta no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Bench_Press'),
  ('Remada Curvada no Smith', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a barra da máquina Smith a uma altura de cerca de 5 cm abaixo dos joelhos.
Dobre levemente os joelhos e incline o tronco para frente a partir da cintura, mantendo as costas retas, até ficar quase paralelo ao chão. Mantenha a cabeça erguida.
Segure a barra com pegada pronada (sobremanual) e destrave-a do Smith. Deixe-a pendurada diretamente à sua frente com os braços estendidos perpendicularmente ao chão e ao tronco. Esta é a posição inicial.
Mantendo o tronco estático, puxe a barra ao expirar, mantendo os cotovelos próximos ao corpo e sem usar o antebraço para forçar, apenas para segurar o peso. No ponto de contração máxima, aperte os músculos das costas e segure por um segundo.
Abaixe lentamente o peso à posição inicial ao inspirar.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Bent_Over_Row'),
  ('Elevação de Panturrilha no Smith', 'Panturrilha', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Coloque um bloco ou anilha no chão sob a barra do Smith. Ajuste a barra na altura que melhor se encaixa à sua estatura. Com a barra e a plataforma no lugar certo, suba no bloco com as plantas dos pés e posicione a barra na parte posterior dos ombros.
Segure a barra com ambas as mãos voltadas para frente. Gire a barra para destravar. Esta é a posição inicial.
Eleve os calcanhares o máximo possível empurrando com as plantas dos pés, contraindo a panturrilha no topo. Os joelhos devem permanecer estendidos. Segure a posição contraída por um segundo antes de descer.
Retorne lentamente à posição inicial ao inspirar, abaixando os calcanhares.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Calf_Raise'),
  ('Supino com Pegada Fechada no Smith', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco plano sob a máquina Smith. Ajuste a barra em uma altura que você consiga alcançar deitado com os braços quase totalmente estendidos. Com o peso selecionado, deite no banco plano. Usando uma pegada fechada e pronada (palmas para frente) na largura dos ombros, destrave a barra e segure-a diretamente acima de você com os braços travados. Esta é a posição inicial.
Ao inspirar, desça lentamente até sentir a barra no meio do peito. Ao contrário do supino convencional, mantenha os cotovelos sempre próximos ao tronco para maximizar o trabalho do tríceps.
Após uma pausa de um segundo, empurre a barra de volta à posição inicial ao expirar, usando os músculos do tríceps. Trave os braços na posição contraída, segure por um segundo e volte a descer lentamente. Dica: a descida deve demorar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, trave a barra de volta no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Close-Grip_Bench_Press'),
  ('Supino Declinado no Smith', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco declinado no suporte de modo que a barra fique acima do peito. Carregue um peso adequado e deite no banco.
Gire a barra para destravar e estenda totalmente os braços. As costas devem estar levemente arqueadas e as escápulas retraídas. Esta é a posição inicial.
Inicie o movimento flexionando os braços, descendo a barra até o peito.
Faça uma breve pausa e empurre o peso de volta à posição inicial estendendo os braços.
Após completar o número desejado de repetições, gire a barra para travá-la no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Decline_Press'),
  ('Clean de Potência Suspenso no Smith', 'Posterior', ARRAY['Glúteos','Costas','Quadríceps','Ombros']::text[], 'Máquina', 'Força', 'Intermediário', 'Posicione a barra na altura dos joelhos e carregue um peso adequado.
Adote uma pegada pronada mais larga que a largura dos ombros e destrave a barra do Smith. Os braços devem estar totalmente estendidos com a cabeça e o peito erguidos. Os cotovelos devem estar apontados para fora com os ombros para trás e para baixo. O quadril deve estar recuado, carregando a tensão nos isquiotibiais. Esta é a posição inicial.
Inicie o movimento estendendo o quadril e os joelhos de forma explosiva, acelerando em direção à barra. Mantenha os braços estendidos durante essa fase do movimento.
Na extensão total, redobre o quadril e os joelhos para baixar a posição de recepção.
Permita que os braços flexionem nesse momento, girando os cotovelos ao redor da barra para recebê-la nos ombros.
Estenda o quadril e os joelhos para ficar em pé com a barra encaixada nos ombros, completando o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Hang_Power_Clean'),
  ('Elevação de Quadril no Smith', 'Abdômen', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco no suporte e carregue a barra com um peso adequado. Deite no banco, apoiando a sola dos pés contra a barra. Destrave a barra e estenda as pernas, usando as mãos para ajudar se necessário. Para mais estabilidade, segure as laterais da máquina Smith. Esta é a posição inicial.
Inicie o movimento rotacionando a pelve e flexionando a coluna para elevar o quadril do banco. Mantenha uma leve flexão nos joelhos durante todo o movimento.
Após uma breve pausa, retorne o quadril ao banco.
Repita pelo número de repetições desejado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Hip_Raise'),
  ('Supino Inclinado no Smith', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco inclinado sob a máquina Smith. Ajuste a barra em uma altura que você consiga alcançar deitado com os braços quase totalmente estendidos. Com o peso selecionado, deite no banco inclinado e certifique-se de que a parte superior do peito esteja alinhada com a barra. Com uma pegada pronada (palmas para frente) mais larga que a largura dos ombros, destrave a barra e segure-a diretamente acima de você com os braços travados. Esta é a posição inicial.
Ao inspirar, desça lentamente até sentir a barra na parte superior do peito.
Após uma pausa de um segundo, empurre a barra de volta à posição inicial ao expirar, usando os músculos do peito. Trave os braços na posição contraída, segure por um segundo e volte a descer lentamente. Dica: a descida deve demorar pelo menos o dobro do tempo da subida.
Repita o movimento pelo número de repetições prescrito.
Ao terminar, coloque a barra de volta no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Incline_Bench_Press'),
  ('Leg Press no Smith', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Intermediário', 'Posicione a barra do Smith a cerca de 60 cm do chão, apoiada nos batentes de segurança. Carregue a barra com um peso adequado e deite embaixo dela. Coloque o meio dos pés na barra e traga os joelhos em direção ao peito. Esta é a posição inicial.
Inicie o movimento empurrando com os pés para mover a barra para cima, estendendo o quadril e os joelhos. Não trave os joelhos.
No topo do movimento, faça uma breve pausa antes de retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Leg_Press'),
  ('Remada Alta Unilateral no Smith', 'Ombros', ARRAY['Bíceps','Costas']::text[], 'Máquina', 'Força', 'Iniciante', 'Com a barra na altura das coxas, carregue um peso adequado.
Adote uma pegada aberta na barra, destrave o peso e retire a mão livre da barra. O braço deve estar estendido enquanto você fica em pé com a cabeça e o peito erguidos. Esta é a posição inicial.
Inicie o movimento flexionando o cotovelo, elevando a parte superior do braço com o cotovelo apontado para fora. Continue até a parte superior do braço ficar paralela ao chão.
Após uma breve pausa, retorne o peso à posição inicial.
Repita pelo número de repetições desejado antes de travar a barra no suporte.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_One-Arm_Upright_Row'),
  ('Desenvolvimento Militar no Smith', 'Ombros', ARRAY['Tríceps']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco plano (de preferência com encosto) sob a máquina Smith. Ajuste a barra em uma altura que, quando sentado, os braços precisem estar quase totalmente estendidos para alcançá-la.
Com a altura correta, sente-se levemente atrás da barra de modo que haja uma linha reta imaginária da ponta do nariz até a barra. Os pés devem estar firmes no chão. Segure a barra com as palmas voltadas para frente, destrave-a e erga-a até os braços estarem totalmente estendidos. Esta é a posição inicial.
Abaixe lentamente a barra até o nível do queixo enquanto inspira.
Empurre a barra de volta à posição inicial usando os ombros enquanto expira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Overhead_Shoulder_Press'),
  ('Agachamento Pistol no Smith', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Intermediário', 'Ajuste a barra na altura que melhor corresponde à sua estatura. Passe por baixo dela e posicione a barra na parte posterior dos ombros, levemente abaixo do pescoço.
Segure a barra com ambas as mãos voltadas para frente, destrave-a e tire-a do suporte estendendo as pernas.
Avance um pé cerca de 30 cm à frente da barra. Estenda a outra perna à sua frente, mantendo-a fora do chão. Olhe sempre para a frente e mantenha a coluna neutra ou levemente arqueada. Esta é a posição inicial.
Mantendo uma boa postura, desça flexionando o joelho e o quadril, indo o mais fundo que a mobilidade permitir.
Faça uma breve pausa no final e retorne à posição inicial empurrando com o calcanhar, estendendo o joelho e o quadril.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Pistol_Squat'),
  ('Elevação Reversa de Panturrilha no Smith', 'Panturrilha', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a barra do Smith à sua altura e posicione uma plataforma elevada diretamente sob ela.
Fique em pé na plataforma com os calcanhares fixos sobre ela e as plantas dos pés estendendo-se para fora. Mantenha os pés voltados para frente, na largura dos ombros.
Posicione os ombros sob a barra mantendo o posicionamento dos pés descrito e empurre a barra para cima estendendo o quadril e os joelhos até o tronco estar ereto. Os joelhos devem ter uma leve flexão, nunca travados. Esta é a posição inicial. Dica: a barra nas costas é apenas para equilíbrio.
Eleve as plantas dos pés ao expirar, estendendo os dedos o mais alto possível e contraindo a panturrilha. Certifique-se de que o joelho permaneça estático o tempo todo, sem nenhuma dobra. Segure a posição contraída por um segundo antes de descer.
Desça lentamente à posição inicial ao inspirar, abaixando as plantas dos pés e os dedos.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Reverse_Calf_Raises'),
  ('Agachamento no Smith', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a barra na altura que melhor corresponde à sua estatura. Com a barra carregada, passe por baixo dela e posicione a parte posterior dos ombros (levemente abaixo do pescoço) sob ela.
Segure a barra com ambas as mãos voltadas para frente, destrave-a e retire-a do suporte empurrando com as pernas e endireitando o tronco ao mesmo tempo.
Posicione as pernas na largura dos ombros com os dedos levemente apontados para fora. Mantenha a cabeça sempre erguida e as costas retas. Esta é a posição inicial.
Desça lentamente flexionando os joelhos com uma postura ereta e a cabeça erguida. Continue até o ângulo entre a coxa e a panturrilha ficar levemente abaixo de 90 graus, ou seja, até as coxas ficarem abaixo do paralelo. Inspire durante essa fase. Dica: se executar corretamente, a frente dos joelhos deve formar uma linha reta imaginária com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha, você está sobrecarregando a articulação.
Suba empurrando o chão com os calcanhares ao expirar, estendendo as pernas e retornando à posição inicial.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Squat'),
  ('Levantamento Terra com Pernas Rígidas no Smith', 'Posterior', ARRAY['Glúteos','Costas']::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a barra do Smith na altura do meio das coxas. Com a barra carregada, segure-a com uma pegada pronada (palmas para frente) na largura dos ombros. Use straps de pulso se estiver usando carga elevada.
Erga a barra estendendo totalmente os braços enquanto mantém as costas retas. Fique em pé com o tronco ereto e os pés na largura dos ombros ou mais fechados. Os joelhos devem ter uma leve flexão. Esta é a posição inicial.
Mantendo os joelhos estáticos, baixe a barra em direção ao dorso dos pés inclinando-se na cintura com as costas retas. Continue avançando como se fosse pegar algo no chão até sentir o alongamento nos isquiotibiais. Expire durante esse movimento.
Comece a elevar o tronco assim que sentir o alongamento nos isquiotibiais, estendendo o quadril e a cintura até retornar à posição inicial. Inspire durante esse movimento.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Stiff-Legged_Deadlift'),
  ('Remada Alta no Smith', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a barra do Smith na altura do meio das coxas. Com a barra carregada, segure-a com uma pegada pronada (palmas para frente) na largura dos ombros. Use straps de pulso se estiver usando carga elevada.
Erga a barra e estenda totalmente os braços com as costas retas. Os cotovelos devem ter uma leve flexão. Esta é a posição inicial.
Use os ombros laterais para elevar a barra ao expirar. Mantenha a barra próxima ao corpo durante o movimento. Continue subindo até ela quase tocar o queixo. Os cotovelos devem guiar o movimento, sempre mais altos que os antebraços. Mantenha o tronco estático e faça uma pausa de um segundo no topo.
Abaixe a barra lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Machine_Upright_Row'),
  ('Agachamento Búlgaro Unilateral no Smith', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Iniciante', 'Posicione um banco plano a 60–90 cm atrás da máquina Smith. Ajuste a barra na altura que melhor corresponde à sua estatura. Com a barra carregada, passe por baixo dela e posicione a parte posterior dos ombros (levemente abaixo do pescoço) sob ela.
Segure a barra com ambas as mãos voltadas para frente, destrave-a e retire-a do suporte empurrando com as pernas e endireitando o tronco ao mesmo tempo.
Posicione uma perna levemente à frente da barra e estenda a outra perna para trás, apoiando o dorso do pé no banco. Esta é a posição inicial.
Desça lentamente flexionando o joelho com postura ereta e cabeça erguida. Continue até o ângulo entre a coxa e a panturrilha ficar levemente abaixo de 90 graus. Inspire durante essa fase. Dica: o joelho da frente deve fazer uma linha reta imaginária com os dedos do pé, perpendicular à frente. Se o joelho ultrapassar essa linha, você está sobrecarregando a articulação.
Suba empurrando o chão principalmente com o calcanhar ao expirar, estendendo a perna e retornando à posição inicial.
Repita pelo número de repetições recomendado.
Troque as pernas e repita o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Smith_Single-Leg_Split_Squat'),
  ('Arranco', 'Quadríceps', ARRAY['Bíceps','Glúteos','Posterior','Costas','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione os pés na largura dos ombros com a barra apoiada logo acima da junção entre os dedos e o restante do pé.
Com pegada pronada (palmas para baixo), dobre os joelhos e, mantendo as costas retas, segure a barra com uma pegada bem mais larga que a largura dos ombros. Abaixe o quadril como se fosse sentar em uma cadeira. Esta é a posição inicial.
Comece a empurrar o chão com os pés como se fosse uma plataforma em movimento e levante a barra simultaneamente, mantendo-a próxima às pernas.
Quando a barra atingir o meio das coxas, empurre o chão com as pernas e eleve o corpo a uma extensão completa de forma explosiva.
Encolha os ombros em um movimento de shrug enquanto sobe a barra, levando os cotovelos para fora e para cima, mantendo-os acima da barra pelo maior tempo possível.
Em um movimento rápido e poderoso, posicione o corpo sob a barra quando ela atingir uma altura suficiente para ser controlada, descendo e travando os braços para segurar a barra acima da cabeça em posição de agachamento.
Finalize o movimento levantando-se da posição de agachamento. Ao final do arranco, ambos os pés devem estar alinhados e os braços totalmente estendidos sustentando a barra acima da cabeça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Snatch'),
  ('Equilíbrio do Arranco', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com os pés na posição de puxada, a barra apoiada na parte posterior dos ombros e as mãos na pegada larga de arranco.
Dê um breve afundo e extensão dos joelhos para impulsionar a barra e agache agressivamente, transitando os pés para a posição de recepção.
Receba a barra com os braços travados acima da cabeça próximo ao fundo do agachamento. O tronco deve permanecer vertical com o quadril entre as pernas.
Continue descendo até a profundidade máxima e retorne à posição em pé. Abaixe o peso com cuidado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Snatch_Balance'),
  ('Levantamento Terra de Arranco', 'Posterior', ARRAY['Antebraço','Glúteos','Costas','Quadríceps']::text[], 'Barra', 'Força', 'Intermediário', 'O levantamento terra de arranco fortalece a primeira fase do arranco. Comece com uma pegada larga de arranco com a barra na plataforma. Os pés devem estar diretamente sob o quadril com os dedos voltados para fora. Agache até a barra mantendo as costas em extensão absoluta e a cabeça voltada para frente.
Inicie o movimento empurrando com os calcanhares, elevando o quadril. O ângulo das costas deve permanecer o mesmo até a barra passar pelos joelhos.
Nesse ponto, projete o quadril em direção à barra enquanto inclina o tronco para trás. Retorne a barra à plataforma revertendo o movimento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Snatch_Deadlift'),
  ('Puxada de Arranco', 'Posterior', ARRAY['Panturrilha','Glúteos','Costas','Quadríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Com a barra no chão próxima às canelas, adote uma pegada larga de arranco. Abaixe o quadril com o peso focado nos calcanhares, costas retas, cabeça voltada para frente, peito erguido, com os ombros levemente à frente da barra. Esta é a posição inicial.
Inicie a primeira fase empurrando com os calcanhares e estendendo os joelhos. O ângulo das costas deve permanecer o mesmo e os braços devem permanecer retos. Mova o peso com controle até acima dos joelhos.
Em seguida vem a segunda fase, a principal fonte de aceleração. Quando a barra se aproximar da meia coxa, inicie a extensão do quadril. Em um movimento de salto, acelere estendendo o quadril, os joelhos e os tornozelos, usando a velocidade para mover a barra para cima.
Não é necessário puxar ativamente com os braços para acelerar o peso; ao final da segunda fase, o corpo deve estar totalmente estendido, levemente inclinado para trás. A extensão total deve ser violenta e abrupta — não prolongue a extensão além do necessário.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Snatch_Pull'),
  ('Encolhimento de Arranco', 'Costas', ARRAY['Antebraço','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com uma pegada larga, com a barra suspensa na altura do meio das coxas. Você pode usar pegada gancho ou sobremanual. As costas devem estar retas e levemente inclinadas para frente.
Encolha os ombros em direção às orelhas. Embora este exercício possa ser executado com carga maior que o arranco, evite sobrecarregar ao ponto de comprometer a velocidade de execução.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Snatch_Shrug'),
  ('Arremesso de Blocos', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Costas','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Comece com uma barra carregada sobre caixas ou suportes na altura desejada. Use uma pegada aberta na barra. Os pés devem estar diretamente abaixo dos quadris, com os dedos voltados para fora conforme necessário. Abaixe o quadril, mantenha o peito erguido e o olhar à frente. Os ombros devem estar ligeiramente à frente da barra, com os cotovelos apontados para fora. Esta é a posição inicial.
Inicie o primeiro puxão impulsionando pelos calcanhares, elevando a barra dos blocos.
Transite para o segundo puxão estendendo quadris, joelhos e tornozelos, empurrando a barra para cima o mais rápido possível. A barra deve permanecer próxima ao corpo. No pico da extensão, encolha os ombros e permita que os cotovelos flexionem para os lados.
Ao mover os pés para a posição de recepção, puxe-se com força para baixo da barra enquanto a eleva acima da cabeça. Os pés devem se mover para ligeiramente fora dos quadris, com os dedos voltados para fora conforme necessário. Receba a barra com o corpo o mais baixo possível e os braços totalmente estendidos acima da cabeça.
Mantendo a barra alinhada sobre a frente dos calcanhares, cabeça e peito erguidos, impulsione pelos calcanhares para ficar em pé. Devolva o peso cuidadosamente aos blocos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Snatch_from_Blocks'),
  ('Extensão de Tríceps Acima da Cabeça com Elástico (Velocidade)', 'Tríceps', ARRAY[]::text[], 'Elástico', 'Força', 'Iniciante', 'Para este exercício, fixe um elástico no chão. Utilizamos um banco inclinado e prendemos o elástico na base, ficando em pé sobre o banco. Alternativamente, o exercício pode ser feito em pé sobre o elástico.
Para começar, puxe o elástico atrás da cabeça, segurando-o com pegada pronada e os cotovelos apontados para cima. Esta é a sua posição inicial.
Para executar o movimento, estenda os cotovelos para abrir os braços completamente, garantindo que o braço superior permaneça fixo.
Pause e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Speed_Band_Overhead_Triceps'),
  ('Agachamento na Caixa com Velocidade', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Fixe os elásticos nas extremidades da barra, ancorados firmemente próximos ao chão. Pode ser necessário enrolar os elásticos para obter tensão adequada.
Use uma caixa na altura apropriada para este exercício. Carregue a barra com um peso que ainda exija esforço, mas que não comprometa a velocidade. Normalmente, isso corresponde a entre 50–70% de 1RM.
Posicione a barra na parte superior das costas, com as escápulas retraídas, lombar arqueada e o corpo inteiro tensionado da cabeça aos pés. Esta é a posição inicial.
Retire a barra do rack e posicione-se à frente da caixa. Recue o quadril até sentar na caixa, garantindo que a descida seja controlada e sem bater na superfície.
Pause brevemente e exploda para cima saindo da caixa, estendendo quadris e joelhos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Speed_Box_Squat'),
  ('Agachamento com Velocidade', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Avançado', 'Este exercício é realizado preferencialmente dentro de um rack por questões de segurança. Para começar, ajuste a barra no rack na altura adequada para você. Com a altura correta e a barra carregada, passe por baixo dela e apoie a parte posterior dos ombros (levemente abaixo do pescoço) na barra.
Segure a barra com ambas as mãos nas laterais e retire-a do rack empurrando com as pernas enquanto endireita o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros, com os dedos levemente voltados para fora. Mantenha a cabeça erguida o tempo todo, pois olhar para baixo compromete o equilíbrio. Mantenha as costas retas. Esta é a sua posição inicial. (Obs.: Para esta descrição usamos a postura intermediária, que trabalha o desenvolvimento geral; no entanto, você pode escolher qualquer uma das três posturas descritas na seção de posicionamento dos pés.)
Inicie a descida flexionando os joelhos enquanto mantém uma postura ereta com a cabeça erguida. Continue até que o ângulo entre a coxa e a panturrilha fique ligeiramente abaixo de 90 graus (ponto em que as coxas ficam abaixo da linha paralela ao chão). Inspire durante esta fase. Dica: Se o exercício for executado corretamente, a parte frontal dos joelhos deve formar uma linha reta imaginária com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha imaginária (passarem dos dedos), há sobrecarga desnecessária no joelho e o exercício está sendo feito de forma incorreta.
Suba a barra o mais rápido possível sem usar momentum enquanto expira, empurrando o chão principalmente com os calcanhares e estendendo as pernas até retornar à posição inicial. Obs.: Execute os movimentos o mais rápido possível, mas sem quebrar a forma perfeita e sem usar momentum.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Speed_Squats'),
  ('Spell Caster', 'Abdômen', ARRAY['Glúteos','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em cada mão com pegada pronada. Os pés devem estar afastados com quadris e joelhos estendidos. Esta é a sua posição inicial.
Inicie o movimento puxando ambos os halteres para um lado ao lado do quadril, girando o tronco.
Mantendo os braços estendidos e os halteres paralelos ao chão, gire o tronco para balançar os pesos para o lado oposto.
Continue alternando, girando de um lado para o outro até completar a série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Spell_Caster'),
  ('Rasteio Aranha', 'Abdômen', ARRAY['Peito','Ombros','Tríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Comece deitado de bruços no chão. Apoie o peso nas mãos e nas pontas dos pés, com os pés juntos e o corpo reto. Os braços devem estar flexionados a 90 graus. Esta é a sua posição inicial.
Inicie o movimento levantando um pé do chão. Gire a perna para fora e leve o joelho em direção ao cotovelo, avançando o máximo possível.
Retorne esta perna à posição inicial e repita no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Spider_Crawl'),
  ('Rosca Aranha', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Comece posicionando a barra no apoio do banco Scott onde normalmente se senta. Certifique-se de que a barra está bem alinhada e equilibrada para não cair.
Vá para a frente do banco Scott (o lado onde os braços normalmente ficam apoiados) e posicione-se deitado em uma inclinação de 45 graus, com o tronco e o abdômen pressionados contra a frente do banco.
Garanta que os pés (especialmente as pontas) estejam bem apoiados no chão e posicione os braços superiores sobre o suporte acolchoado na parte interna do banco Scott.
Use os braços para pegar a barra com pegada supinada (palmas voltadas para cima) na largura dos ombros ou levemente mais fechada.
Levante lentamente a barra para cima enquanto expira. Mantenha a posição contraída por um segundo, contraindo os bíceps.
Baixe lentamente a barra de volta à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Spider_Curl'),
  ('Alongamento da Coluna', 'Costas', ARRAY['Ombros']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se em uma cadeira com as costas retas e os pés apoiados no chão.
Entrelace os dedos atrás da cabeça, cotovelos abertos e queixo levemente abaixado.
Gire a parte superior do corpo para um lado cerca de 3 vezes o máximo que conseguir. Em seguida, incline-se para a frente e gire o tronco para alcançar com o cotovelo o chão do lado interno do joelho.
Retorne à posição ereta e repita do outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Spinal_Stretch'),
  ('Clean com Split', 'Quadríceps', ARRAY['Panturrilha','Antebraço','Glúteos','Posterior','Costas','Ombros']::text[], 'Barra', 'Força', 'Intermediário', 'Com a barra no chão próxima às canelas, use uma pegada pronada ligeiramente fora das pernas. Abaixe o quadril com o peso concentrado nos calcanhares, costas retas, olhar à frente, peito erguido e ombros levemente à frente da barra. Esta é a sua posição inicial.
Inicie o primeiro puxão impulsionando pelos calcanhares, estendendo os joelhos. O ângulo das costas deve permanecer o mesmo e os braços devem ficar estendidos. Mova o peso com controle até acima dos joelhos.
Em seguida vem o segundo puxão, a principal fonte de aceleração do clean. Quando a barra se aproximar da meia coxa, inicie a extensão dos quadris. Em um movimento de salto, acelere estendendo quadris, joelhos e tornozelos, usando a velocidade para mover a barra para cima. Não há necessidade de puxar ativamente com os braços para acelerar o peso; ao final do segundo puxão, o corpo deve estar totalmente estendido, levemente inclinado para trás, com os braços ainda estendidos.
Ao atingir a extensão total, transite para o terceiro puxão encolhendo os ombros com força e flexionando os braços com os cotovelos para cima e para fora. No pico da extensão, puxe-se para baixo com força, girando os cotovelos sob a barra.
Receba a barra com os pés em posição de split, movendo agressivamente um pé à frente e o outro atrás. A barra deve ser apoiada sobre os ombros protraídos, tocando levemente a garganta com as mãos relaxadas. Continue descendo até a posição mais baixa, o que facilitará a recuperação.
Recupere imediatamente impulsionando pelos calcanhares, mantendo o tronco ereto e os cotovelos levantados. Junte os pés ao ficar em pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Split_Clean'),
  ('Jerk com Split', 'Quadríceps', ARRAY['Glúteos','Posterior','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Em pé com o peso apoiado na frente dos ombros, inicie o mergulho. Com os pés diretamente abaixo dos quadris, flexione os joelhos sem mover o quadril para trás.
Desça apenas levemente e reverta a direção com o máximo de potência possível. Impulsione pelos calcanhares criando o máximo de velocidade e força, e certifique-se de mover a cabeça para fora do caminho enquanto a barra deixa os ombros. Neste momento, quando os pés deixam o chão, os pés devem ser posicionados na posição de recepção o mais rápido possível.
No breve momento em que os pés não estão empurrando ativamente contra a plataforma, o esforço do atleta em empurrar a barra para cima irá empurrá-lo para baixo. Os pés devem se mover para uma posição de split, um pé à frente e o outro atrás, com os joelhos parcialmente flexionados. Receba a barra com os braços totalmente estendidos acima da cabeça.
Retorne à posição em pé juntando os pés.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Split_Jerk'),
  ('Salto com Split', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Assuma a posição de afundo com um pé à frente com o joelho flexionado e o joelho traseiro quase tocando o chão.
Certifique-se de que o joelho da frente está alinhado sobre o meio do pé.
Estendendo ambas as pernas, salte o mais alto possível, balançando os braços para ganhar impulso.
Ao saltar, junte os pés e mova-os de volta às posições iniciais ao aterrissar.
Absorva o impacto retornando à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Split_Jump'),
  ('Arremesso com Split', 'Posterior', ARRAY['Panturrilha','Antebraço','Glúteos','Costas','Quadríceps','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Comece com a barra carregada no chão. A barra deve estar próxima ou tocando as canelas, e use uma pegada aberta. Os pés devem estar diretamente abaixo dos quadris, com os dedos voltados para fora conforme necessário. Abaixe o quadril, mantenha o peito erguido e o olhar à frente. Os ombros devem estar levemente à frente da barra. Esta é a posição inicial.
Inicie o primeiro puxão impulsionando pela frente dos calcanhares, levantando a barra do chão. O ângulo das costas deve permanecer o mesmo até a barra passar pelos joelhos.
Transite para o segundo puxão estendendo quadris, joelhos e tornozelos, empurrando a barra para cima o mais rápido possível. A barra deve permanecer próxima ao corpo. No pico da extensão, encolha os ombros e permita que os cotovelos flexionem para os lados.
Ao mover os pés para a posição de recepção, puxe-se com força para baixo da barra enquanto a eleva acima da cabeça. Os pés devem se mover com força para uma posição de split, um pé à frente e o outro atrás. Receba a barra com o corpo o mais baixo possível e os braços totalmente estendidos acima da cabeça.
Mantendo a barra alinhada sobre a frente dos calcanhares, cabeça e peito erguidos, impulsione pelos calcanhares para ficar em pé, juntando os pés.
Devolva o peso cuidadosamente ao chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Split_Snatch'),
  ('Agachamento Unilateral com Halteres', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione-se em uma postura escalonada com o pé traseiro elevado e o pé dianteiro à frente.
Segure um halter em cada mão, deixando-os pendurados ao longo do corpo. Esta é a sua posição inicial.
Inicie a descida flexionando o joelho e o quadril para baixar o corpo. Mantenha uma boa postura durante todo o movimento. Mantenha o joelho da frente alinhado com o pé durante a execução.
Na parte inferior do movimento, impulsione pelo calcanhar para estender joelho e quadril e retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Split_Squat_with_Dumbbells'),
  ('Agachamento com Split', 'Posterior', ARRAY['Panturrilha','Glúteos','Quadríceps']::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Fique em pé. Salte para uma posição com as pernas abertas, uma à frente e outra atrás, flexionando os joelhos e abaixando levemente o quadril ao mesmo tempo.
Ao descer, reverta imediatamente a direção, suba de volta e salte, invertendo a posição das pernas. Repita de 5 a 10 vezes em cada perna.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Split_Squats'),
  ('Jerk com Agachamento', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros','Tríceps']::text[], 'Barra', 'Força', 'Avançado', 'Em pé com o peso apoiado na frente dos ombros, inicie o mergulho. Com os pés diretamente abaixo dos quadris, flexione os joelhos sem mover o quadril para trás. Desça apenas levemente e reverta a direção com o máximo de potência possível. Impulsione pelos calcanhares criando o máximo de velocidade e força, e certifique-se de mover a cabeça para fora do caminho enquanto a barra deixa os ombros.
Neste momento, quando os pés deixam o chão, os pés devem ser posicionados na posição de recepção o mais rápido possível. No breve momento em que os pés não estão empurrando ativamente contra a plataforma, o esforço do atleta em empurrar a barra para cima irá empurrá-lo para baixo. Os pés devem se mover com força para ligeiramente fora dos quadris, com os dedos voltados para fora conforme necessário. Receba a barra com o corpo em agachamento completo e os braços totalmente estendidos acima da cabeça.
Mantendo a barra alinhada sobre a frente dos calcanhares, cabeça e peito erguidos, impulsione pelos calcanhares para ficar em pé. Devolva o peso cuidadosamente ao chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Squat_Jerk'),
  ('Agachamento com Elásticos', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Configure os elásticos nas extremidades da barra, fixados a pinos de elástico, ao rack ou a halteres para que haja tensão adequada.
Passe por baixo da barra e posicione-a na parte superior das costas. Retraia as escápulas e gire os cotovelos para a frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando um arco firme na lombar e recue para a posição. Coloque os pés afastados para dar mais ênfase às costas, glúteos, adutores e isquiotibiais. Mantenha a cabeça voltada para a frente.
Com as costas, ombros e core tensionados, empurre os joelhos e o glúteo para fora enquanto inicia a descida. Recue o quadril o máximo possível. Idealmente, as canelas devem estar perpendiculares ao chão. Quanto mais baixa a posição da barra, maior será a inclinação do tronco para manter a barra sobre os calcanhares. Continue até quebrar o paralelo, definido como a dobra do quadril alinhada com o topo dos joelhos.
Mantendo o peso nos calcanhares e empurrando os pés e joelhos para fora, suba conduzindo o movimento com a cabeça. Continue subindo, mantendo a tensão da cabeça aos pés, até retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Squat_with_Bands'),
  ('Agachamento com Correntes', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Para montar as correntes, comece enrolando a corrente guia nas extremidades da barra. A corrente pesada deve ser fixada com um gancho de pressão. Ajuste o comprimento da corrente guia para que alguns elos ainda estejam no chão no topo do movimento.
Passe por baixo da barra e posicione-a na parte superior das costas. Retraia as escápulas e gire os cotovelos para a frente, tentando dobrar a barra sobre os ombros. Retire a barra do rack criando um arco firme na lombar e recue para a posição. Coloque os pés afastados para dar mais ênfase às costas, glúteos, adutores e isquiotibiais. Mantenha a cabeça voltada para a frente.
Com as costas, ombros e core tensionados, empurre os joelhos e o glúteo para fora enquanto inicia a descida. Recue o quadril o máximo possível. Idealmente, as canelas devem estar perpendiculares ao chão. Quanto mais baixa a posição da barra, maior será a inclinação do tronco para manter a barra sobre os calcanhares. Continue até quebrar o paralelo, definido como a dobra do quadril alinhada com o topo dos joelhos.
Mantendo o peso nos calcanhares e empurrando os pés e joelhos para fora, suba conduzindo o movimento com a cabeça. Continue subindo, mantendo a tensão da cabeça aos pés, até retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Squat_with_Chains'),
  ('Agachamento com Deslocamento de Anilha', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Barra', 'Força', 'Intermediário', 'Para começar, ajuste a barra no rack ligeiramente abaixo da altura dos ombros. Posicione uma anilha no chão a um metro à frente do rack. Com a barra carregada, passe por baixo dela e apoie a parte posterior dos ombros na barra.
Segure a barra com ambas as mãos e retire-a do rack empurrando com as pernas enquanto endireita o tronco.
Afaste-se do rack e adote uma postura larga com os dedos levemente voltados para fora, com um pé sobre a anilha. Mantenha a cabeça erguida o tempo todo. Esta é a sua posição inicial.
Inicie a descida lentamente flexionando joelhos e quadris. Continue até que o ângulo entre a coxa e a panturrilha fique ligeiramente abaixo de 90 graus.
Suba a barra enquanto expira, empurrando o chão com os calcanhares e estendendo quadris e joelhos.
No topo do movimento, dê um passo lateral, juntando os pés no lado oposto da anilha.
Com o pé interno, empurre a anilha deslizando-a pelo chão até onde você estava antes.
Coloque o pé interno sobre a anilha, adotando uma postura larga para a próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Squat_with_Plate_Movers'),
  ('Agachamento com Elásticos', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Elástico', 'Força', 'Iniciante', 'Para começar, certifique-se de que o elástico esteja dividido igualmente entre os lados esquerdo e direito do corpo. Para isso, segure as duas extremidades do elástico com as mãos e pise no meio dele com os dois pés. Os pés devem estar na largura dos ombros.
Ao segurar os elásticos, eles devem estar na mesma altura dos dois lados. Use uma pegada pronada (palmas voltadas para a frente) e mantenha as alças dos elásticos ao lado do rosto. Esta é a posição inicial.
Comece a flexionar os joelhos lentamente e a baixar as pernas até as coxas ficarem paralelas ao chão enquanto expira.
Use os calcanhares para empurrar o corpo de volta à posição inicial enquanto expira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Squats_-_With_Bands'),
  ('Escada Ergométrica', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Intermediário', 'Para começar, suba na escada ergométrica e selecione a opção desejada no menu. Você pode escolher um ajuste manual ou selecionar um programa. Normalmente, é possível inserir sua idade e peso para estimar as calorias queimadas durante o exercício.
Mova as pernas para cima e para baixo em um ritmo estabelecido, empurrando os pedais para baixo mas sem chegar completamente ao fundo. Recomenda-se manter as mãos nas alças para não cair. As alças podem ser usadas para monitorar a frequência cardíaca e ajudá-lo a permanecer em uma intensidade adequada.
A escada ergométrica oferece praticidade, benefícios cardiovasculares e geralmente tem menos impacto que correr ao ar livre. Normalmente é muito mais exigente que outros equipamentos de cardio. Uma pessoa de 68 kg queimará tipicamente mais de 300 calorias em 30 minutos, comparado a cerca de 175 calorias caminhando.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Stairmaster'),
  ('Desenvolvimento Alternado com Halteres em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com um halter em cada mão. Eleve os halteres até os ombros com as palmas voltadas para a frente e os cotovelos apontados para fora. Esta é a sua posição inicial.
Estenda um braço para pressionar o halter diretamente para cima, mantendo a outra mão no lugar. Não incline nem arremesse o peso durante o movimento.
Após uma breve pausa, retorne o peso à posição inicial.
Repita no lado oposto, continuando a alternar entre os braços.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Alternating_Dumbbell_Press'),
  ('Elevação de Panturrilha com Barra em Pé', 'Panturrilha', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Este exercício é realizado preferencialmente dentro de um rack por questões de segurança. Para começar, ajuste a barra no rack na altura adequada. Com a altura correta e a barra carregada, passe por baixo dela e posicione a barra na parte posterior dos ombros (levemente abaixo do pescoço).
Segure a barra com ambas as mãos nas laterais e retire-a do rack empurrando com as pernas enquanto endireita o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros, com os dedos levemente voltados para fora. Mantenha a cabeça erguida o tempo todo, pois olhar para baixo compromete o equilíbrio. Mantenha as costas retas. Os joelhos devem estar levemente flexionados, nunca travados. Esta é a sua posição inicial. Dica: Para maior amplitude de movimento, você também pode colocar a parte dianteira dos pés sobre um bloco de madeira, mas tome cuidado, pois essa opção exige mais equilíbrio e um bloco estável.
Eleve os calcanhares enquanto expira, estendendo os tornozelos o máximo possível e contraindo a panturrilha. Certifique-se de que o joelho permaneça estático o tempo todo. Não deve haver flexão em nenhum momento. Mantenha a posição contraída por um segundo antes de começar a descer.
Retorne lentamente à posição inicial enquanto inspira, abaixando os calcanhares e flexionando os tornozelos até a panturrilha estar alongada.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Barbell_Calf_Raise'),
  ('Desenvolvimento por Trás da Nuca com Barra em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício é realizado preferencialmente dentro de um rack para facilitar o manuseio da barra. Para começar, ajuste a barra no rack na altura adequada. Com a altura correta e a barra carregada, passe por baixo dela e apoie a parte posterior dos ombros (levemente abaixo do pescoço) na barra.
Segure a barra com ambas as mãos nas laterais e retire-a do rack empurrando com as pernas enquanto endireita o tronco.
Afaste-se do rack e posicione os pés na largura dos ombros, com os dedos levemente voltados para fora. Mantenha as costas retas durante todo o exercício. Esta é a sua posição inicial.
Eleve a barra acima da cabeça estendendo completamente os braços enquanto expira.
Mantenha a contração por um segundo e baixe a barra de volta à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Barbell_Press_Behind_Neck'),
  ('Extensão de Tríceps com Halter Unilateral Curvado em Pé', 'Tríceps', ARRAY['Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Com um halter em uma mão e a palma voltada para o tronco, flexione levemente os joelhos e incline o tronco para a frente a partir da cintura, mantendo as costas retas até ficarem quase paralelas ao chão. Mantenha a cabeça erguida.
O braço superior deve estar próximo ao tronco e paralelo ao chão, enquanto o antebraço aponta para o chão segurando o halter. Dica: Deve haver um ângulo de 90 graus entre o antebraço e o braço superior. Esta é a sua posição inicial.
Mantendo o braço superior estático, use o tríceps para levantar o halter enquanto expira até que o antebraço fique paralelo ao chão e o braço esteja totalmente estendido. Assim como outros exercícios de braço, apenas o antebraço se move.
Após uma contração de um segundo no topo, abaixe lentamente o halter de volta à posição inicial enquanto inspira.
Repita o movimento pelo número de repetições prescrito.
Troque de braço e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Bent-Over_One-Arm_Dumbbell_Triceps_Extension'),
  ('Extensão de Tríceps com Halteres Bilateral Curvado em Pé', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Com um halter em cada mão e as palmas voltadas para o tronco, flexione levemente os joelhos e incline o tronco para a frente a partir da cintura, mantendo as costas retas até ficarem quase paralelas ao chão. Mantenha a cabeça erguida. Os braços superiores devem estar próximos ao tronco e paralelos ao chão, enquanto os antebraços apontam para o chão segurando os halteres. Dica: Deve haver um ângulo de 90 graus entre os antebraços e o braço superior. Esta é a sua posição inicial.
Mantendo os braços superiores estáticos, use o tríceps para levantar os halteres enquanto expira até que os antebraços fiquem paralelos ao chão e os braços estejam totalmente estendidos. Assim como outros exercícios de braço, apenas os antebraços se movem.
Após uma contração de um segundo no topo, abaixe lentamente os halteres de volta à posição inicial enquanto inspira.
Repita o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension'),
  ('Rosca Bíceps na Polia em Pé', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando uma barra reta presa a uma polia baixa. Pegue a barra na largura dos ombros e mantenha os cotovelos próximos ao tronco. As palmas das mãos devem estar voltadas para cima (pegada supinada). Esta é a sua posição inicial.
Mantendo os braços superiores estáticos, execute a rosca contraindo os bíceps enquanto expira. Apenas os antebraços devem se mover. Continue o movimento até os bíceps estarem totalmente contraídos e a barra estar na altura dos ombros. Mantenha a posição contraída por um segundo contraindo o músculo.
Baixe lentamente a barra de volta à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Biceps_Cable_Curl'),
  ('Alongamento de Bíceps em Pé', 'Bíceps', ARRAY['Peito','Ombros']::text[], 'Outro', 'Alongamento', 'Iniciante', 'Entrelace as mãos atrás das costas com as palmas juntas, estenda os braços e gire-os de forma que as palmas fiquem voltadas para baixo.
Eleve os braços e mantenha até sentir o alongamento nos bíceps.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Biceps_Stretch'),
  ('Desenvolvimento Bradford em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Posicione uma barra carregada na altura dos ombros em um rack. Com uma pegada pronada na largura dos ombros, comece com a barra apoiada na frente dos ombros. Esta é a sua posição inicial.
Inicie o movimento estendendo os cotovelos para pressionar a barra acima da cabeça. Evite travar os cotovelos ao mover o peso para trás da cabeça.
Baixe a barra até a parte de trás da cabeça até os cotovelos formarem um ângulo reto.
Levante a barra de volta acima da cabeça estendendo os cotovelos.
Baixe a barra de volta à posição inicial.
Alterne desta forma até completar o número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Bradford_Press'),
  ('Supino na Polia em Pé', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione as polias duplas na altura do peito e selecione um peso adequado. Fique em pé a um ou dois pés à frente das polias, segurando uma em cada mão. Você pode escalonar os pés para maior estabilidade.
Posicione o braço superior a 90 graus com as escápulas retraídas. Esta é a sua posição inicial.
Mantendo o restante do corpo estático, estenda os cotovelos para pressionar as alças à frente, aproximando-as uma da outra na sua frente.
Pause no topo do movimento e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Cable_Chest_Press'),
  ('Elevação na Polia em Pé', 'Abdômen', ARRAY['Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte uma alça padrão na torre e mova o cabo para a posição de polia mais baixa.
Com o lado do corpo voltado para o cabo, pegue a alça com uma mão e afaste-se da torre. Você deve estar aproximadamente a um braço de distância da polia, com a tensão do peso no cabo. Seu braço estendido deve estar alinhado com o cabo.
Com os pés na largura dos ombros, abaixe-se em agachamento e segure a alça com ambas as mãos. Os braços ainda devem estar totalmente estendidos.
Em um único movimento, puxe a alça para cima e transversalmente ao corpo até os braços estarem totalmente estendidos acima da cabeça.
Mantenha as costas retas e os braços próximos ao corpo enquanto pivota o pé traseiro e estende as pernas para obter amplitude total de movimento.
Recue os braços e depois o corpo. Retorne à posição neutra de forma lenta e controlada.
Repita até a falha.
Em seguida, reposicione-se e repita a mesma sequência de movimentos no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Cable_Lift'),
  ('Corte de Madeira na Polia em Pé', 'Abdômen', ARRAY['Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Conecte uma alça padrão à torre e mova o cabo para a posição de polia mais alta.
Com o lado do corpo voltado para o cabo, pegue a alça com uma mão e afaste-se da torre. Você deve estar aproximadamente a um braço de distância da polia, com a tensão do peso no cabo. Seu braço estendido deve estar alinhado com o cabo.
Com os pés na largura dos ombros, alcance para cima com a outra mão e segure a alça com ambas as mãos. Os braços ainda devem estar totalmente estendidos.
Em um único movimento, puxe a alça para baixo e transversalmente ao corpo em direção ao joelho dianteiro, girando o tronco.
Mantenha as costas e os braços retos e o core tensionado enquanto pivota o pé traseiro e flexiona os joelhos para obter amplitude total de movimento.
Mantenha a postura e os braços estendidos. Retorne à posição neutra de forma lenta e controlada.
Repita até a falha.
Em seguida, reposicione-se e repita a mesma sequência de movimentos no lado oposto.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Cable_Wood_Chop'),
  ('Elevação de Panturrilha em Pé na Máquina', 'Panturrilha', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a alavanca acolchoada da máquina de elevação de panturrilha para a sua altura.
Posicione os ombros sob os apoios fornecidos e coloque os dedos dos pés voltados para a frente (ou usando qualquer uma das duas outras posições descritas no início do capítulo). A parte dianteira dos pés deve estar apoiada no bloco da panturrilha com os calcanhares estendidos para fora. Empurre a alavanca para cima estendendo quadris e joelhos até o tronco ficar ereto. Os joelhos devem estar levemente flexionados, nunca travados. Os dedos dos pés devem estar voltados para a frente, para fora ou para dentro conforme descrito no início do capítulo. Esta é a sua posição inicial.
Eleve os calcanhares enquanto expira, estendendo os tornozelos o máximo possível e contraindo a panturrilha. Certifique-se de que o joelho permaneça estático o tempo todo. Não deve haver flexão em nenhum momento. Mantenha a posição contraída por um segundo antes de começar a descer.
Retorne lentamente à posição inicial enquanto inspira, abaixando os calcanhares e flexionando os tornozelos até a panturrilha estar alongada.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Calf_Raises'),
  ('Rosca Concentrada em Pé', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter com a mão de trabalho e incline o tronco para a frente. Deixe o braço de trabalho pendurado perpendicular ao chão com o cotovelo apontando para fora. Esta é a sua posição inicial.
Flexione o cotovelo para executar a rosca, mantendo o braço superior estático. No topo da repetição, contraia os bíceps e pause.
Abaixe o halter de volta à posição inicial.
Repita o movimento pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Concentration_Curl'),
  ('Elevação de Panturrilha com Halteres em Pé', 'Panturrilha', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com o tronco ereto segurando dois halteres ao lado do corpo. Coloque a parte dianteira dos pés sobre um bloco de madeira firme e estável (com cerca de 5–7 cm de altura) enquanto os calcanhares ficam para fora e tocam o chão. Esta é a sua posição inicial.
Com os dedos voltados para a frente (para trabalhar todas as partes igualmente), para dentro (para ênfase na cabeça externa) ou para fora (para ênfase na cabeça interna), eleve os calcanhares enquanto expira contraindo as panturrilhas. Mantenha a contração no topo por um segundo.
Ao inspirar, retorne à posição inicial abaixando lentamente os calcanhares.
Repita pelo número de vezes recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Dumbbell_Calf_Raise'),
  ('Desenvolvimento com Halteres em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com os pés na largura dos ombros e segure um halter em cada mão. Eleve os halteres até a altura da cabeça, com os cotovelos abertos e formando aproximadamente 90 graus. Esta é a sua posição inicial.
Mantendo uma técnica rigorosa sem impulso das pernas ou inclinação do tronco, estenda os cotovelos para elevar os halteres diretamente acima da cabeça.
Pause e retorne lentamente o peso à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Dumbbell_Press'),
  ('Rosca Invertida com Halteres em Pé', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Intermediário', 'Para começar, fique em pé com um halter em cada mão usando uma pegada pronada (palmas voltadas para baixo). Os braços devem estar totalmente estendidos e os pés na largura dos ombros. Esta é a posição inicial.
Mantendo os braços superiores estáticos, execute a rosca contraindo os bíceps enquanto expira. Apenas os antebraços devem se mover. Continue o movimento até os bíceps estarem totalmente contraídos e os halteres estarem na altura dos ombros. Mantenha a posição contraída por um segundo contraindo o músculo.
Baixe lentamente os halteres de volta à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Dumbbell_Reverse_Curl'),
  ('Elevação Frontal com Halteres Braços Estendidos Acima da Cabeça em Pé', 'Ombros', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Segure os halteres à frente das coxas com as palmas voltadas para as coxas.
Mantenha os braços estendidos com uma leve flexão nos cotovelos, mas mantendo-os firmes. Esta é a sua posição inicial.
Eleve os halteres em um movimento semicircular até acima da cabeça enquanto expira.
Retorne lentamente à posição inicial pelo mesmo caminho enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Dumbbell_Straight-Arm_Front_Delt_Raise_Above_Head'),
  ('Extensão de Tríceps com Halter em Pé', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Para começar, fique em pé segurando um halter com ambas as mãos. Os pés devem estar na largura dos ombros. Use ambas as mãos para segurar o halter e erguê-lo acima da cabeça até ambos os braços estarem totalmente estendidos.
O peso deve estar apoiado nas palmas das mãos com os polegares ao redor dele. As palmas das mãos devem estar voltadas para cima em direção ao teto. Esta é a sua posição inicial.
Mantendo os braços superiores próximos à cabeça com os cotovelos para dentro e perpendiculares ao chão, abaixe o halter em um movimento semicircular atrás da cabeça até os antebraços tocarem os bíceps. Dica: Os braços superiores devem permanecer estáticos e apenas os antebraços devem se mover. Inspire durante esta fase.
Retorne à posição inicial usando o tríceps para elevar o halter. Expire durante esta fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Dumbbell_Triceps_Extension'),
  ('Remada Alta com Halteres em Pé', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em cada mão com uma pegada pronada (palmas voltadas para a frente) ligeiramente mais fechada que a largura dos ombros. Os halteres devem estar apoiados sobre as coxas. Os braços devem estar estendidos com uma leve flexão nos cotovelos e as costas retas. Esta é a sua posição inicial.
Use os deltoides laterais para levantar os halteres enquanto expira. Os halteres devem permanecer próximos ao corpo durante a subida e os cotovelos devem conduzir o movimento. Continue levantando até quase tocarem o queixo. Dica: Os cotovelos devem sempre estar mais altos que os antebraços. Mantenha o tronco estático e pause por um segundo no topo do movimento.
Abaixe os halteres lentamente de volta à posição inicial. Inspire durante esta fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Dumbbell_Upright_Row'),
  ('Alongamento de Quadríceps Elevado em Pé', 'Quadríceps', ARRAY[]::text[], 'Outro', 'Alongamento', 'Iniciante', 'Comece em pé com as costas a cerca de 60–90 cm de um banco ou degrau.
Levante uma perna para trás e apoie o pé no banco, seja no peito do pé ou na ponta, o que for mais confortável para você.
Mantenha o joelho de apoio levemente flexionado e evite que ele avance além dos dedos do pé. Troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Elevated_Quad_Stretch'),
  ('Elevação Frontal com Barra Acima da Cabeça em Pé', 'Ombros', ARRAY[]::text[], 'Barra', 'Força', 'Intermediário', 'Fique em pé com a barra nas mãos, usando pegada pronada (palmas para baixo) com afastamento menor que a largura dos ombros.
Posicione os pés na largura dos ombros. Mantenha os cotovelos levemente flexionados. Esta é a posição inicial.
Eleve a barra até ela estar diretamente acima da cabeça, expirando. Mantenha os cotovelos levemente flexionados durante toda a execução.
Ao sentir a contração, comece a abaixar a barra de volta à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Front_Barbell_Raise_Over_Head'),
  ('Alongamento de Panturrilha (Gastrocnêmio) em Pé', 'Panturrilha', ARRAY['Posterior']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Apoie o calcanhar direito em um degrau com o joelho estendido e incline o tronco para frente segurando os dedos do pé direito com a mão direita. O joelho esquerdo deve estar levemente flexionado e as costas retas.
Apoie o peso na perna esquerda e coloque a mão esquerda na coxa esquerda.
Puxe os dedos do pé direito em direção ao joelho até sentir o alongamento na panturrilha.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Gastrocnemius_Calf_Stretch'),
  ('Alongamento de Isquiotibiais e Panturrilha em Pé', 'Posterior', ARRAY[]::text[], 'Outro', 'Alongamento', 'Iniciante', 'Passe uma faixa, elástico ou corda em torno de um dos pés. Em pé, posicione esse pé à frente.
Flexione a perna de trás mantendo a da frente estendida. Eleve os dedos do pé da frente do chão e incline o tronco para frente.
Usando a faixa, puxe a parte superior do pé para intensificar o alongamento da panturrilha. Mantenha por 10 a 20 segundos e repita com o outro pé.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Hamstring_and_Calf_Stretch'),
  ('Circundução de Quadril em Pé', 'Glúteos', ARRAY['Quadríceps']::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique em pé apoiado em uma perna, segurando um suporte vertical.
Eleve o joelho livre a 90 graus. Esta será sua posição inicial.
Abra o quadril o máximo possível, tentando descrever um grande círculo com o joelho.
Execute o movimento lentamente por várias repetições e repita no outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Hip_Circles'),
  ('Alongamento de Flexores do Quadril em Pé', 'Quadríceps', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com a coluna vertical e o pé esquerdo levemente à frente do direito.
Flexione ambos os joelhos e eleve o calcanhar de trás do chão enquanto projeta o quadril direito para frente. Como é difícil relaxar o flexor do quadril e apoiar-se nele ao mesmo tempo, não é possível obter um alongamento profundo nessa posição. Troque os lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Hip_Flexors'),
  ('Rosca Interna de Bíceps com Halteres em Pé', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com um halter em cada mão ao longo do corpo, cotovelos próximos ao tronco. Os pés devem estar afastados na largura dos ombros.
Gire as palmas das mãos para dentro, em pegada neutra. Esta será sua posição inicial.
Mantendo os braços estacionários, faça a rosca abrindo os halteres para fora enquanto contrai os bíceps, expirando. O punho deve girar de modo que, com os pesos totalmente elevados, as palmas fiquem voltadas para cima (pegada supinada).
Apenas os antebraços devem se mover. Continue até os bíceps estarem totalmente contraídos e os halteres na altura dos ombros. Dica: mantenha os antebraços alinhados com os deltoides externos.
Segure a contração por um segundo espremendo os bíceps.
Abaixe os halteres lentamente à posição inicial enquanto inspira, girando os punhos de volta à pegada neutra.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Inner-Biceps_Curl'),
  ('Alongamento Lateral em Pé', 'Abdômen', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Adote uma postura um pouco mais aberta que a largura do quadril, com os joelhos levemente flexionados.
Apoie a mão direita no quadril direito para suportar a coluna.
Eleve o braço esquerdo verticalmente e coloque a mão esquerda atrás da cabeça. Mantenha-a ali enquanto inclina o tronco para a direita.
Distribua o peso igualmente entre as duas pernas (não se incline sobre o quadril esquerdo). Troque os lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Lateral_Stretch'),
  ('Rosca de Perna em Pé (Mesa Flexora em Pé)', 'Posterior', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Ajuste a alavanca da máquina à sua altura e posicione-se com o tronco inclinado para frente cerca de 30 a 45 graus (pois a posição angulada favorece o recrutamento dos isquiotibiais), com o apoio da alavanca na parte posterior da perna direita (alguns centímetros abaixo da panturrilha) e a frente da perna direita sobre o suporte da máquina.
Com o tronco inclinado para frente, certifique-se de que a perna está totalmente estendida e segure as alças laterais da máquina. Aponte os dedos dos pés para frente. Esta será sua posição inicial.
Expirando, flexione a perna direita o máximo possível sem tirar a coxa do apoio. Ao atingir a posição totalmente contraída, segure por um segundo.
Inspirando, retorne a perna à posição inicial. Repita pelo número de repetições indicado.
Execute o mesmo exercício com a perna esquerda.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Leg_Curl'),
  ('Salto em Distância em Pé', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Este exercício é melhor executado na areia ou em outra superfície macia. Certifique-se de que é possível medir a distância. Posicione-se em meio agachamento com os pés na largura dos ombros.
Com um amplo balanço dos braços e um contramovimento das pernas, salte para frente o mais longe possível.
Tente aterrissar com os pés à frente do corpo, alcançando o máximo de distância com as pernas.
Meça a distância do ponto de aterrizagem ao ponto de partida e registre os resultados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Long_Jump'),
  ('Elevação de Deltoides na Polia Baixa em Pé', 'Ombros', ARRAY['Antebraço']::text[], 'Cabo', 'Força', 'Iniciante', 'Posicione-se do lado direito de uma polia baixa. Use a mão esquerda para cruzar o corpo e segurar o handle único preso à polia baixa com pegada pronada (palmas para baixo). Deixe o braço descansar à sua frente. A mão direita deve segurar a máquina para maior apoio e equilíbrio.
Mantenha as costas eretas e os pés afastados na largura dos ombros. Esta é a posição inicial.
Com a mão esquerda, comece a cruzar e elevar o braço até a altura dos ombros, expirando.
Sinta a contração no topo por um segundo e abaixe lentamente o handle de volta à posição inicial, inspirando.
Repita pelo número de repetições indicado.
Troque os braços e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Low-Pulley_Deltoid_Raise'),
  ('Extensão de Tríceps Unilateral na Polia Baixa em Pé', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Cabo', 'Força', 'Intermediário', 'Segure o handle único com o braço esquerdo ao lado da máquina de polia baixa. Vire-se de costas para a máquina mantendo o handle ao lado do corpo com o braço totalmente estendido. Use as duas mãos para elevar o handle diretamente acima da cabeça com a palma voltada para frente. Mantenha o braço de trabalho completamente vertical (perpendicular ao chão) e coloque a mão direita sobre o cotovelo esquerdo para mantê-lo estável. Esta é a posição inicial.
Mantendo o braço próximo à cabeça (cotovelo fechado) e perpendicular ao chão, abaixe a resistência em um movimento semicircular atrás da cabeça até o antebraço tocar o bíceps. Dica: o braço deve permanecer estacionário e apenas o antebraço se move. Inspire nesta fase.
Retorne à posição inicial usando o tríceps para elevar o handle. Expire nesta fase.
Repita pelo número de repetições indicado.
Troque os braços e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Low-Pulley_One-Arm_Triceps_Extension'),
  ('Desenvolvimento Militar em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Barra', 'Força', 'Iniciante', 'Posicione a barra na altura do peito no suporte de agachamento. Após selecionar as cargas, segure a barra com pegada pronada (palmas para frente) com as mãos mais abertas que a largura dos ombros.
Flexione levemente os joelhos e apoie a barra na clavícula. Erga a barra mantendo-a junto ao peito. Dê um passo para trás e posicione os pés na largura dos ombros.
Com a pegada correta, empurre a barra acima da cabeça até travar os cotovelos. Segure na altura dos ombros, levemente à frente da cabeça. Esta é a posição inicial.
Abaixe a barra lentamente até a clavícula enquanto inspira.
Empurre a barra de volta à posição inicial enquanto expira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Military_Press'),
  ('Compressão de Anilha Olímpica em Pé', 'Antebraço', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Iniciante', 'Fique em pé segurando uma anilha pela borda em cada mão, com os braços estendidos ao longo do corpo e pegada neutra (palmas voltadas para dentro). Os pés devem estar afastados na largura dos ombros. Esta será sua posição inicial.
Abaixe as anilhas até os dedos estarem quase estendidos, mas ainda conseguindo segurá-las. Inspire ao abaixar.
Eleve as anilhas de volta à posição inicial expirando ao fechar as mãos.
Repita pelo número de repetições indicado no seu programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Olympic_Plate_Hand_Squeeze'),
  ('Rosca Unilateral na Polia em Pé', 'Bíceps', ARRAY[]::text[], 'Cabo', 'Força', 'Intermediário', 'Pegue o handle único ao lado da máquina de polia baixa. Certifique-se de estar longe o suficiente para que o braço esteja suportando o peso.
Mantenha o braço estacionário, perpendicular ao chão, cotovelo fechado e palma voltada para frente. O braço que não está trabalhando deve segurar a cintura para ajudar a manter o equilíbrio.
Com o braço estacionário, faça a rosca lentamente elevando o handle até o antebraço tocar o bíceps, expirando. Dica: apenas o antebraço deve se mover.
Segure a posição de contração espremendo o bíceps e, em seguida, abaixe o handle à posição inicial, inspirando.
Repita pelo número de repetições indicado.
Troque os braços durante o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_One-Arm_Cable_Curl'),
  ('Rosca Unilateral com Halter Sobre o Banco Inclinado em Pé', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Posicione-se atrás de um banco inclinado como se fosse auxiliar alguém. Segure um halter em uma das mãos e apoie-o sobre o banco inclinado com pegada supinada (palmas para cima).
Apoie a mão livre na borda ou lateral do banco inclinado. O peito deve estar pressionado contra a parte superior do banco e os pés firmes no chão em uma postura aberta. Esta é a posição inicial.
Mantendo o braço estacionário, faça a rosca elevando o halter enquanto contrai os bíceps, expirando. Apenas o antebraço deve se mover. Continue até os bíceps estarem totalmente contraídos e o halter na altura dos ombros. Segure a posição contraída por um segundo.
Abaixe lentamente o halter à posição inicial enquanto inspira.
Repita pelo número de repetições indicado.
Troque os braços durante o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_One-Arm_Dumbbell_Curl_Over_Incline_Bench'),
  ('Extensão de Tríceps Unilateral com Halter em Pé', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Haltere', 'Força', 'Iniciante', 'Fique em pé com um halter em uma das mãos. Os pés devem estar afastados na largura dos ombros. Estenda totalmente o braço com o halter acima da cabeça. Dica: o dedo mínimo deve estar voltado para o teto e a palma da mão para frente. O halter deve estar acima da cabeça.
Esta será sua posição inicial.
Mantendo o braço próximo à cabeça (cotovelo fechado) e perpendicular ao chão, abaixe a resistência em um movimento semicircular atrás da cabeça até o antebraço tocar o bíceps. Dica: o braço deve permanecer estacionário e apenas o antebraço se move. Inspire nesta fase.
Retorne à posição inicial usando o tríceps para elevar o halter. Expire nesta fase.
Repita pelo número de repetições indicado.
Troque os braços e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_One-Arm_Dumbbell_Triceps_Extension'),
  ('Extensão de Tríceps com Barra Acima da Cabeça em Pé', 'Tríceps', ARRAY['Ombros']::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé segurando uma barra ou Barra W com pegada pronada (palmas para frente) e as mãos com afastamento menor que a largura dos ombros. Os pés devem estar afastados na largura dos ombros.
Eleve a barra acima da cabeça até os braços estarem totalmente estendidos. Mantenha os cotovelos fechados. Esta será sua posição inicial.
Mantendo os braços próximos à cabeça e cotovelos fechados, perpendiculares ao chão, abaixe a resistência em um movimento semicircular atrás da cabeça até os antebraços tocarem os bíceps. Dica: os braços devem permanecer estacionários e apenas os antebraços se movem. Inspire nesta fase.
Retorne à posição inicial usando o tríceps para elevar a barra. Expire nesta fase.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Overhead_Barbell_Triceps_Extension'),
  ('Desenvolvimento Unilateral com Halter em Pegada Neutra em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em uma das mãos com o braço totalmente estendido para o lado, em pegada neutra. Use o outro braço para se apoiar em um banco inclinado e manter o equilíbrio.
Os pés devem estar afastados na largura dos ombros. Eleve lentamente o halter até o braço formar um ângulo de 90 graus. Observação: o antebraço deve estar perpendicular ao chão. Mantenha a pegada neutra durante todo o exercício.
Eleve lentamente o halter até o braço estar totalmente estendido. Esta é a posição inicial.
Inspirando, abaixe o peso até o braço atingir 90 graus novamente.
Sinta a contração por um segundo e, em seguida, eleve o peso de volta à posição inicial expirando. Lembre-se de se apoiar no banco inclinado e manter os pés posicionados para garantir o equilíbrio.
Repita pelo número de repetições indicado.
Troque os braços e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Palm-In_One-Arm_Dumbbell_Press'),
  ('Desenvolvimento com Halteres em Pegada Neutra em Pé', 'Ombros', ARRAY['Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Segure um halter em cada mão com os braços totalmente estendidos para os lados, em pegada neutra. Os pés devem estar afastados na largura dos ombros. Eleve lentamente os halteres até os braços formarem um ângulo de 90 graus. Observação: os antebraços devem estar perpendiculares ao chão. Esta é a posição inicial.
Mantenha a pegada neutra durante todo o exercício. Eleve lentamente os halteres até os braços estarem totalmente estendidos.
Inspirando, abaixe os pesos até os braços voltarem ao ângulo de 90 graus.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Palms-In_Dumbbell_Press'),
  ('Rosca de Punho com Barra Atrás do Corpo em Pé', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé segurando a barra atrás dos glúteos com os braços estendidos, usando pegada pronada (palmas voltadas para trás, para longe dos glúteos) e as mãos afastadas na largura dos ombros.
Olhe para frente com os pés afastados na largura dos ombros. Esta é a posição inicial.
Expirando, eleve lentamente a barra flexionando o punho em um movimento semicircular em direção ao teto. Observação: apenas o punho deve se mover durante este exercício.
Segure a contração por um segundo e abaixe a barra à posição inicial, inspirando.
Repita pelo número de repetições indicado.
Ao terminar, abaixe a barra ao suporte de agachamento ou ao chão flexionando os joelhos. Dica: é mais fácil retirar do suporte ou pedir a um parceiro que a entregue.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl'),
  ('Inclinação Pélvica em Pé', 'Costas', ARRAY['Glúteos']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Posicione os pés na largura do quadril.
Flexione levemente os joelhos para mantê-los suaves e flexíveis.
Se quiser, mova a pelve para frente e para trás algumas vezes antes de segurar o cóccix projetado para frente neste alongamento.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Pelvic_Tilt'),
  ('Abdominal na Corda em Pé', 'Abdômen', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Prenda uma corda na polia alta e selecione o peso adequado.
Fique de costas para a torre de polia. Segure a corda com ambas as mãos sobre os ombros, apoiando-a na parte superior do peito. Esta será sua posição inicial.
Execute o movimento flexionando a coluna, contraindo o abdômen para baixo o máximo possível.
Segure a contração máxima por um momento antes de retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Rope_Crunch'),
  ('Alongamento de Sóleo e Tendão de Aquiles em Pé', 'Panturrilha', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com os pés afastados na largura do quadril, um pé levemente à frente do outro.
Flexione ambos os joelhos mantendo o calcanhar de trás no chão. Troque os lados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Soleus_And_Achilles_Stretch'),
  ('Toque nos Dedos dos Pés em Pé', 'Posterior', ARRAY['Panturrilha']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Fique em pé com espaço à frente e atrás de você.
Incline o tronco para frente mantendo as pernas estendidas até relaxar e deixar a parte superior do corpo pendurada para baixo. Deixe os braços e as mãos caírem naturalmente. Mantenha por 10 a 20 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Toe_Touches'),
  ('Extensão de Tríceps com Toalha em Pé', 'Tríceps', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Fique em pé com ambos os braços totalmente estendidos acima da cabeça segurando uma extremidade de uma toalha com as duas mãos. Os cotovelos devem estar fechados e os braços perpendiculares ao chão, com as palmas voltadas uma para a outra; os pés devem estar afastados na largura dos ombros. Esta é a posição inicial.
Peça ao seu parceiro para segurar a outra extremidade da toalha e aplicar resistência. Mantendo os braços próximos à cabeça (cotovelos fechados) e perpendiculares ao chão, abaixe a resistência em um movimento semicircular atrás da cabeça até os antebraços tocarem os bíceps. Dica: os braços devem permanecer estacionários e apenas os antebraços se movem. Inspire nesta fase.
Retorne à posição inicial usando o tríceps para elevar a toalha. Expire nesta fase.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Towel_Triceps_Extension'),
  ('Arremesso com Duas Mãos Acima da Cabeça em Pé', 'Ombros', ARRAY['Peito','Costas']::text[], 'Bola', 'Cardio', 'Iniciante', 'Fique em pé com os pés afastados na largura dos ombros segurando uma medicine ball com as duas mãos. Para iniciar, leve a medicine ball bem atrás da cabeça enquanto flexiona levemente os joelhos e inclina o tronco levemente para trás.
Arremesse a bola com força para frente, flexionando o quadril e usando o corpo todo para completar o movimento.
A medicine ball pode ser arremessada para um parceiro ou contra uma parede, recebendo-a conforme ela quica de volta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Standing_Two-Arm_Overhead_Throw'),
  ('Salto Estrela', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Ombros']::text[], 'Corpo', 'Cardio', 'Iniciante', 'Comece em uma postura relaxada com os pés afastados na largura dos ombros e os braços junto ao corpo.
Para iniciar, faça meio agachamento e exploda para cima o mais alto possível. Estenda todo o corpo, abrindo as pernas e os braços para longe do corpo.
Ao aterrissar, recolha os membros e absorva o impacto pelas pernas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Star_Jump'),
  ('Step com Elevação de Joelho', 'Glúteos', ARRAY['Posterior','Quadríceps']::text[], 'Corpo', 'Força', 'Iniciante', 'Fique em pé de frente para um caixote ou banco de altura adequada, com os pés juntos. Esta será sua posição inicial.
Inicie o movimento subindo com o pé esquerdo no topo do banco. Estenda o quadril e o joelho da perna da frente para ficar em pé no banco. Ao se equilibrar no banco com a perna esquerda, flexione o joelho e o quadril direitos, elevando o joelho o mais alto possível.
Inverta o movimento para descer do banco e repita a sequência com a perna oposta.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Step-up_with_Knee_Raise'),
  ('Escada Ergométrica (Step Mill)', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Intermediário', 'Suba na escada ergométrica e selecione a opção desejada no menu. Você pode escolher a configuração manual ou selecionar um programa. Normalmente é possível inserir sua idade e peso para estimar as calorias gastas durante o exercício. Tenha cuidado para não tropeçar ao subir os degraus. É recomendável manter o apoio nas alças para não cair.
A escada ergométrica oferece praticidade, benefícios cardiovasculares e, geralmente, menor impacto que a corrida ao ar livre, com taxa de gasto calórico semelhante. Costuma ser muito mais exigente do que outros equipamentos de cardio. Uma pessoa de 68 kg normalmente queima mais de 300 calorias em 30 minutos, em comparação com cerca de 175 calorias na caminhada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Step_Mill'),
  ('Levantamento Terra com Pernas Estendidas (Barra)', 'Posterior', ARRAY['Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Segure a barra com pegada pronada (palmas para baixo). Talvez seja necessário usar wraps de punho com cargas elevadas.
Fique em pé com o tronco ereto e os pés afastados na largura dos ombros ou com um pouco menos. Os joelhos devem estar levemente flexionados. Esta é a posição inicial.
Mantendo os joelhos estacionários, abaixe a barra em direção ao dorso dos pés dobrando os quadris enquanto mantém as costas retas. Continue avançando como se fosse pegar algo no chão até sentir o alongamento nos isquiotibiais. Inspire durante este movimento.
Comece a elevar o tronco de volta à posição inicial estendendo os quadris. Expire durante este movimento.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Stiff-Legged_Barbell_Deadlift'),
  ('Levantamento Terra com Pernas Estendidas (Halteres)', 'Posterior', ARRAY['Glúteos','Costas']::text[], 'Haltere', 'Força', 'Iniciante', 'Segure dois halteres ao longo do corpo com os braços estendidos.
Fique em pé com o tronco ereto e os pés afastados na largura dos ombros ou com um pouco menos. Os joelhos devem estar levemente flexionados. Esta é a posição inicial.
Mantendo os joelhos estacionários, abaixe os halteres em direção ao dorso dos pés dobrando o tronco enquanto mantém as costas retas. Continue avançando como se fosse pegar algo no chão até sentir o alongamento nos isquiotibiais. Expire durante este movimento.
Comece a elevar o tronco de volta à posição inicial estendendo os quadris e o tronco. Inspire durante este movimento.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Stiff-Legged_Dumbbell_Deadlift'),
  ('Bom Dia com Barra e Pernas Estendidas', 'Costas', ARRAY['Glúteos','Posterior']::text[], 'Barra', 'Força', 'Iniciante', 'Este exercício é mais bem executado dentro de um suporte de agachamento por questões de segurança. Primeiro, posicione a barra no suporte na altura adequada. Com a carga selecionada, passe sob a barra e apoie-a na parte posterior dos ombros (levemente abaixo do pescoço).
Segure a barra com ambas as mãos em cada lado e a retire do suporte empurrando com as pernas e ao mesmo tempo endireitando o tronco.
Afaste-se do suporte e posicione as pernas em uma postura média com afastamento na largura dos ombros. Mantenha a cabeça erguida o tempo todo, pois olhar para baixo compromete o equilíbrio; mantenha também as costas retas. Esta será sua posição inicial.
Mantendo as pernas estacionárias, incline o tronco para frente dobrando os quadris enquanto inspira. Abaixe até o tronco estar paralelo ao chão.
Comece a elevar a barra expirando enquanto retorna o tronco à posição inicial.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Stiff_Leg_Barbell_Good_Morning'),
  ('Vacuum Abdominal', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique em pé com os pés afastados na largura dos ombros e coloque as mãos no quadril. Esta é a posição inicial.
Inspire o máximo de ar possível e, em seguida, expire ao máximo enquanto contrai o abdômen para dentro o mais longe possível e segure essa posição. Tente visualizar o umbigo encostando na coluna.
Uma contração isométrica dura cerca de 20 segundos. Durante esse tempo, tente respirar normalmente. Em seguida, inspire e relaxe o abdômen de volta à posição inicial.
Com a prática, tente realizar o exercício por mais de 20 segundos. Dica: você pode progredir até 40 a 60 segundos.
Repita pelo número de séries indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Stomach_Vacuum'),
  ('Pullover com Halter (Braços Estendidos)', 'Peito', ARRAY['Costas','Ombros','Tríceps']::text[], 'Haltere', 'Força', 'Intermediário', 'Posicione um halter em pé sobre um banco plano.
Garantindo que o halter fique firme no topo do banco, deite-se perpendicularmente ao banco (tronco transversal sobre ele, formando uma cruz) com apenas os ombros apoiados na superfície. Os quadris devem estar abaixo do banco e as pernas flexionadas com os pés firmes no chão. A cabeça ficará fora do banco.
Segure o halter com ambas as mãos e mantenha-o direto acima do peito com os braços estendidos. As palmas devem estar pressionadas contra a parte inferior de um dos lados do halter. Esta será sua posição inicial.
Atenção: certifique-se sempre de que o halter esteja bem preso. O uso de um halter com anilhas soltas pode fazer com que ele se desmonte e caia sobre o rosto.
Mantendo os braços estendidos, abaixe o peso lentamente em arco atrás da cabeça inspirando até sentir o alongamento no peito.
Nesse ponto, retorne o halter à posição inicial seguindo o mesmo arco e expire durante o movimento.
Segure o peso na posição inicial por um segundo e repita o movimento pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Straight-Arm_Dumbbell_Pullover'),
  ('Puxada com Braços Estendidos na Polia', 'Costas', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Comece segurando a barra larga da polia alta com uma pegada pronada (palmas para baixo) mais aberta que a largura dos ombros. Dê dois passos para trás.
Incline o tronco para frente na cintura cerca de 30 graus com os braços totalmente estendidos à frente e uma leve flexão nos cotovelos. Se os braços não estiverem totalmente estendidos, afaste-se um pouco mais. Com os braços totalmente estendidos e o tronco levemente inclinado, contraia os dorsais e prepare-se para iniciar.
Mantendo os braços estendidos, puxe a barra para baixo contraindo os dorsais até as mãos ficarem ao lado das coxas. Expire nesta fase.
Mantendo os braços estendidos, retorne à posição inicial, inspirando.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Straight-Arm_Pulldown'),
  ('Remada com Barra no Banco', 'Costas', ARRAY['Bíceps']::text[], 'Barra', 'Força', 'Iniciante', 'Coloque uma barra carregada em uma das extremidades de um banco. Em pé sobre o banco atrás da barra, adote uma pegada média pronada. Posicione os quadris para trás e o peito erguido, mantendo a coluna neutra. Esta será sua posição inicial.
Puxe a barra em direção ao tronco retraindo as escápulas e flexionando os cotovelos. Use um movimento controlado, sem solavancos.
Após uma breve pausa, retorne lentamente a barra à posição inicial, garantindo descer completamente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Straight_Bar_Bench_Mid_Rows'),
  ('Elevação Frontal com Barra no Banco Inclinado', 'Ombros', ARRAY['Costas']::text[], 'Barra', 'Força', 'Iniciante', 'Posicione uma barra no chão atrás da cabeceira de um banco inclinado.
Deite-se de bruços no banco. Com pegada pronada, pegue a barra no chão mantendo os braços estendidos. Deixe a barra pendurada diretamente para baixo. Esta será sua posição inicial.
Eleve a barra à frente da cabeça mantendo os braços estendidos.
Retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Straight_Raises_on_Incline_Bench'),
  ('Salto Cruzado Sobre Caixote', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Cardio', 'Iniciante', 'Posicione-se ao lado de um caixote com o pé interno sobre ele, próximo à borda.
Inicie o movimento balançando os braços para cima enquanto empurra com a perna de cima, saltando o mais alto possível. Tente impulsionar o joelho oposto para cima.
Aterrisse na posição oposta à inicial, no outro lado do caixote. O pé que estava no caixote ficará agora no chão, e o pé oposto estará no caixote.
Repita o movimento cruzando de volta para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Stride_Jump_Crossover'),
  ('Levantamento Terra Sumô', 'Posterior', ARRAY['Quadríceps','Antebraço','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione a barra carregada no chão. Aproxime-se de modo que a barra passe pelo meio dos pés. Os pés devem estar bem afastados, próximos às presilhas. Dobre os quadris para segurar a barra. Os braços devem estar diretamente abaixo dos ombros, por dentro das pernas, e você pode usar pegada pronada, mista ou hook grip. Relaxe os ombros, o que efetivamente alonga os braços.
Inspire, abaixe os quadris e olhe para frente com o peito erguido. Empurre o chão, abrindo os pés para os lados, com o peso na parte traseira dos pés. Estenda quadris e joelhos.
Conforme a barra passa pelos joelhos, incline o tronco para trás e projete os quadris contra a barra, aproximando as escápulas.
Retorne o peso ao chão dobrando os quadris e controlando o movimento na descida.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sumo_Deadlift'),
  ('Levantamento Terra Sumô com Elásticos', 'Posterior', ARRAY['Quadríceps','Antebraço','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Para usar elásticos curtos, simplesmente passe-os pela barra antes de começar e entre neles para se posicionar. Certifique-se de que fiquem sob a parte traseira do pé, exatamente onde você empurra o chão.
Posicione a barra carregada no chão. Aproxime-se de modo que a barra passe pelo meio dos pés. Os pés devem estar bem afastados, próximos às presilhas. Dobre os quadris para segurar a barra. Os braços devem estar diretamente abaixo dos ombros, por dentro das pernas, e você pode usar pegada pronada, mista ou hook grip.
Inspire, abaixe os quadris e olhe para frente com o peito erguido. Empurre o chão, abrindo os pés para os lados, com o peso na parte traseira dos pés. Estenda quadris e joelhos.
Conforme a barra passa pelos joelhos, incline o tronco para trás e projete os quadris contra a barra, aproximando as escápulas.
Retorne o peso ao chão dobrando os quadris e controlando o movimento na descida.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sumo_Deadlift_with_Bands'),
  ('Levantamento Terra Sumo com Correntes', 'Posterior', ARRAY['Glúteos','Quadríceps','Antebraço','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Prenda as correntes nas extremidades da barra ou drapeie o centro sobre ela para aumentar a carga progressivamente ao longo do movimento. Tente manter as pontas das correntes afastadas das anilhas para não batê-las ao baixar o peso.
Com a barra no chão, posicione-se de forma que ela passe pelo meio dos pés. Os pés devem estar bem afastados, próximos aos colares da barra. Flexione o quadril para pegar a barra. Os braços devem estar diretamente abaixo dos ombros, por dentro das pernas. Use pegada pronada, mista ou em gancho. Relaxe os ombros para alongar os braços.
Inspire, abaixe o quadril e olhe para frente com o peito erguido. Empurre o chão para baixo, afastando os pés, com o peso na metade posterior dos pés. Estenda quadril e joelhos.
Quando a barra passar pelos joelhos, incline o tronco para trás e empurre o quadril contra a barra, retraindo as escápulas.
Retorne o peso ao chão flexionando o quadril e controlando o peso na descida.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Sumo_Deadlift_with_Chains'),
  ('Superman', 'Costas', ARRAY['Glúteos','Posterior']::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Deite-se de bruços no chão ou em um colchonete com os braços totalmente estendidos à frente. Esta é a posição inicial.
Simultaneamente, eleve os braços, as pernas e o peito do chão e mantenha a contração por 2 segundos. Dica: contraia a lombar para obter os melhores resultados. Expire durante o movimento. Na posição contraída, seu corpo deve lembrar o Superman voando.
Lentamente, retorne os braços, as pernas e o peito à posição inicial enquanto inspira.
Repita pelo número de repetições indicado no seu programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Superman'),
  ('Arremesso de Bola com Peito em Supino', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Bola', 'Cardio', 'Iniciante', 'Este exercício é ótimo para treinar passes de peito quando não há parceiro ou parede disponível. Deite-se de costas no chão com os joelhos dobrados.
Posicione a bola sobre o peito, segurando-a com as duas mãos embaixo.
Empurre explosivamente, estendendo os cotovelos para arremessar a bola diretamente acima de você com o máximo de altura possível.
Receba a bola com as duas mãos conforme ela desce.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Supine_Chest_Throw'),
  ('Arremesso com Um Braço Acima da Cabeça em Supino', 'Abdômen', ARRAY['Peito','Costas','Ombros']::text[], 'Bola', 'Cardio', 'Iniciante', 'Deite-se de costas no chão com os joelhos dobrados. Segure a bola com uma mão e estenda o braço totalmente atrás da cabeça. Esta é a posição inicial.
Inicie o movimento pelo ombro, arremessando a bola diretamente à frente enquanto senta, buscando a maior distância possível.
A bola pode ser arremessada para um parceiro ou contra uma parede.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Supine_One-Arm_Overhead_Throw'),
  ('Arremesso com Dois Braços Acima da Cabeça em Supino', 'Abdômen', ARRAY['Peito','Costas','Ombros']::text[], 'Bola', 'Cardio', 'Iniciante', 'Deite-se de costas no chão com os joelhos dobrados.
Segure a bola com as duas mãos e estenda os braços totalmente atrás da cabeça. Esta é a posição inicial.
Inicie o movimento pelos ombros, arremessando a bola diretamente à frente enquanto senta, buscando a maior distância possível.
A bola pode ser arremessada para um parceiro ou contra uma parede.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Supine_Two-Arm_Overhead_Throw'),
  ('Deslizamento Suspenso (Fallout)', 'Abdômen', ARRAY['Peito','Costas','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Ajuste as alças de suspensão para uma altura adequada, abaixo do nível da cintura.
De pé, segure as alças e incline o corpo para frente, posicionando-se como em uma flexão inclinada. Esta é a posição inicial.
Mantendo os braços estendidos, incline-se ainda mais para frente, aproximando o corpo do chão e permitindo que os ombros se estendam, elevando os braços acima da cabeça.
Mantenha a coluna neutra e o restante do corpo reto. Apenas os ombros devem se mover.
Faça uma pausa na contração máxima e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Suspended_Fallout'),
  ('Flexão Suspensa', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Outro', 'Força', 'Iniciante', 'Fixe as alças de suspensão com segurança no topo de um rack ou outra estrutura firme.
Segure uma alça em cada mão e posicione-se em prancha de flexão. Fique o mais próximo possível da posição paralela ao chão com os braços estendidos, mantendo boa postura.
Com o tronco reto e firme, desça lentamente flexionando os cotovelos.
Continue até os cotovelos ultrapassarem 90 graus, faça uma pausa e então estenda os braços para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Suspended_Push-Up'),
  ('Abdominal Invertido Suspenso', 'Abdômen', ARRAY[]::text[], 'Outro', 'Força', 'Iniciante', 'Fixe as alças de suspensão com as pegas a cerca de 30 cm do chão. Posicione-se em prancha de flexão de frente para longe do rack.
Coloque os pés nas alças. Mantenha postura reta, não deixando o quadril cair. Esta é a posição inicial.
Inicie o movimento flexionando joelhos e quadril, puxando os joelhos em direção ao tronco. Ao fazer isso, incline a pelve anteriormente, permitindo que a coluna flexione.
No ponto máximo do movimento controlado, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Suspended_Reverse_Crunch'),
  ('Remada Suspensa', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Iniciante', 'Ajuste as alças na altura do peito. Segure uma alça em cada mão e incline o corpo para trás. Mantenha o tronco ereto, cabeça e peito elevados e os braços totalmente estendidos. Esta é a posição inicial.
Inicie o movimento flexionando os cotovelos e retraindo as escápulas simultaneamente.
Ao concluir o movimento, faça uma pausa e retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Suspended_Row'),
  ('Agachamento Unilateral Suspenso', 'Quadríceps', ARRAY['Glúteos','Panturrilha','Posterior']::text[], 'Outro', 'Força', 'Intermediário', 'Ajuste as alças de suspensão para que fiquem entre 45 e 75 cm do chão.
De costas para o equipamento, coloque o pé traseiro na alça atrás de você. Mantenha o olhar à frente e o peito erguido, com o joelho levemente dobrado. Esta é a posição inicial.
Desça flexionando joelho e quadril até se aproximar do chão. Mantenha o peso no calcanhar do pé de apoio e a postura durante todo o exercício.
No ponto mais baixo do movimento, inverta o movimento estendendo quadril e joelho para retornar à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Suspended_Split_Squat'),
  ('Svend Press', 'Peito', ARRAY['Antebraço','Ombros','Tríceps']::text[], 'Outro', 'Força', 'Iniciante', 'Comece em pé.
Pressione duas anilhas leves entre as palmas das mãos. Segure as anilhas próximas ao peito, criando uma contração isométrica nos músculos peitoral. Os dedos devem estar apontados para frente. Esta é a posição inicial.
Comprima as anilhas entre as palmas e estenda os braços diretamente à frente em um movimento controlado.
Faça uma pausa no ponto final e retorne lentamente à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Svend_Press'),
  ('Remada T-Bar com Pegador', 'Costas', ARRAY['Bíceps']::text[], 'Barra', 'Força', 'Iniciante', 'Encaixe a barra em um landmine ou em um canto para fixá-la. Carregue o peso adequado na extremidade livre.
Fique sobre a barra e posicione um pegador duplo (Double D) ao redor dela, próximo ao colar. Use quadril e pernas para se levantar à posição em pé.
Adote uma postura com os pés afastados, quadril para trás e peito erguido. Os braços devem estar estendidos. Esta é a posição inicial.
Puxe o peso em direção ao abdômen superior retraindo as escápulas e flexionando os cotovelos. Não balance o corpo nem use impulso durante o movimento.
Após uma breve pausa, retorne à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'T-Bar_Row_with_Handle'),
  ('Tate Press', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Haltere', 'Força', 'Intermediário', 'Deite-se em um banco plano com um halter em cada mão sobre as coxas. As palmas devem estar voltadas uma para a outra.
Use as coxas para ajudar a elevar os halteres um de cada vez até a posição à frente, na largura dos ombros. Os cotovelos devem estar apontados para fora com pegada pronada (palmas para frente). Esta é a posição inicial.
Mantendo a parte superior dos braços estacionária, mova os halteres para dentro e para baixo em movimento semicircular até tocarem a parte superior do peito, inspirando. Mantenha controle total dos halteres e não os apoie no peito.
Expirando, empurre os halteres para cima usando o tríceps no mesmo movimento semicircular invertido. Tente mantê-los juntos durante a subida. Trave os braços na posição contraída, segure por um segundo e volte lentamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita pelo número de repetições prescrito no seu programa de treino.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Tate_Press'),
  ('Abertura (Straddle)', 'Posterior', ARRAY['Quadríceps','Panturrilha']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sente-se no chão em posição ereta e abra as pernas à frente em forma de V.
Com as mãos no chão, incline-se para frente o máximo possível. Mantenha por 10 a 20 segundos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'The_Straddle'),
  ('Cadeira Abdutora', 'Glúteos', ARRAY[]::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina abdutora e selecione um peso adequado. Com as pernas corretamente posicionadas, segure as alças em cada lado. Todo o tronco (acima da cintura) deve permanecer estático. Esta é a posição inicial.
Pressione suavemente a máquina com as pernas, afastando-as enquanto expira.
Sinta a contração por um segundo e comece a retornar as pernas à posição inicial enquanto inspira. Lembre-se de manter o tronco estático para evitar lesões.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Thigh_Abductor'),
  ('Cadeira Adutora', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Máquina', 'Força', 'Iniciante', 'Sente-se na máquina adutora e selecione um peso adequado. Com as pernas corretamente posicionadas nos apoios, segure as alças em cada lado. Todo o tronco (acima da cintura) deve permanecer estático. Esta é a posição inicial.
Pressione suavemente a máquina com as pernas, aproximando-as enquanto expira.
Sinta a contração por um segundo e comece a retornar as pernas à posição inicial enquanto inspira. Lembre-se de manter o tronco estático e evitar movimentos bruscos para prevenir lesões.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Thigh_Adductor'),
  ('Virada de Pneu', 'Quadríceps', ARRAY['Panturrilha','Peito','Antebraço','Glúteos','Posterior','Costas','Ombros','Tríceps']::text[], 'Outro', 'Força', 'Intermediário', 'Agache-se e pegue a parte inferior do pneu pela banda de rodagem, posicionando os pés um pouco para trás. O peito deve estar em contato com o pneu.
Para levantar o pneu, estenda quadril, joelhos e tornozelos, empurrando-o para cima.
Quando o pneu atingir cerca de 45 graus, dê um passo à frente e empurre um joelho contra ele. Ao mesmo tempo, reposicione as mãos na parte superior e empurre com toda a força para completar a virada. Repita conforme necessário.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Tire_Flip'),
  ('Toque nos Pés (Toe Touchers)', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Deite-se no chão ou em um colchonete com as costas pressionadas contra o chão. Os braços devem estar ao longo do corpo com as palmas voltadas para baixo.
Mantenha as pernas juntas. Eleve lentamente as pernas até ficarem quase perpendiculares ao chão, com leve flexão nos joelhos. Os pés devem estar paralelos ao chão.
Mova os braços para que fiquem totalmente estendidos a 45 graus do chão. Esta é a posição inicial.
Mantendo a lombar pressionada contra o chão, eleve lentamente o tronco e tente tocar os dedos dos pés com as mãos. Expire durante essa parte do exercício.
Baixe lentamente o tronco e os braços de volta à posição inicial enquanto inspira. Mantenha os braços estendidos apontando para os pés.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Toe_Touchers'),
  ('Rotação de Tronco', 'Abdômen', ARRAY[]::text[], 'Bola', 'Alongamento', 'Iniciante', 'Fique em pé segurando uma bola de exercício com as duas mãos. Estenda os braços de modo que a bola fique diretamente à frente. Esta é a posição inicial.
Gire o tronco para um lado, mantendo os olhos na bola. Em seguida, gire para o lado oposto. Repita de 10 a 20 vezes.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Torso_Rotation'),
  ('Corrida/Caminhada em Trilha', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Nenhum', 'Cardio', 'Iniciante', 'Correr ou caminhar em trilhas eleva rapidamente o ritmo cardíaco. Use calçados adequados. Ao subir, os músculos da panturrilha e glúteos são bem solicitados; ao descer, joelhos, articulações e tornozelos absorvem o impacto. Dê passos menores na descida, mantenha os joelhos dobrados para amortecer e reduza o ritmo para evitar quedas.
Uma pessoa de 68 kg pode queimar mais de 200 calorias em 30 minutos de caminhada em subida, contra 175 em superfície plana. Correndo na trilha, a mesma pessoa pode queimar mais de 500 calorias em 30 minutos.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Trail_Running_Walking'),
  ('Levantamento Terra com Barra Hexagonal', 'Quadríceps', ARRAY['Glúteos','Posterior']::text[], 'Outro', 'Força', 'Iniciante', 'Carregue a barra hexagonal (trap bar) com o peso adequado e posicione-se no centro da estrutura, segurando as duas alças.
Abaixe o quadril, olhe para frente e mantenha o peito erguido.
Inicie o movimento empurrando o chão pelos calcanhares, estendendo quadril e joelhos. Evite arredondar as costas em qualquer momento.
Ao concluir o movimento, baixe o peso de volta ao chão de forma controlada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Trap_Bar_Deadlift'),
  ('Tríceps com Halter (Kickback)', 'Tríceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Segure um halter em cada mão com as palmas voltadas para o tronco. Mantenha as costas retas com leve flexão nos joelhos e incline o tronco para frente na cintura até ficar quase paralelo ao chão. Mantenha a cabeça elevada. A parte superior dos braços deve estar próxima ao tronco e paralela ao chão; os antebraços apontam para o chão, formando um ângulo de 90 graus com a parte superior. Esta é a posição inicial.
Mantendo a parte superior dos braços estacionária, expire e use o tríceps para estender os braços completamente, movendo apenas os antebraços.
Após uma breve pausa na contração máxima, inspire e retorne lentamente os halteres à posição inicial.
Repita pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Tricep_Dumbbell_Kickback'),
  ('Alongamento Lateral do Tríceps', 'Tríceps', ARRAY['Ombros']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Leve o braço direito cruzado na frente do corpo e sobre o ombro esquerdo, segurando o cotovelo com a mão esquerda até sentir o alongamento no tríceps. Repita para o outro braço.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Tricep_Side_Stretch'),
  ('Extensão de Tríceps Acima da Cabeça com Corda na Polia', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Acople uma corda à polia baixa. Selecione o peso adequado, segure a corda com as duas mãos e fique de costas para o cabo.
Posicione as mãos atrás da cabeça com os cotovelos apontados para cima. Os cotovelos devem partir flexionados. Pode escalonar os pés e inclinar levemente o tronco para longe da máquina para maior estabilidade. Esta é a posição inicial.
Para executar o movimento, estenda os cotovelos mantendo a parte superior do braço fixo, elevando as mãos acima da cabeça.
Contraia o tríceps no ponto máximo e retorne lentamente o peso à posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Triceps_Overhead_Extension_with_Rope'),
  ('Tríceps na Polia (Barra Reta ou Angulada)', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Acople uma barra reta ou angulada à polia alta e segure com pegada pronada (palmas para baixo) na largura dos ombros.
Fique em pé com o tronco ereto e uma leve inclinação para frente. Mantenha a parte superior dos braços próxima ao corpo e perpendicular ao chão. Os antebraços devem apontar para a polia. Esta é a posição inicial.
Usando o tríceps, empurre a barra para baixo até tocar a parte frontal das coxas com os braços totalmente estendidos e perpendiculares ao chão. A parte superior dos braços permanece estática; apenas os antebraços se movem. Expire durante o movimento.
Após um segundo na posição contraída, retorne a barra lentamente à posição inicial. Inspire durante essa fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Triceps_Pushdown'),
  ('Tríceps na Polia com Corda', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Acople uma corda à polia alta e segure com pegada neutra (palmas voltadas uma para a outra).
Fique em pé com o tronco ereto e uma leve inclinação para frente. Mantenha a parte superior dos braços próxima ao corpo e perpendicular ao chão. Os antebraços devem apontar para a polia com as palmas voltadas uma para a outra. Esta é a posição inicial.
Usando o tríceps, empurre a corda para baixo separando as extremidades para os lados das coxas. No final do movimento, os braços estão totalmente estendidos e perpendiculares ao chão. A parte superior dos braços permanece estática; apenas os antebraços se movem. Expire durante o movimento.
Após um segundo na posição contraída, retorne a corda lentamente à posição inicial. Inspire durante essa fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Triceps_Pushdown_-_Rope_Attachment'),
  ('Tríceps na Polia com Barra V', 'Tríceps', ARRAY[]::text[], 'Cabo', 'Força', 'Iniciante', 'Acople uma barra V à polia alta e segure com pegada pronada (palmas para baixo) na largura dos ombros.
Fique em pé com o tronco ereto e uma leve inclinação para frente. Mantenha a parte superior dos braços próxima ao corpo e perpendicular ao chão. Os antebraços devem apontar para a polia. Os polegares devem estar mais altos que os dedos mínimos. Esta é a posição inicial.
Usando o tríceps, empurre a barra para baixo até tocar a parte frontal das coxas com os braços totalmente estendidos e perpendiculares ao chão. A parte superior dos braços permanece estática; apenas os antebraços se movem. Expire durante o movimento.
Após um segundo na posição contraída, retorne a barra V lentamente à posição inicial. Inspire durante essa fase.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Triceps_Pushdown_-_V-Bar_Attachment'),
  ('Alongamento de Tríceps', 'Tríceps', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Leve uma mão atrás da cabeça, segure o cotovelo com a outra mão e puxe suavemente. Mantenha por 10 a 20 segundos e troque de lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Triceps_Stretch'),
  ('Abdominal Encaixado (Tuck Crunch)', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Deite-se no chão ou em um colchonete com as costas pressionadas contra o chão. Os braços devem estar ao longo do corpo com as palmas voltadas para baixo.
Cruze as pernas enrolando um tornozelo ao redor do outro. Eleve lentamente as pernas até as coxas ficarem perpendiculares ao chão com leve flexão nos joelhos. Os joelhos e os dedos dos pés devem estar paralelos ao chão (não as coxas).
Retire os braços do chão e cruze-os sobre o peito. Esta é a posição inicial.
Mantendo a lombar pressionada contra o chão, eleve lentamente o tronco. Expire durante essa parte do exercício.
Retorne lentamente o tronco à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Tuck_Crunch'),
  ('Rosca Scott com Dois Halteres', 'Bíceps', ARRAY[]::text[], 'Haltere', 'Força', 'Iniciante', 'Pegue um halter com cada braço e apoie a parte superior dos braços sobre o banco Scott ou banco inclinado. Os halteres devem estar na altura dos ombros. Esta é a posição inicial.
Inspirando, baixe lentamente os halteres até o braço estar totalmente estendido e o bíceps completamente alongado.
Expirando, use o bíceps para rosquear os pesos até a contração máxima, com os halteres na altura dos ombros.
Contraia o bíceps por um segundo na posição final e repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Two-Arm_Dumbbell_Preacher_Curl'),
  ('Clean com Dois Kettlebells', 'Ombros', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione dois kettlebells entre os pés. Para a posição inicial, projete o quadril para trás e olhe para frente.
Suba os kettlebells até os ombros estendendo pernas e quadril enquanto os eleva em direção aos ombros. Gire os pulsos durante o movimento.
Retorne os kettlebells à posição inicial e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Two-Arm_Kettlebell_Clean'),
  ('Jerk com Dois Kettlebells', 'Ombros', ARRAY['Panturrilha','Quadríceps','Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Suba dois kettlebells até os ombros estendendo pernas e quadril enquanto os eleva, girando os pulsos de modo que as palmas fiquem voltadas para frente. Agache levemente e inverta o movimento com explosão, impulsionando os kettlebells acima da cabeça. Imediatamente após o impulso inicial, agache novamente para se posicionar sob os kettlebells. Com os kettlebells travados acima, fique em pé para concluir o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Two-Arm_Kettlebell_Jerk'),
  ('Desenvolvimento Militar com Dois Kettlebells', 'Ombros', ARRAY['Tríceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Suba dois kettlebells até os ombros estendendo pernas e quadril enquanto os eleva, girando os pulsos de modo que as palmas fiquem voltadas para frente.
Pressione os kettlebells para cima e para fora. Quando passarem pela cabeça, incline o tronco em direção ao peso de forma que os kettlebells fiquem alinhados atrás da cabeça. Contraia o dorsal, os glúteos e o abdômen para maior estabilidade.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Two-Arm_Kettlebell_Military_Press'),
  ('Remada com Dois Kettlebells', 'Costas', ARRAY['Bíceps']::text[], 'Kettlebell', 'Força', 'Intermediário', 'Posicione dois kettlebells à frente dos pés. Flexione levemente os joelhos e projete o quadril para trás o máximo possível ao inclinar o tronco para frente na posição inicial.
Segure os dois kettlebells e puxe-os em direção ao abdômen, retraindo as escápulas e flexionando os cotovelos. Mantenha as costas retas. Desça e repita.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Two-Arm_Kettlebell_Row'),
  ('Puxada com Pegada Supinada na Polia', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se na máquina de puxada com a barra larga acoplada à polia superior. Ajuste o apoio de joelhos para sua altura — ele impede que o corpo se eleve com a resistência.
Segure a barra com as palmas voltadas para o tronco (pegada supinada). As mãos devem estar mais próximas entre si do que a largura dos ombros.
Com os braços estendidos à frente segurando a barra, incline o tronco cerca de 30 graus para trás, criando uma curvatura na lombar e projetando o peito. Esta é a posição inicial.
Expirando, puxe a barra para baixo até tocar a parte superior do peito, puxando os ombros e a parte superior dos braços para baixo e para trás. Dica: concentre-se em contrair as costas no ponto máximo e mantenha os cotovelos próximos ao corpo. O tronco permanece estático; apenas os braços se movem. Os antebraços servem apenas para segurar a barra.
Após um segundo na posição contraída, inspirando, suba lentamente a barra até a posição inicial com os braços totalmente estendidos e o dorsal completamente alongado.
Repita pelo número de repetições prescrito.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Underhand_Cable_Pulldowns'),
  ('Abraço de Coxas para Alongamento das Costas', 'Posterior', ARRAY['Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Sentado, incline o tronco para frente e abraçe as coxas por baixo com os dois braços.
Mantenha os joelhos juntos e as pernas estendidas à frente enquanto aproxima o peito dos joelhos. Você também pode alongar a região médio-dorsal puxando as costas para longe dos joelhos enquanto os abraça.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Upper_Back-Leg_Grab'),
  ('Alongamento das Costas Superiores', 'Costas', ARRAY[]::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Entrelace os dedos com os polegares apontando para baixo, arredonde os ombros e estenda os braços para frente.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Upper_Back_Stretch'),
  ('Remada Alta com Barra', 'Ombros', ARRAY['Costas']::text[], 'Barra', 'Força', 'Iniciante', 'Segure a barra com pegada pronada, ligeiramente mais fechada que a largura dos ombros. A barra deve estar apoiada na parte superior das coxas com os braços estendidos e leve flexão dos cotovelos. Mantenha as costas retas. Esta é a posição inicial.
Expire e use os deltoides laterais para elevar a barra, levantando os cotovelos para cima e para os lados. Mantenha a barra próxima ao corpo durante o movimento. Continue até quase tocar o queixo. Dica: os cotovelos guiam o movimento e devem estar sempre acima dos antebraços. Mantenha o tronco estático e faça uma pausa de um segundo no ponto máximo.
Desça a barra lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Upright_Barbell_Row'),
  ('Remada Alta na Polia', 'Costas', ARRAY['Ombros']::text[], 'Cabo', 'Força', 'Intermediário', 'Segure o acessório de barra reta acoplado à polia baixa com pegada pronada (palmas voltadas para as coxas), ligeiramente mais fechada que a largura dos ombros. A barra deve estar apoiada sobre as coxas com os braços estendidos e leve flexão nos cotovelos. Mantenha as costas retas. Esta é a posição inicial.
Use os deltoides laterais para elevar a barra enquanto expira. Mantenha a barra próxima ao corpo durante o movimento. Continue até quase tocar o queixo. Dica: os cotovelos guiam o movimento e devem estar sempre acima dos antebraços. Mantenha o tronco estático e faça uma pausa de um segundo no ponto máximo.
Desça a barra lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Upright_Cable_Row'),
  ('Remada Alta com Elástico', 'Costas', ARRAY['Ombros']::text[], 'Elástico', 'Força', 'Iniciante', 'Pise sobre o elástico de modo que a tensão comece no comprimento total dos braços. Segure as alças com pegada pronada (palmas voltadas para as coxas), ligeiramente mais fechada que a largura dos ombros. As alças devem estar sobre as coxas com os braços estendidos e leve flexão nos cotovelos. Mantenha as costas retas. Esta é a posição inicial.
Use os deltoides laterais para elevar as alças enquanto expira. Mantenha as alças próximas ao corpo durante o movimento. Continue até quase tocar o queixo. Dica: os cotovelos guiam o movimento e devem estar sempre acima dos antebraços. Mantenha o tronco estático e faça uma pausa de um segundo no ponto máximo.
Desça as alças lentamente à posição inicial enquanto inspira.
Repita pelo número de repetições recomendado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Upright_Row_-_With_Bands'),
  ('Alongamento para Cima', 'Ombros', ARRAY['Peito','Costas']::text[], 'Nenhum', 'Alongamento', 'Iniciante', 'Estenda ambas as mãos diretamente acima da cabeça, com as palmas se tocando.
Empurre as mãos lentamente para cima e para trás, mantendo as costas retas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Upward_Stretch'),
  ('Puxada com V-Bar', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Intermediário', 'Sente-se na máquina de puxada com o V-Bar acoplado à polia superior.
Ajuste o apoio de joelhos da máquina para a sua altura. Esse apoio evita que o seu corpo seja levantado pela resistência presa à barra.
Segure o V-Bar com as palmas voltadas uma para a outra (pegada neutra). Abra o peito e incline levemente o tronco para trás (cerca de 30 graus) para recrutar melhor o dorsal. Essa é a posição inicial.
Usando o dorsal, puxe a barra para baixo enquanto aperta as escápulas. Continue até o peito quase tocar o V-Bar. Expire durante o movimento. Dica: mantenha o tronco estático durante todo o exercício.
Após segurar um segundo na posição contraída, suba a barra lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'V-Bar_Pulldown'),
  ('Barra Fixa com V-Bar', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Corpo', 'Força', 'Iniciante', 'Posicione o centro do V-Bar no centro da barra fixa (caso a estação de barra que você usa não tenha pegadas neutras). As alças do V-Bar devem ficar voltadas para baixo, permitindo que você se suspenda pela barra por meio das alças.
Com o V-Bar bem fixado, segure cada lado e fique suspenso. Abra o peito e incline levemente o tronco para trás para recrutar melhor o dorsal. Essa é a posição inicial.
Usando o dorsal, puxe o tronco para cima enquanto inclina levemente a cabeça para trás, evitando bater na barra. Continue até o peito quase tocar o V-Bar. Expire durante o movimento.
Após segurar um segundo na posição contraída, desça o corpo lentamente até a posição inicial enquanto inspira.
Repita pelo número de repetições indicado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'V-Bar_Pullup'),
  ('Swing Vertical com Halter', 'Posterior', ARRAY['Glúteos','Quadríceps','Ombros']::text[], 'Haltere', 'Cardio', 'Iniciante', 'Deixe o halter suspenso na extensão dos braços entre as pernas, segurando-o com as duas mãos. Mantenha as costas retas e a cabeça erguida.
Balance o halter entre as pernas, flexionando os quadris e dobrando levemente os joelhos.
Reverta o movimento com força, estendendo quadris, joelhos e tornozelos para se impulsionar para cima, balançando o halter acima da cabeça.
Ao aterrissar, absorva o impacto com as pernas e traga o halter de volta ao tronco antes da próxima repetição.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Vertical_Swing'),
  ('Caminhada na Esteira', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Máquina', 'Cardio', 'Iniciante', 'Suba na esteira e selecione a opção desejada no painel. A maioria das esteiras tem um modo manual, ou você pode escolher um programa. Normalmente é possível inserir sua idade e peso para estimar as calorias gastas. A inclinação pode ser ajustada para aumentar a intensidade do treino.
A esteira oferece praticidade, benefícios cardiovasculares e geralmente tem menos impacto do que caminhar ao ar livre. Ao caminhar, mantenha um ritmo moderado a acelerado — não um passeio tranquilo. Por ser uma atividade de menor intensidade, a caminhada gasta menos calorias do que outras atividades, mas ainda traz ótimos benefícios. Uma pessoa de 68 kg queima cerca de 175 calorias caminhando a 6,5 km/h por 30 minutos, contra 450 calorias correndo no dobro da velocidade. Mantenha a postura correta enquanto caminha e segure nas alças apenas quando necessário, como ao descer da esteira ou verificar a frequência cardíaca.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Walking_Treadmill'),
  ('Extensão Lombar com Bola e Carga', 'Costas', ARRAY['Glúteos','Posterior']::text[], 'Bola', 'Força', 'Intermediário', 'Deite sobre a bola de exercícios com o tronco pressionado contra ela e paralelo ao chão. As pontas dos pés devem estar apoiadas no chão para ajudar no equilíbrio. Coloque um anilha sob o queixo ou atrás do pescoço. Essa é a posição inicial.
Suba o tronco lentamente dobrando na cintura e na lombar. Lembre-se de expirar durante o movimento.
Segure a contração na lombar por um segundo e desça o tronco até a posição inicial enquanto inspira.
Repita pela quantidade de repetições indicada no seu programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Ball_Hyperextension'),
  ('Flexão Lateral na Bola com Carga', 'Abdômen', ARRAY[]::text[], 'Bola', 'Força', 'Intermediário', 'Deite sobre a bola de exercícios com o lado esquerdo do tronco (cintura, quadril e ombro) pressionado contra ela.
Os pés devem estar no chão enquanto as pernas ficam cruzadas e suspensas na bola. Segure um anilha com a mão direita diretamente ao lado direito da cabeça. Dica: certifique-se de que a face lisa do anilha esteja apoiada contra a cabeça.
Coloque o braço esquerdo cruzado sobre o tronco, com a palma sobre o oblíquo. Deve haver um ângulo reto entre o antebraço e o braço esquerdo. Essa é a posição inicial.
Suba o lado do tronco realizando uma flexão lateral na cintura enquanto expira.
Segure a contração por um segundo e desça lentamente até a posição inicial enquanto inspira.
Repita pela quantidade de repetições indicada.
Troque os lados e repita o exercício.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Ball_Side_Bend'),
  ('Mergulho no Banco com Carga', 'Tríceps', ARRAY['Peito','Ombros']::text[], 'Outro', 'Força', 'Intermediário', 'Para este exercício, posicione um banco atrás de você e outro à sua frente. Com os bancos perpendiculares ao corpo, apoie as mãos na borda do banco traseiro, próximas ao corpo e afastadas na largura dos ombros. Os braços devem estar totalmente estendidos.
Estenda as pernas para frente sobre o outro banco. As pernas devem estar paralelas ao chão enquanto o tronco fica perpendicular ao chão. Peça ao parceiro para colocar o halter no seu colo. Observação: este exercício é melhor realizado com um parceiro, pois posicionar o peso sozinho é difícil e pode causar lesões. Essa é a posição inicial.
Desça o corpo lentamente enquanto inspira, dobrando os cotovelos até o ângulo entre o braço e o antebraço ficar um pouco menor que 90 graus. Dica: mantenha os cotovelos o mais próximos possível durante todo o movimento. Os antebraços devem apontar sempre para baixo.
Empurre o corpo de volta para cima usando os tríceps até a posição inicial enquanto expira.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Bench_Dip'),
  ('Abdominal com Carga', 'Abdômen', ARRAY[]::text[], 'Bola', 'Força', 'Iniciante', 'Deite de costas com os pés apoiados no chão ou sobre um banco com os joelhos dobrados em 90 graus.
Segure um peso no peito ou estendido acima do tronco. Essa é a posição inicial.
Expire e suba os ombros lentamente do chão. Os ombros devem se elevar cerca de 10 cm enquanto a lombar permanece no chão.
No topo do movimento, contraia o abdômen e segure por uma breve pausa.
Inspire e desça lentamente até a posição inicial.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Crunches'),
  ('Agachamento com Salto e Carga', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Posicione uma barra com carga leve sobre a parte superior das costas. Você também pode usar um colete com peso, saco de areia ou outro tipo de resistência.
O peso deve ser leve o suficiente para não comprometer a velocidade do movimento. Os pés devem estar ligeiramente além da largura dos ombros com a cabeça e o peito erguidos. Essa é a posição inicial.
Usando um contramovimento, agache parcialmente e reverta imediatamente a direção para se impulsionar do chão, estendendo quadris, joelhos e tornozelos. Mantenha a boa postura durante o salto.
Ao retornar ao chão, absorva o impacto com as pernas.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Jump_Squat'),
  ('Barra Fixa com Carga', 'Costas', ARRAY['Bíceps']::text[], 'Outro', 'Força', 'Intermediário', 'Acople um peso ao cinto de mergulho e prenda-o na cintura. Segure a barra fixa com as palmas voltadas para frente. Para uma pegada média, as mãos devem estar afastadas na largura dos ombros. Ambos os braços devem estar estendidos segurando a barra na pegada escolhida.
Incline o tronco cerca de 30 graus para trás, criando uma curvatura na lombar e abrindo o peito. Essa é a posição inicial.
Expire e puxe o tronco para cima até a cabeça ultrapassar as mãos. Concentre-se em apertar as escápulas para baixo e para trás ao atingir a posição contraída.
Após um breve momento na posição contraída, inspire e desça o tronco lentamente até a posição inicial com os braços estendidos e os dorsais totalmente alongados.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Pull_Ups'),
  ('Sissy Squat com Carga', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Avançado', 'Fique em pé com os pés na largura dos ombros e os dedos levantados. Use uma mão para se apoiar nas barras do rack de agachamento e o braço oposto para segurar um anilha sobre o peito. Essa é a posição inicial.
Usando um braço para se equilibrar, dobre os joelhos e desça o tronco em direção ao chão projetando o quadril e os joelhos para frente. Inspire ao descer e pare quando a coxa e a perna formarem quase 90 graus. Segure a posição de alongamento por um segundo.
Após o segundo de pausa, use os quadríceps para subir o tronco de volta à posição inicial. Expire ao subir.
Repita pela quantidade de vezes indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Sissy_Squat'),
  ('Abdominal com Carga e Elástico', 'Abdômen', ARRAY[]::text[], 'Outro', 'Força', 'Intermediário', 'Prenda os elásticos na base do banco declinado. Posicione as alças voltadas para o interior do banco, de forma que ao deitar você consiga alcançá-las com as duas mãos.
Encaixe as pernas no apoio do banco declinado até ficarem bem fixadas. Segure os elásticos com as duas mãos usando uma pegada pronada (palmas para frente). Posicione as alças próximas à clavícula e gire os pulsos para a pegada neutra (palmas voltadas para o tronco). Observação: os braços devem permanecer estáticos durante todo o exercício. Essa é a posição inicial.
Suba o tronco até ficar perpendicular ao chão enquanto expira. Segure a contração por um segundo e desça o tronco até a posição inicial enquanto inspira.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Sit-Ups_-_With_Bands'),
  ('Agachamento com Cinto de Peso', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Outro', 'Força', 'Intermediário', 'Comece posicionando dois bancos planos afastados entre si na largura dos ombros. Fique em cima deles e prenda o cinto com peso na cintura com a carga que se sentir confortável. Certifique-se de que os dedos dos pés apontem para fora.
Fique em pé com o peso suspenso entre as pernas e estenda os braços para os lados do corpo. Essa é a posição inicial.
Dobre os joelhos mantendo a postura ereta com a cabeça erguida. Continue descendo até o ângulo entre a coxa e a panturrilha ficar um pouco menor que 90 graus (ponto em que as coxas estão abaixo da linha paralela ao chão). Inspire durante essa fase. Dica: se o exercício for executado corretamente, a parte da frente dos joelhos deve formar uma linha imaginária reta com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha imaginária (passando dos dedos dos pés), você está sobrecarregando indevidamente o joelho e o exercício está sendo executado de forma incorreta.
Suba empurrando o banco com a parte da frente do pé, principalmente, enquanto endireita as pernas e retorna à posição inicial. Expire durante essa fase.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Weighted_Squat'),
  ('Supino com Barra e Pegada Aberta', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Deite no banco plano com os pés firmes no chão. Com uma pegada pronada e aberta (cerca de 7 cm além da largura dos ombros para cada mão), retire a barra do suporte e segure-a diretamente acima com os braços estendidos. A barra deve estar perpendicular ao tronco e ao chão. Essa é a posição inicial.
Inspire e desça lentamente até sentir a barra no meio do peito.
Após uma pausa de um segundo, suba a barra até a posição inicial enquanto expira, empurrando com os músculos do peito. Trave os braços e aperte o peito na posição contraída, segure por um segundo e comece a descer novamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Barbell_Bench_Press'),
  ('Supino Declinado com Barra e Pegada Aberta', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Deite no banco declinado com os pés bem fixados na parte frontal do banco. Com uma pegada pronada e aberta (cerca de 7 cm além da largura dos ombros para cada mão), retire a barra do suporte e segure-a diretamente acima com os braços estendidos. A barra deve estar perpendicular ao tronco e ao chão. Essa é a posição inicial.
Inspire e desça lentamente até sentir a barra na parte inferior do peito.
Após uma pausa de um segundo, suba a barra até a posição inicial enquanto expira, empurrando com os músculos do peito. Trave os braços e aperte o peito na posição contraída, segure por um segundo e comece a descer novamente. Dica: a descida deve levar pelo menos o dobro do tempo da subida.
Repita o movimento pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Decline_Barbell_Bench_Press'),
  ('Pullover Declinado com Barra e Pegada Aberta', 'Peito', ARRAY['Ombros','Tríceps']::text[], 'Barra', 'Força', 'Intermediário', 'Deite no banco declinado com ambas as pernas bem fixadas. Alcance a barra atrás da cabeça usando uma pegada pronada (palmas voltadas para fora). Segure a barra com as mãos mais abertas do que a largura dos ombros. Suba a barra do chão usando os braços.
Quando posicionado corretamente, os braços devem estar totalmente estendidos e perpendiculares ao chão. Essa é a posição inicial.
Desça a barra em movimento semicircular como se fosse colocá-la no chão, mas pare quando os braços estiverem paralelos ao chão. Dica: mantenha os braços totalmente estendidos o tempo todo. O movimento deve ocorrer apenas na articulação do ombro. Inspire durante essa fase.
Suba a barra enquanto expira até voltar à posição inicial. Lembre-se de manter o controle total da barra a todo momento.
Repita o movimento pela quantidade de repetições indicada no seu programa de treino.
Ao terminar a série, desça a barra lentamente até o nível da cabeça e solte-a.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Decline_Barbell_Pullover'),
  ('Puxada Aberta', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Iniciante', 'Sente-se na máquina de puxada com a barra larga acoplada à polia superior. Ajuste o apoio de joelhos da máquina para a sua altura. Esse apoio evita que o seu corpo seja levantado pela resistência presa à barra.
Segure a barra com as palmas voltadas para frente usando a pegada indicada. Observação sobre pegadas: para a pegada aberta, as mãos devem estar afastadas além da largura dos ombros. Para a pegada média, as mãos ficam na largura dos ombros; para a pegada fechada, mais próximas do que a largura dos ombros.
Com os braços estendidos segurando a barra na pegada escolhida, incline o tronco cerca de 30 graus para trás, criando uma curvatura na lombar e abrindo o peito. Essa é a posição inicial.
Expire e puxe a barra até tocar a parte superior do peito, trazendo os ombros e os braços para baixo e para trás. Dica: concentre-se em apertar os músculos das costas ao atingir a posição totalmente contraída. O tronco superior deve permanecer estático e apenas os braços devem se mover. Os antebraços só devem servir para segurar a barra — não tente puxá-la usando os antebraços.
Após um segundo na posição contraída apertando as escápulas, suba a barra lentamente até a posição inicial com os braços totalmente estendidos e os dorsais completamente alongados. Inspire durante essa fase.
Repita o movimento pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Lat_Pulldown'),
  ('Puxada Aberta Atrás da Nuca', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Cabo', 'Força', 'Intermediário', 'Sente-se na máquina de puxada com a barra larga acoplada à polia superior. Ajuste o apoio de joelhos da máquina para a sua altura. Esse apoio evita que o seu corpo seja levantado pela resistência presa à barra.
Segure a barra com as palmas voltadas para frente usando a pegada indicada. Observação sobre pegadas: para a pegada aberta, as mãos devem estar afastadas além da largura dos ombros. Para a pegada média, as mãos ficam na largura dos ombros; para a pegada fechada, mais próximas do que a largura dos ombros.
Com os braços estendidos segurando a barra na pegada escolhida, incline o tronco e a cabeça para frente. Imagine uma linha do centro da barra descendo até a nuca. Essa é a posição inicial.
Expire e puxe a barra até tocar a nuca, trazendo os ombros e os braços para baixo e para trás. Dica: concentre-se em apertar os músculos das costas ao atingir a posição totalmente contraída. O tronco superior deve permanecer estático e apenas os braços devem se mover. Os antebraços só devem servir para segurar a barra — não tente puxá-la usando os antebraços.
Após um segundo na posição contraída apertando as escápulas, suba a barra lentamente até a posição inicial com os braços totalmente estendidos e os dorsais completamente alongados. Inspire durante essa fase.
Repita o movimento pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Pulldown_Behind_The_Neck'),
  ('Barra Fixa com Pegada Aberta Atrás da Nuca', 'Costas', ARRAY['Bíceps','Ombros']::text[], 'Corpo', 'Força', 'Intermediário', 'Segure a barra fixa com as palmas voltadas para frente usando uma pegada aberta.
Com os braços estendidos segurando a barra, incline o tronco e a cabeça para frente de forma que haja uma linha imaginária da barra fixa até a nuca. Essa é a posição inicial.
Puxe o tronco para cima até a barra ficar próxima à nuca. Para isso, traga os ombros e os braços para baixo e para trás enquanto inclina levemente a cabeça para frente. Expire durante essa fase. Dica: concentre-se em apertar os músculos das costas ao atingir a posição totalmente contraída. O tronco superior deve permanecer estático enquanto se move no espaço e apenas os braços devem se mover. Os antebraços só devem servir para segurar a barra.
Após um segundo na posição contraída, inspire e desça o tronco lentamente até a posição inicial com os braços totalmente estendidos e os dorsais completamente alongados.
Repita o movimento pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Rear_Pull-Up'),
  ('Rosca Direta com Barra e Pegada Aberta', 'Bíceps', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Fique em pé com o tronco ereto segurando a barra pelas extremidades mais externas, com as palmas voltadas para frente. Os cotovelos devem estar próximos ao tronco. Essa é a posição inicial.
Mantendo os braços superiores estáticos, rosqueie os pesos para cima contraindo o bíceps enquanto expira. Dica: apenas os antebraços devem se mover.
Continue o movimento até o bíceps estar totalmente contraído e a barra estar na altura do ombro. Segure a posição contraída por um segundo e aperte o bíceps com força.
Desça a barra lentamente até a posição inicial enquanto inspira.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide-Grip_Standing_Barbell_Curl'),
  ('Agachamento com Barra e Postura Aberta', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Este exercício é melhor realizado dentro de um rack de agachamento por questões de segurança. Comece ajustando a barra no rack na altura adequada para você. Com a altura correta e a barra carregada, passe por baixo da barra e apoie a parte de trás dos ombros (levemente abaixo do pescoço) sobre ela.
Segure a barra com os dois braços em cada lado e retire-a do rack empurrando com as pernas e endireitando o tronco ao mesmo tempo.
Afaste-se do rack e posicione as pernas com uma postura mais larga do que a largura dos ombros com os dedos dos pés levemente apontados para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo pode tirá-lo do equilíbrio — e mantenha as costas retas. Essa é a posição inicial.
Dobre os joelhos lentamente mantendo a postura ereta com a cabeça erguida. Continue descendo até o ângulo entre a coxa e a panturrilha ficar um pouco menor que 90 graus (ponto em que as coxas estão abaixo da linha paralela ao chão). Inspire durante essa fase. Dica: se o exercício for executado corretamente, a parte da frente dos joelhos deve formar uma linha imaginária reta com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha imaginária (passando dos dedos dos pés), você está sobrecarregando indevidamente o joelho e o exercício está sendo executado de forma incorreta.
Suba a barra enquanto expira empurrando o chão com o calcanhar principalmente, endireitando as pernas e retornando à posição inicial.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide_Stance_Barbell_Squat'),
  ('Stiff com Postura Aberta', 'Posterior', ARRAY['Quadríceps','Glúteos','Costas']::text[], 'Barra', 'Força', 'Intermediário', 'Comece com a barra carregada no chão. Adote uma postura larga e dobre nos quadris para segurar a barra. Os quadris devem estar o mais recuados possível e as pernas quase estendidas. Mantenha as costas retas, a cabeça e o peito erguidos. Essa é a posição inicial.
Inicie o movimento ativando os quadris, projetando-os para frente enquanto os braços ficam suspensos na extensão. Continue até estar completamente em pé e, em seguida, retorne o peso lentamente à posição inicial. Nas repetições seguintes, o peso não precisa tocar o chão.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wide_Stance_Stiff_Legs'),
  ('Wind Sprints na Barra', 'Abdômen', ARRAY[]::text[], 'Corpo', 'Força', 'Iniciante', 'Fique suspenso na barra fixa usando uma pegada pronada. Os braços e as pernas devem estar estendidos. Essa é a posição inicial.
Suba rapidamente um joelho o mais alto possível. Não balance o corpo nem as pernas.
Reverta imediatamente o movimento, retornando essa perna à posição inicial. Simultaneamente suba o joelho oposto o mais alto possível.
Continue alternando as pernas até completar a série.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wind_Sprints'),
  ('Windmills', 'Glúteos', ARRAY['Posterior','Costas']::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Deite de costas com os braços estendidos para os lados e as pernas retas. Essa é a posição inicial.
Levante uma perna e cruze-a rapidamente sobre o corpo, tentando tocar o chão perto da mão oposta.
Retorne à posição inicial e repita com a perna oposta. Continue alternando por 10 a 20 repetições.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Windmills'),
  ('O Maior Alongamento do Mundo', 'Posterior', ARRAY['Panturrilha','Glúteos','Quadríceps']::text[], 'Nenhum', 'Alongamento', 'Intermediário', 'Este é um alongamento em três partes. Comece dando um afundo para frente, com o pé da frente totalmente apoiado no chão e na ponta do pé traseiro. Com os joelhos dobrados, agache até o joelho traseiro quase tocar o chão. Mantenha o tronco ereto e segure a posição por 10 a 20 segundos.
Agora coloque o braço do mesmo lado que a perna da frente no chão, com o cotovelo ao lado do pé. A outra mão deve ser apoiada no chão, paralela à perna da frente, para ajudar a se sustentar durante essa parte do alongamento.
Após 10 a 20 segundos, coloque as mãos em cada lado do pé da frente. Levante os dedos do pé da frente do chão e estenda a perna. Pode ser necessário reposicionar a perna traseira. Segure por 10 a 20 segundos e repita toda a sequência para o outro lado.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Worlds_Greatest_Stretch'),
  ('Círculos de Pulso', 'Antebraço', ARRAY[]::text[], 'Corpo', 'Alongamento', 'Iniciante', 'Fique em pé com os pés afastados na largura dos ombros. Eleve os braços para os lados até ficarem totalmente estendidos e paralelos ao chão na altura dos ombros. Dica: o tronco e os braços devem formar a letra "T". As palmas devem estar voltadas para baixo. Essa é a posição inicial.
Mantendo todo o corpo estático exceto os pulsos, comece a rodar os dois pulsos para frente em movimento circular. Dica: imagine que está desenhando círculos usando as mãos como pincel. Respire normalmente durante o exercício.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wrist_Circles'),
  ('Rolo de Pulso', 'Antebraço', ARRAY['Ombros']::text[], 'Outro', 'Força', 'Iniciante', 'Fique em pé segurando o rolo de pulso com uma pegada pronada (palmas voltadas para baixo). Os pés devem estar afastados na largura dos ombros.
Suba os dois braços lentamente até ficarem totalmente estendidos e paralelos ao chão à sua frente. Observação: certifique-se de que a corda não está enrolada no rolo. Todo o corpo deve permanecer estático exceto os antebraços. Essa é a posição inicial.
Gire um pulso de cada vez para cima para subir o peso até a barra, enrolando a corda no rolo.
Quando o peso atingir a barra, desça-o lentamente girando o pulso para baixo até o peso voltar à posição inicial.
Repita pela quantidade de repetições indicada no seu programa.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wrist_Roller'),
  ('Rotações de Pulso com Barra Reta', 'Antebraço', ARRAY[]::text[], 'Barra', 'Força', 'Iniciante', 'Segure a barra com as duas mãos e as palmas voltadas para baixo, afastadas na largura dos ombros. Essa é a posição inicial.
Alternando entre as mãos, execute o movimento estendendo o pulso como se estivesse enrolando um jornal. Continue alternando até a falha.
Inverta o movimento flexionando o pulso, girando na direção oposta. Continue o movimento alternado até a falha.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Wrist_Rotations_with_Straight_Bar'),
  ('Caminhada com Canga (Yoke Walk)', 'Quadríceps', ARRAY['Abdômen','Glúteos','Panturrilha','Posterior','Costas']::text[], 'Outro', 'Força', 'Intermediário', 'O exercício normalmente é feito com um aparelho de canga (yoke), mas às vezes é realizado com geladeiras ou outros objetos pesados.
Comece apoiando o aparelho sobre a parte de trás dos ombros. Com a cabeça olhando para frente e as costas arqueadas, levante a canga empurrando pelos calcanhares.
Comece a caminhar o mais rápido possível usando passos curtos e rápidos. Você pode segurar os postes laterais da canga para ajudar a estabilizá-la e mantê-la na posição. Continue pela distância indicada o mais rápido possível — geralmente 22 a 30 metros.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Yoke_Walk'),
  ('Agachamento Zercher', 'Quadríceps', ARRAY['Panturrilha','Glúteos','Posterior']::text[], 'Barra', 'Força', 'Avançado', 'Este exercício é melhor realizado dentro de um rack de agachamento por questões de segurança. Comece ajustando a barra no rack na altura adequada para você. A altura correta deve ser acima da cintura e abaixo do peito. Com a altura correta e a barra carregada, entrelace as mãos e apoie a barra sobre os braços entre o antebraço e o braço.
Levante a barra para que ela fique apoiada sobre os antebraços. Se estiver segurando a barra corretamente, deve parecer que você está com os braços cruzados, mas com uma barra sobre eles.
Afaste-se do rack e posicione as pernas com uma postura média na largura dos ombros, com os dedos dos pés levemente apontados para fora. Mantenha a cabeça erguida o tempo todo — olhar para baixo pode tirá-lo do equilíbrio — e mantenha as costas retas. Essa é a posição inicial. (Observação: para fins desta discussão, usaremos a postura média descrita acima, que trabalha o desenvolvimento geral; no entanto, você pode escolher qualquer uma das três posturas discutidas na seção de posicionamento dos pés.)
Dobre os joelhos para baixar a barra, mantendo a postura ereta com a cabeça erguida. Continue descendo até o ângulo entre a coxa e a panturrilha ficar um pouco menor que 90 graus (ponto em que as coxas estão abaixo da linha paralela ao chão). Inspire durante essa fase. Dica: se o exercício for executado corretamente, a parte da frente dos joelhos deve formar uma linha imaginária reta com os dedos dos pés, perpendicular à frente. Se os joelhos ultrapassarem essa linha imaginária (passando dos dedos dos pés), você está sobrecarregando indevidamente o joelho e o exercício está sendo executado de forma incorreta.
Suba a barra enquanto expira empurrando o chão com a parte da frente do pé principalmente, endireitando as pernas e retornando à posição inicial.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Zercher_Squats'),
  ('Rosca Zottman', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Intermediário', 'Fique em pé com o tronco ereto e um halter em cada mão suspenso na extensão dos braços. Os cotovelos devem estar próximos ao tronco.
Certifique-se de que as palmas das mãos estejam voltadas uma para a outra. Essa é a posição inicial.
Mantendo o braço superior estático, rosqueie os pesos contraindo o bíceps enquanto expira. Apenas os antebraços devem se mover. Gire o pulso para que a pegada fique supinada (palmas para cima). Continue o movimento até o bíceps estar totalmente contraído e os halteres estarem na altura do ombro.
Segure a posição contraída por um segundo apertando o bíceps.
Na posição contraída, gire os pulsos até a pegada ficar pronada (palmas voltadas para baixo), com o polegar em posição mais alta do que o mínimo.
Desça os halteres lentamente usando a pegada pronada.
Quando os halteres estiverem próximos às coxas, comece a girar os pulsos para voltar à pegada neutra (palmas voltadas para o corpo).
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Zottman_Curl'),
  ('Rosca Zottman no Scott', 'Bíceps', ARRAY['Antebraço']::text[], 'Haltere', 'Força', 'Intermediário', 'Segure um halter em cada mão e apoie os braços sobre o banco Scott ou banco inclinado. Os halteres devem estar na altura dos ombros com os cotovelos flexionados. Segure os halteres com as palmas voltadas para baixo. Essa é a posição inicial.
Inspire e desça os halteres lentamente mantendo as palmas voltadas para baixo até o braço estar estendido e o bíceps completamente alongado.
Gire os pulsos ao atingir o ponto mais baixo do movimento para que as palmas fiquem voltadas para cima.
Expire e use o bíceps para subir os pesos até a contração total, com os halteres na altura dos ombros. Lembre-se: para garantir a contração total, o dedo mínimo deve ficar mais alto do que o polegar.
Aperte o bíceps com força por um segundo na posição contraída e gire os pulsos para que as palmas voltem a ficar voltadas para baixo.
Repita pela quantidade de repetições indicada.', ARRAY[]::text[], NULL, false, 'free-exercise-db', 'Zottman_Preacher_Curl')
) as v(name, muscle_group, secondary_muscles, equipment, category, difficulty, instructions, tips, image_url, is_custom, source, external_id)
where not exists (
  select 1 from public.exercises e
  where e.external_id = v.external_id and e.external_id is not null
);
