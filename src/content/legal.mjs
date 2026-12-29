// Páginas legais: [título, texto, descrição para o Google].
import { site } from '../../site.config.mjs';
import { telefone } from '../lib/helpers.mjs';

const ID = `<strong>HARMONIE | Estética</strong>, responsável: Gabriella de Souza Prestes, inscrita no CNPJ sob o nº ${site.cnpj} (MEI), localizada na ${site.endereco.rua}, ${site.endereco.cidade} – ${site.endereco.uf}, CEP ${site.endereco.cep} ("HARMONIE")`;
const DPO = `<a href="mailto:${site.email}">${site.email}</a>`;
const UPD = 'Última atualização: 5 de dezembro de 2026.';

export const legais = {
privacidade: ['Política de Privacidade', `
<p>${UPD}</p>
<p>Esta Política explica como ${ID} trata dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 – LGPD).</p>
<h2>1. Controladora e contato</h2>
<p>A HARMONIE é a controladora dos dados tratados por este site e no atendimento. Contato para assuntos de privacidade: ${DPO}.</p>
<h2>2. Dados que coletamos</h2>
<ul><li><strong>Dados que você nos envia:</strong> nome, telefone/WhatsApp, e-mail e o conteúdo da mensagem, quando você nos contata ou agenda um horário.</li>
<li><strong>Dados de atendimento:</strong> informações cadastrais e de saúde necessárias à avaliação e ao procedimento, fornecidas presencialmente. Dados de saúde são <em>dados pessoais sensíveis</em> e só são tratados com o seu consentimento específico ou para a tutela da saúde, nos termos do art. 11 da LGPD.</li>
<li><strong>Dados técnicos:</strong> endereço IP e dados de navegação processados pelo provedor de hospedagem para entregar o site com segurança.</li></ul>
<p>O formulário do site não armazena dados em servidor próprio: ele apenas abre uma conversa no WhatsApp com a mensagem preenchida por você. Evite enviar informações de saúde por esse canal.</p>
<h2>3. Finalidades e bases legais</h2>
<ul><li>Publicar imagens de resultados — somente com autorização por escrito da cliente, que pode ser revogada a qualquer momento (art. 7º, I e art. 11, I).</li>
<li>Responder contatos e agendar atendimentos — execução de procedimentos preliminares a contrato / legítimo interesse (art. 7º, V e IX).</li>
<li>Prestar o serviço de estética e manter prontuário/ficha de anamnese — execução de contrato, tutela da saúde e cumprimento de obrigação legal ou regulatória (art. 7º, II, V; art. 11, II, "a" e "f").</li>
<li>Comunicações sobre seu atendimento — execução de contrato. Comunicações promocionais — somente com seu consentimento (art. 7º, I), que pode ser retirado a qualquer momento.</li>
<li>Segurança do site e prevenção a fraudes — legítimo interesse.</li></ul>
<h2>4. Compartilhamento</h2>
<p>Não vendemos dados pessoais. Podemos compartilhá-los com operadores que nos prestam serviço (hospedagem do site, WhatsApp/Meta e provedor de e-mail) e com autoridades, quando exigido por lei. Alguns desses fornecedores podem tratar dados fora do Brasil, com salvaguardas previstas nos arts. 33 a 36 da LGPD.</p>
<h2>5. Retenção</h2>
<p>Mantemos os dados pelo tempo necessário às finalidades acima e aos prazos legais aplicáveis (por exemplo, guarda de prontuário e obrigações fiscais). Depois disso, eles são eliminados ou anonimizados.</p>
<h2>6. Seus direitos</h2>
<p>Você pode solicitar confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e revogação de consentimento. Veja como exercê-los em <a href="/lgpd/">LGPD e direitos do titular</a>.</p>
<h2>7. Segurança</h2>
<p>Adotamos medidas técnicas e administrativas razoáveis, incluindo conexão criptografada (HTTPS/TLS), controle de acesso e minimização de dados. Nenhum sistema é totalmente imune; em caso de incidente relevante, comunicaremos você e a ANPD conforme a lei.</p>
<h2>8. Crianças e adolescentes</h2>
<p>Atendimentos a menores de 18 anos exigem a presença e o consentimento de um dos pais ou responsável legal.</p>
<h2>9. Alterações</h2>
<p>Esta Política pode ser atualizada. A versão vigente estará sempre nesta página, com a data de atualização.</p>
`, 'Como a HARMONIE | Estética coleta, usa, compartilha e protege dados pessoais, conforme a LGPD.'],
lgpd: ['LGPD e direitos do titular', `
<p>${UPD}</p>
<p>A HARMONIE respeita a sua privacidade e a Lei nº 13.709/2018 (LGPD). Esta página resume seus direitos e como exercê-los.</p>
<h2>Seus direitos (art. 18)</h2>
<ul><li>Confirmação da existência de tratamento;</li><li>Acesso aos dados;</li><li>Correção de dados incompletos, inexatos ou desatualizados;</li><li>Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li><li>Portabilidade a outro fornecedor, mediante requisição;</li><li>Eliminação dos dados tratados com consentimento;</li><li>Informação sobre com quem compartilhamos seus dados;</li><li>Informação sobre a possibilidade de não consentir e suas consequências;</li><li>Revogação do consentimento;</li><li>Petição à Autoridade Nacional de Proteção de Dados (ANPD).</li></ul>
<h2>Como solicitar</h2>
<p>Envie um e-mail para ${DPO} com o assunto "Direitos LGPD", informando seu nome completo e o pedido. Podemos solicitar um documento que confirme sua identidade para proteger seus dados. Responderemos no prazo legal.</p>
<h2>Encarregado (DPO)</h2>
<p>Encarregada pelo tratamento de dados pessoais: Gabriella Prestes — ${DPO}.</p>
<h2>Observação sobre prontuários</h2>
<p>Alguns dados de atendimento precisam ser guardados por prazos definidos em lei ou norma profissional. Nesses casos, a eliminação só ocorre após o fim do prazo.</p>
<h2>ANPD</h2>
<p>Se entender que seus direitos não foram atendidos, você pode recorrer à ANPD: <a href="https://www.gov.br/anpd" target="_blank" rel="noopener">gov.br/anpd</a>.</p>
`, 'Seus direitos sobre dados pessoais na HARMONIE | Estética e como fazer uma solicitação conforme a LGPD.'],
termos: ['Termos de Uso', `
<p>${UPD}</p>
<p>Ao acessar este site, você concorda com os termos abaixo. Ele é mantido por ${ID}.</p>
<h2>1. Finalidade</h2>
<p>O site tem caráter informativo e serve para apresentar a clínica e facilitar o contato. O conteúdo não substitui avaliação profissional nem constitui promessa de resultado.</p>
<h2>2. Procedimentos e resultados</h2>
<p>Nenhum procedimento é realizado sem avaliação prévia. Os resultados variam de pessoa para pessoa e dependem de fatores individuais e do cumprimento das orientações.</p>
<h2>3. Agendamentos</h2>
<p>Pedidos feitos pelo site ou WhatsApp são confirmados pela equipe. Condições de remarcação e cancelamento são combinadas no momento do agendamento.</p>
<h2>4. Propriedade intelectual</h2>
<p>Textos, imagens, marca e identidade visual pertencem à HARMONIE ou são usados com autorização. É proibida a reprodução sem permissão.</p>
<h2>5. Links externos</h2>
<p>O site pode apontar para serviços de terceiros (WhatsApp, Google Maps). Não nos responsabilizamos por seu conteúdo ou suas políticas.</p>
<h2>6. Privacidade</h2>
<p>O tratamento de dados segue a <a href="/privacidade/">Política de Privacidade</a>.</p>
<h2>7. Lei aplicável e foro</h2>
<p>Estes termos seguem as leis brasileiras, incluindo o Código de Defesa do Consumidor. Fica eleito o foro do domicílio do consumidor, em Brasília – DF, para dirimir controvérsias.</p>
<h2>8. Contato</h2>
<p>${DPO} · WhatsApp ${telefone}.</p>
`, 'Regras de uso do site da HARMONIE | Estética: procedimentos e resultados, agendamentos, propriedade intelectual, links e foro.']};
