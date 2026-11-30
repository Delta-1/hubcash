import {Copy,ArrowRight} from 'lucide-react';

export function Tutorial({go,notify}){
  const copy=async text=>{try{await navigator.clipboard.writeText(text);notify('Copiado. Agora é só colar.');}catch{notify('Não foi possível copiar. Selecione o texto e copie.');}};
  return <>
    <div className="hc-title"><div><h1>Como configurar</h1><p>Siga estes três passos. Você só faz isso uma vez por conta.</p></div></div>
    <section className="hc-panel"><h2>1. Cole a chave do Mercado Pago</h2>
      <p>No Mercado Pago, abra <b>Suas integrações → sua aplicação → Credenciais de produção</b>. Copie o <b>Access Token</b>.</p>
      <p>No HubCash, abra <b>Contas Mercado Pago</b>. Escreva o nome de quem recebe, escolha <b>Produção</b>, cole a chave e clique em <b>Conectar</b>.</p>
      <p className="hc-muted">Exemplo: nome “VOX”, ambiente “Produção”. Não cole a Public Key, Client ID ou Client Secret nesse campo. Para simular, use o ambiente de teste.</p>
      <button className="hc-btn" onClick={()=>go('accounts')}>Abrir Contas Mercado Pago <ArrowRight size={15}/></button>
    </section>
    <section className="hc-panel"><h2>2. Ative a confirmação de pagamento</h2>
      <p>Na conta que acabou de conectar, clique em <b>Copiar</b>, ao lado da URL do webhook.</p>
      <p>Volte ao Mercado Pago: <b>Suas integrações → sua aplicação → Webhooks</b>. Cole a URL em produção, marque <b>Pagamentos</b> e salve. Se usar assinaturas, marque também <b>Planos e assinaturas</b>.</p>
      <p>Copie a <b>assinatura secreta</b> que o Mercado Pago mostrar. Volte à mesma conta no HubCash, cole em <b>Assinatura secreta</b> e clique em <b>Salvar</b>.</p>
      <p className="hc-muted">A chave cria cobranças. O webhook avisa quando alguém pagou. O botão “Verificar conexão” confere a chave sem criar cobrança; a configuração do webhook precisa ser conferida no Mercado Pago.</p>
      <button className="hc-btn ghost" onClick={()=>go('accounts')}>Ver minhas contas</button>
    </section>
    <section className="hc-panel"><h2>3. Conecte o aplicativo certo</h2>
      <p>Abra <b>Apps</b>, dê um nome ao aplicativo, identifique o cliente responsável e escolha a conta que vai receber o dinheiro.</p>
      <p>Para o Vox, selecione a conta <b>VOX</b>. No webhook do app, cole:</p>
      <p><code>https://vox.uwy.app/api/webhooks/hubcash</code> <button className="hc-btn ghost small" onClick={()=>copy('https://vox.uwy.app/api/webhooks/hubcash')}><Copy size={13}/> Copiar</button></p>
      <p>Clique em <b>Criar app e gerar chave</b>. Guarde a chave do app e o segredo do webhook que aparecerem. Eles conectam o aplicativo ao HubCash e aparecem somente nessa hora.</p>
      <p className="hc-muted">Para um app existente, use “Editar cliente” e confira a conta abaixo do nome. Em Cobranças, filtre pelo app para ver o histórico dele.</p>
      <button className="hc-btn" onClick={()=>go('apps')}>Abrir Apps <ArrowRight size={15}/></button>
    </section>
    <section className="hc-panel"><h2>Configurar para um cliente</h2>
      <p>O responsável pode criar sua própria conta no HubCash com LINKY, conectar o Mercado Pago dele e cadastrar o aplicativo. No servidor do aplicativo, use a chave HubCash desse app para que as cobranças sejam recebidas na conta escolhida.</p>
    </section>
    <section className="hc-panel"><h2>Como saber se deu certo?</h2>
      <p><b>Conta conectada:</b> o nome aparece em Contas Mercado Pago. Use “Verificar conexão” para conferir a chave.</p>
      <p><b>Webhook salvo:</b> aparece “Assinatura secreta configurada”. Confira se a URL também foi salva no Mercado Pago.</p>
      <p><b>App conectado:</b> ele aparece em Apps com a conta correta abaixo do nome. Uma cobrança paga de teste confirma o caminho completo.</p>
    </section>
  </>;
}
